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
For individual slides or PowerPoint, consult templates/presentations/html-ppt-curated/README.md, index.json, gallery.html and AGENTS.md first; select a curated layout and adapt it with native editable PowerPoint elements or HTML. Use broader libraries only when a curated layout is unsuitable. For slides, PowerPoint or standalone interactive HTML segments, consult templates/presentations/README.md and the beautiful-html-templates entry in library.json before inventing a layout. Initialize the pinned submodule if needed, read its AGENTS.md and index.json, inspect gallery screenshots and the selected template's design.md and HTML. For PowerPoint, adapt the visual composition into the requested editable format; these are HTML templates, not native PPTX files. For interactive HTML, adapt relevant composition and CSS/JS, not necessarily the fixed slide stage. Treat upstream styles as optional references; preserve approved Personal Design System rules unless the user explicitly selects an upstream style or requests otherwise. Do not copy sample content into real output. Render and inspect the result.
