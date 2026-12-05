# Personal Design System

Draft v0.5 — a platform-independent visual language for presentations, web interfaces, analytics, Notion and documents.

- [Design handbook](DESIGN.md): approved principles and candidate specifications.
- [Design tokens](tokens.json): light-mode reference values and approved theme/accent policies.
- [Original CSS](references/shadcn-bbYRY1I.css): unmodified historical theme export, including inactive dark mode.
- [Typeset stylesheet](typeset.css): original typography and prose formatting reference.
- [AI instructions](AGENTS.md): how to apply the system.

Approved: monochromatic, white-first design; adaptive accents with lime as the default; light mode only. No dark-mode implementation or maintenance is required. Geist / Geist Mono and the Typeset prose scale are the working typography reference. Compact UI and slide typography, spacing and chart accessibility remain open.

## Reusable library
- [Dashboard 01 — web starter](templates/web/dashboard-01/README.md): full upstream block source and shared primitives adapted to the design system.
- [Dashboard 01 — platform-neutral layout](layouts/dashboard-01.md)
- [Dashboard 01 — Notion-native blueprint](templates/notion/dashboard-01.md)
- [Machine-readable catalogue](library.json)

- [Beautiful HTML Templates](templates/presentations/README.md): 34 upstream presentation templates with HTML, design instructions and screenshots for slides or interactive web segments.

- [Curated individual slide layouts](templates/presentations/html-ppt-curated/README.md): 30 user-selected HTML slide references for editable PowerPoint and HTML.

- [User-approved full-deck classification](templates/presentations/DECK-SELECTION.md): 34 reviewed deck styles (8 formal, 15 informal, 11 both), including 15 personally curated versions; individual layouts remain style-agnostic.
- [Shared editable HTML presentation editor](templates/presentations/editor/README.md): one reusable editing runtime for existing slide designs; no new template library.
