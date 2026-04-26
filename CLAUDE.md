# Project: BME575 Topics Pitch Presentation

## Goal

Create a professional biomedical/medtech pitch deck from the Markdown source files in this directory.

The primary deliverable is:

- `output.pptx`

Temporary QA artifacts are:

- `output.pdf`
- `slide-*.jpg`

The final deck should be built programmatically and visually checked through the PPTX → PDF → JPEG QA loop.

---

## Source Material

Use these files as the source of truth:

- `Abstract.md`
- `Master_Pitch_Source_Dossier.md`
- `BME575_Final_Project_And_Pitch_Guide.md`
- `Step_1.md` through `Step_9.md`

Before building slides, read the relevant source files and identify:

1. the core project message,
2. the assignment/rubric requirements,
3. the intended slide sequence,
4. the evidence that supports each slide,
5. which points belong on slides versus in spoken narration.

Do not invent unsupported claims. Any substantive claim should be traceable to the Markdown source files.

---

## Available Environment

This project is configured for slide generation on macOS.

Available command-line tools:

- `node` / `npm` — run JavaScript slide-generation scripts.
- `soffice` — LibreOffice CLI for converting `.pptx` to `.pdf`.
- `pdftoppm` — Poppler tool for rasterizing PDF pages into JPEGs.
- `python` — available inside the active project environment.
- `python-pptx` — available for reading or patching `.pptx` files.
- `Pillow` — available for image handling in Python.

Available local Node libraries:

- `pptxgenjs` — primary PowerPoint generation library.
- `lucide-static` — static SVG icon library.
- `sharp` — image conversion, resizing, and processing.
- `mini-svg-data-uri` — compact SVG data URI conversion.

Use local project dependencies from `node_modules`. Do not depend on globally installed npm packages.

---

## Standard Commands

Build the deck:

```bash
npm run build
````

Convert PPTX to PDF:

```bash
npm run pdf
```

Rasterize PDF to JPEG slide images:

```bash
npm run raster
```

Run the full build and QA loop:

```bash
npm run qa
```

After `npm run qa`, inspect the generated `slide-*.jpg` images for visual issues. Revise `slides.js` and repeat the QA loop until the deck is visually clean.

---

## Expected Build Workflow

1. Read the source Markdown files.
2. Plan the slide sequence before coding.
3. Implement the deck in `slides.js` using `pptxgenjs`.
4. Generate `output.pptx`.
5. Convert to `output.pdf`.
6. Rasterize to `slide-*.jpg`.
7. Inspect the slide images.
8. Fix layout, spacing, visual hierarchy, overflow, and consistency issues.
9. Repeat until the rasterized slides are presentation-ready.

Do not consider the deck finished until the JPEG slide images have been visually inspected.

---

## Design Direction

Use a professional biomedical/medtech pitch-deck aesthetic.

Required visual direction:

* Dark title slide.
* Light middle/content slides.
* Dark closing/conclusion slide.
* This creates a dark-light-dark "sandwich" structure.
* No cream or beige backgrounds.
* No decorative accent lines under titles.
* No generic AI-looking decorative bars.
* Use one consistent visual motif across the full deck.

Preferred fonts:

* Headers: Georgia.
* Body: Calibri if available.
* If Calibri is unavailable, use Arial, Helvetica, or Aptos as the body-font fallback.

---

## Visual QA Checklist

After rasterizing, inspect every `slide-*.jpg` for:

* text overflow,
* clipped titles,
* tiny unreadable text,
* inconsistent margins,
* weak contrast,
* missing visual hierarchy,
* mismatched fonts,
* crowded layouts,
* excessive bullets,
* visuals that feel decorative rather than meaningful,
* duplicated speech text on slides,
* inconsistent motif or style drift.

Fix all visible issues before finalizing.

---

## File Rules

Primary output:

* `output.pptx`

Temporary generated files:

* `output.pdf`
* `slide-*.jpg`

Do not rename the final deck unless asked.

Do not overwrite source Markdown files unless explicitly instructed.

It is acceptable to overwrite generated files such as `output.pptx`, `output.pdf`, and `slide-*.jpg` during the build/QA loop.

---

## Implementation Notes

Use `pptxgenjs` as the main slide-generation tool.

Use `lucide-static` for clean, consistent icons when icons are helpful.

Use `sharp` if SVGs or images need resizing, conversion, or preprocessing.

Use `mini-svg-data-uri` if embedding SVGs as compact data URIs is useful.

Use `python-pptx` only when direct inspection or patching of a `.pptx` is easier than doing it in JavaScript.

Keep the implementation readable and maintainable. Prefer reusable helper functions for common slide elements such as titles, cards, section headers, icons, diagrams, and footer treatments.
