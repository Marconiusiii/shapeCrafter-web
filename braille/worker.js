const TABLE_DIRECTORY = "/tables";
const TABLE_FILES = [
	"braille-patterns.cti", "corrections.cti", "en-GB-g2.ctb", "en-chardefs.cti",
	"en-gb-g1.utb", "en-ueb-chardefs.uti", "en-ueb-g1.ctb", "en-ueb-g2.ctb",
	"en-ueb-math.ctb", "en-us-compbrl.uti", "en-us-emphasis.uti", "en-us-g1.ctb",
	"en-us-g2.ctb", "en-us-mathtext.ctb", "latinLetterDef6Dots.uti", "latinUppercaseComp6.uti",
	"litdigits6Dots.uti", "loweredDigits6Dots.uti", "nemethdefs.cti", "spaces.uti",
	"text_nabcc.dis", "ukchardefs.cti", "unicode.dis"
];
const TRANSLATION_TABLES = new Set([
	"en-ueb-g1.ctb", "en-ueb-g2.ctb", "en-us-g1.ctb", "en-us-g2.ctb",
	"en-gb-g1.utb", "en-GB-g2.ctb", "en-us-mathtext.ctb"
]);

initialize().then((engine) => {
	self.onmessage = ({ data: { id, table, source } }) => {
		try {
			if (!TRANSLATION_TABLES.has(table)) {
				throw new Error("Unknown translation table.");
			}
			const tableList = `${TABLE_DIRECTORY}/unicode.dis,${TABLE_DIRECTORY}/${table}`;
			if (!engine.ccall("lou_checkTable", "number", ["string"], [tableList])) {
				self.postMessage({ id, error: "The selected braille table could not be loaded. Choose another grade or reload the page." });
				return;
			}
			const output = source.replace(/\r\n?/g, "\n").split("\n")
				.map((line) => translateLine(engine, tableList, line)).join("\n");
			self.postMessage({ id, output });
		} catch {
			self.postMessage({ id, error: "Braille conversion could not be completed. Try converting a shorter section." });
		}
	};
	self.postMessage({ ready: true });
}).catch(() => self.postMessage({ startupFailed: true }));

async function initialize() {
	importScripts("build-no-tables-utf32.js");
	const engine = self.liblouisBuild;
	if (engine.ccall("lou_version", "string", [], []) !== "3.39.0" ||
		engine.ccall("lou_charSize", "number", [], []) !== 4) {
		throw new Error("Unexpected Liblouis build.");
	}

	engine.FS.mkdir(TABLE_DIRECTORY);
	await Promise.all(TABLE_FILES.map(async (file) => {
		const response = await fetch(new URL(`tables/${file}`, self.location.href));
		if (!response.ok) {
			throw new Error(`Could not load ${file}.`);
		}
		const bytes = new Uint8Array(await response.arrayBuffer());
		engine.FS.writeFile(`${TABLE_DIRECTORY}/${file}`, bytes, { encoding: "binary" });
	}));
	return engine;
}

function translateLine(engine, tables, line) {
	if (!line) {
		return "";
	}

	const inputLength = Array.from(line).length;
	const inputBytes = (inputLength + 1) * 4;
	let input = 0;
	let lengths = 0;
	try {
		input = engine._malloc(inputBytes);
		lengths = engine._malloc(8);
		if (!input || !lengths) {
			throw new Error("Could not allocate translation buffers.");
		}
		engine.stringToUTF32(line, input, inputBytes);
		const outputLengthPointer = lengths + 4;
		let capacity = Math.max(256, inputLength * 4);
		for (let attempt = 0; attempt < 5; attempt++, capacity *= 2) {
			const output = engine._malloc(capacity * 4);
			if (!output) {
				throw new Error("Could not allocate the braille output buffer.");
			}
			try {
				// Liblouis measures both lengths in wide characters. Emscripten allocates bytes.
				engine.setValue(lengths, inputLength, "i32");
				engine.setValue(outputLengthPointer, capacity, "i32");
				const success = engine.ccall("lou_translateString", "number",
					["string", "number", "number", "number", "number", "number", "number", "number"],
					[tables, input, lengths, output, outputLengthPointer, 0, 0, 0]);
				if (!success) {
					throw new Error("Liblouis translation failed.");
				}

				if (engine.getValue(lengths, "i32") === inputLength) {
					const count = engine.getValue(outputLengthPointer, "i32");
					if (count < 0 || count > capacity) {
						throw new Error("Unexpected braille output length.");
					}
					const start = output >>> 2;
					const end = start + count;
					let braille = "";
					for (let offset = start; offset < end; offset += 8192) {
						braille += String.fromCodePoint(...engine.HEAPU32.subarray(offset, Math.min(offset + 8192, end)));
					}
					return braille;
				}
			} finally {
				engine._free(output);
			}
		}
		throw new Error("Liblouis returned an incomplete translation.");
	} finally {
		engine._free(lengths);
		engine._free(input);
	}
}
