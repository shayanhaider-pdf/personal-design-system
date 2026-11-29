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
