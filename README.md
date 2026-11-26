# shapeCrafter

shapeCrafter is a browser-based SVG workspace built for BlindSVG. It gives you a place to write SVG code, render the result in the browser, save your files in the browser, export graphics, and print or emboss the finished output without leaving the page.

## What You Can Do Here

shapeCrafter gives you a complete place to build, test, save, and output SVG graphics in the browser.

- start a new SVG file from scratch
- start from a ready-made template
- write and edit SVG code directly in the browser
- insert common SVG elements from the menu or Quick Add
- render the drawing while you work
- save files in the browser and reopen them later
- download SVG files to your computer
- export raster images
- convert plain text into braille Unicode
- print or emboss only the SVG graphic

## Starting A File

From the home screen, choose New File if you want to start with a blank SVG document.

The New File dialog asks for the basic information needed to build the opening SVG file.

- a filename
- a size preset
- the viewBox
- the width
- the height

US Letter portrait is the default starting point, and shapeCrafter will build the opening SVG code for you, including the `<title>` element.

If you want a head start, choose Start File from Template instead. The template gallery includes starter files for common tactile and learning projects, including graph paper, dot grids, braille text, charts, wireframes, a tactile clock face, and a simple emoji drawing.

## Working In The SVG Code Editor

The SVG Code Editor is where you write and revise your drawing.

You can type your code directly, paste in SVG from elsewhere, or add elements from the SVG Element Menu. If the shape prompt option is on, shapeCrafter will ask for the attributes before adding the code. If it is off, the element is placed directly into the editor using starter values that match the overall BlindSVG teaching style.

Quick Add gives you another way to insert elements without moving far from your editing flow. You can open it with its shortcut and choose the element you want from the list.

Jump to Line lets you move directly to a specific line in the file. This is especially useful when you are working through a larger SVG or correcting an error.

## Editor Settings

Editor Settings gives you control over how the editor behaves while you work.

Live View can be turned on if you want the render view to update automatically after you stop typing for a moment. If Live View is off, use Render SVG when you want to update the drawing yourself.

Render Delay sets how long shapeCrafter waits before Live View updates the graphic.

Autosave is on by default. Use Autosave Interval to set how many minutes shapeCrafter waits after your first unsaved edit. You can keep typing while the timer runs. Last Saved, below the filename, updates only when the browser saves the file.

Render Sound can be turned on if you want a short sound after pressing Render SVG while Live View is off. A successful render and a render error each have their own sound.

## Render View

Render View gives you the current browser rendering of your SVG code.

You can leave it open while you work, collapse it when you want more room in the editor, or open the graphic in full screen when you want to inspect the drawing on its own.

If Live View is on, the rendered image updates automatically after the delay you set in Editor Settings. If Live View is off, use the Render SVG button to refresh the drawing.

## File Actions

File Actions collects the main file commands into one place.

The File Actions menu gives you direct access to the main commands for the current file.

- save the current file
- save a copy with Save As
- download the SVG
- print or emboss the graphic
- export a raster image
- revert the file back to the version that was loaded when the current session began
- rename the file
- delete the file

Choose Save to Browser to save without waiting for Autosave. If the browser cannot save your changes, choose Download SVG from File Actions to keep a copy of the code you are working on.

Revert Back to includes the date and time of the version you opened. It brings that version back into the editor, even if you have saved or Autosave has run since then.

## Saved Files

Saved files appear on the home screen in the Saved Files table.

Each file can be opened directly from the table. Every saved file also has its own actions menu with Rename, Duplicate, and Delete.

Duplicate creates a new copy of the file and adds “copy” to the filename so you can branch your work without losing the original.

## Exporting Raster Images

Choose Export Raster from File Actions to make a bitmap copy of your SVG. Choose a File Type and Output Units, then set the width, height, and DPI. Leave Scale Proportionately checked to keep the same proportions when you change either dimension.

If an entry needs to be corrected, look for a message next to that setting. For an image that is too large, reduce the dimensions. If you are sizing the image in inches or another physical unit, lowering DPI can also help. If your browser cannot export the format you chose, try PNG or JPG.

When you finish or cancel the export, focus returns to File Actions.

## Printing And Embossing

Choose Print/Emboss Graphic from File Actions to send the artwork to the browser's print dialog. The surrounding editor and its controls are not part of the printout. Braille29 and Braille36_US are available for braille text when printing or embossing. Printing does not change your SVG code.

## SVG Code Reference

The SVG Code Reference is built into the editor so you can keep working without leaving the page.

The reference section covers the main parts of SVG you are likely to need while building a file.

- basic shapes
- path commands
- styling
- transforms
- gradients
- advanced SVG structure
- fonts

This material is meant to stay practical and readable while you code.

## Braille Converter

Open Braille Converter on the home screen or in the editor. You do not need to open a file to convert text.

Enter or paste into Source Text, then choose a Braille Output Grade. The choices include Grades 1 and 2 for Unified English Braille (UEB), U.S. English, and British English, plus U.S. Math.

Set Characters per Line to the number of braille cells you want on each line. The default is 40. If a word will not fit on the current line, it moves to the next one. If a word or a string with no spaces is longer than a whole line, it will be split.

Choose Convert to Braille Unicode, then Copy Braille Unicode. You can paste the result into your SVG text elements or use it outside shapeCrafter.

## Fonts

shapeCrafter includes a Fonts Reference inside the SVG Code Reference. This gives you a quick guide to common font families and how to write `font-family` values in SVG.

For braille Unicode in an SVG text element, use `font-family="Braille29"` at `29pt` or `font-family="Braille36_US"` at `36pt`. Both fonts are available in shapeCrafter for preview and Print/Emboss. You can also download them from the Fonts Reference to use outside shapeCrafter.

## Keyboard Shortcuts

shapeCrafter includes editable keyboard shortcuts for the main editor actions.

- Jump to Line
- Quick Add
- Tab Indent
- Tab Outdent

You can change these from the Keyboard Shortcuts dialog on the home screen.

## A Good Way To Work

If you are just getting started, this is a good working pattern to follow.

1. start a new file or open a template
2. write or insert a few SVG elements
3. use Render SVG or Live View to check the drawing
4. save the file in the browser as you go
5. use the SVG Code Reference and Braille Converter when you need them
6. print, emboss, download, or export when the file is ready

## Ongoing Work

shapeCrafter is still growing. More templates, references, and authoring help will continue to be added as the project develops.
