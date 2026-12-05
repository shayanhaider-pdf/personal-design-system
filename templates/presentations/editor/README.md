# Shared editable HTML presentation runtime

**One editor, no new visual templates.** Source: [frontend-slides-editable](https://github.com/archlizheng/frontend-slides-editable/tree/e5663e6a0bdc2c2a673198bab3fb61036a7f20ee), MIT (notice embedded in the shell). The common runtime, including locked slots and layout unlock, is extracted from the upstream ported decks rather than importing a second template library, full skill or 46 examples. Existing templates stay unchanged.

## Generate a deck

1. Read the root [AGENTS.md](../../../AGENTS.md), [DESIGN.md](../../../DESIGN.md), [tokens.json](../../../tokens.json) and [deck selection guide](../DECK-SELECTION.md). Use existing curated layouts and formal/both business filtering. Create the actual content and CSS for this audience; no imported palette or type hierarchy is authoritative.
2. Author a fragment of direct sibling `<section class="slide" id="slide-0">…</section>` sections (sequential unique IDs), plus the slide-specific CSS in a separate file. Only put content in sections; do not copy source template navigation, page wrappers, scripts or an editor. The shared shell is the sole deck navigation and editor. Use the template's visual composition, not its original runtime. Keep content within each viewport and use a 16:9 desktop design target; check 1280×720 and requested device sizes. This editor uses scrolling viewport-sized slides, not a second fixed-stage engine.
3. Mark each editable title, paragraph, metric, table cell and image with a unique `data-edit-slot="s0-title"`, `data-slot-type="text|metric|table-cell|image"`, and `data-slot-locked-layout="true"`. Keep decoration, grids and chart axes unmarked. For freeform objects use a direct-child `.slide-edit-layer` containing elements with `class="slide-object" data-slide-object data-oid="unique" data-object-type="text|graphic|image|video"`, absolute position/size in percentages, a `.slide-object-move` button (aria-label Move object), and inner `.slide-object-text` or `.slide-object-graphic`. Handles/delete controls are injected by the editor. Do not mark the same content twice.
4. Run from repo root:

```bash
python3 templates/presentations/editor/build.py slides.html output.html --css slides.css --title "Presentation title"
```

Open output.html in Chrome. Hover the upper-left corner or press E. Read-only HTML can omit this editor; editable HTML presentations should use it unless the user asks for read-only. Native PPTX remains a separate native-element workflow. Use embedded data URLs for local images/video and inline CSS/fonts for offline portability; external fetches can fail. The editor warns on failed media embedding. Explicitly request `--mobile` if needed. Avoid sharing the same `--deck-id` across unrelated decks (browser drafts are keyed by this ID).

## Features retained

- Edit/Done, Pages sidebar, keyboard/wheel navigation, laser and fullscreen
- Locked text/image/metric/table slots, rich text (bold/italic, family and sizes), unlock current slide to move semantic components
- Move, corner and edge resizing, alignment snapping, multi-select, object deletion, add text/image/video, local media replacement and image clipboard paste
- Copy, add, reorder and delete slides; undo/redo; browser draft persistence, Save to file or download, export portable editable HTML with embedded state
- Print cleanup and reduced motion

The canonical `shell.html` includes the shared chrome, CSS, JS and slot adapter. `build.py` inlines it and reads the root tokens; no runtime build tools or runtime dependencies. Editor-specific behavior is subordinate to the design system and does not change any approved slide design decisions. Only trusted, authored slide fragments should be assembled; exported decks are executable HTML, not sandboxed documents.

## Verification and maintenance

`python3 templates/presentations/editor/test.py` runs static checks and a browser interaction suite (development-only dependency: `python3 -m pip install playwright`; install Chromium with `python3 -m playwright install chromium` or set CHROME_PATH). The suite builds a two-slide fixture rather than importing upstream presets. It tests content editing, slot identity, history, unlock, actual pointer drag/resize, image upload and replacement, slide management, save/export/reopen (including empty media placeholders), and preservation of authored typography. Test generated deliverables separately, including overflow and real content.

Maintenance: preserve the single runtime. Use [Ponytail](https://github.com/DietrichGebert/ponytail) principles: smallest complete change, reuse existing code, no additional template copies or abstractions, retain data-loss safeguards and accessibility, add a regression check for any runtime change. Upstream updates must be deliberate and tested; do not pull in upstream style/discovery rules.
