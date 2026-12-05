# Applying the Personal Design System

Before creating a visual artifact, read DESIGN.md and tokens.json. For document/prose typography, consult typeset.css; use Geist for body/headings and Geist Mono for code as the working reference. Apply relative hierarchy, not the web prose line-height or sizes indiscriminately to dashboards/slides.
Use approved principles as requirements. Treat candidate token values as a reference, not universally approved rules. Identify any newly proposed choices.
Use light mode only. Do not create dark variants, theme switching or dark-mode tests unless explicitly requested.
Use lime as the default primary highlight; adapt the accent when the project warrants it. Preserve monochromatic neutral surfaces and accessible foreground contrast.
Adapt to the medium, preserving readability, contrast, restrained color and clear hierarchy.
Avoid excessive decoration and large tinted backgrounds. For charts, test contrast and distinguish series with labels or other non-color cues.
When the user approves changes, update DESIGN.md and the relevant tokens or templates; preserve original references and record the rationale.

## Reuse first
Read library.json before creating a new layout. Prefer dashboard-01 for dashboards: copy only relevant pieces from templates/web/dashboard-01, retain the shared light palette and Geist mapping, replace sample data with project data, and verify typecheck/build in the target app. For Notion use templates/notion/dashboard-01.md; never paste React source as a native Notion template. Do not treat template-local compact sizing or iconography as global approval. Consult layouts/dashboard-01.md for platform-neutral composition.

## Presentation and interactive HTML references

- Read the [presentation guide](templates/presentations/README.md), [deck catalogue](templates/presentations/deck-catalogue.json) and [selection policy](templates/presentations/DECK-SELECTION.md). Business, customer, regulatory, technical consulting, academic and executive contexts use only full decks classified formal or both (businessEligible=true). Default to business-eligible if context is unknown. For informal contexts use informal or both; explicit user direction takes precedence. The user's visual review on 2026-12-05 supersedes all previous AI classifications. The 15 user-selected frontend-slides-editable versions take precedence over same-slug references. Individual slides and reusable HTML compositions remain formality-agnostic.
- For individual slides or PowerPoint, consult the [curated slide library](templates/presentations/html-ppt-curated/README.md) and its index/gallery first. Use broader libraries only if needed; initialize the pinned submodule, inspect the selected source and adapt its layout. Root DESIGN.md and tokens.json take precedence over every upstream style instruction. Never treat imported colors, fonts, motion or sample content as approved defaults.
- For editable HTML slide decks use the single [shared presentation editor](templates/presentations/editor/README.md). Select the visual composition first, then author the editable slot/object contract and assemble with its build.py. Do not import a second runtime, upstream discovery instructions or another template collection. For a read-only deck omit editor if requested. For PPTX, recreate as native editable PowerPoint elements; the HTML editor does not generate PPTX. For responsive web sections use the host layout; do not force a slide canvas.
- Render and inspect the resulting artifact; verify content fitting, accessibility and requested editing features. Keep the editor implementation lean: reuse existing runtime code, preserve safeguards and add a regression check for any change.
