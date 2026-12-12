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

## Cross-format reference and example expansion

- [Browse references by output](references/README.md): sourced examples for presentations, web/HTML, visualizations, Notion and documents, with reuse rights and adaptation notes.
- [Original composition previews](templates/examples/index.html): download/open locally to compare documentation, forms, AI workspaces, landing pages, analytical reports and decision memos. These are candidate specimens; compact scales and new composition choices remain proposals.
- [Reference catalogue](references/catalogue.json): machine-readable metadata, source links, verification levels and approval status.
- [Document blueprints](templates/documents/README.md) and [Notion blueprints](templates/notion/README.md): reusable structures; Notion files are native-content blueprints, not React or CSS templates.

This addition fills gaps around the existing presentation libraries and dashboard rather than importing another competing runtime. New references are candidates, not approval of upstream styles or a change to DESIGN.md/tokens.json.


## Approved external identities and design intelligence

- [Design workflow](workflow/design-workflow.md) and [adaptation checklist](workflow/adaptation.md): short medium-specific consultation, original examples, option critique, project identity selection, full component adaptation, final quality gate.
- [130 approved alternative identities](identities/index.json) from Awesome DESIGN.md. Originals are pinned in `vendor/awesome-design-md`; hosted previews remain links because the pinned Git tree does not contain the preview HTML. Only manifest entries are approved; upstream archives may contain additional non-approved entries.
- [381 approved UI UX Pro Max review cards](knowledge/index.json): 375 source selectors (including 23 whole-stack references), six illustrative bundles. Original dataset and scripts are retained in a pinned submodule; only approved selectors guide design. Additional rows are retained as upstream material, not automatically approved. No upstream skill installed or executed.
- To retrieve source in a trusted clone: `git submodule update --init vendor/awesome-design-md vendor/ui-ux-pro-max-skill`. The two upstream MIT licenses are preserved in their respective submodules; independently hosted brand assets may have separate rights. Do not overwrite or redistribute unverified brand assets. Keep adapted outputs separate.
- Default tokens and all existing templates remain intact. Use selected source files only. The actual workflow skill and Impeccable adapter live in personal-agent-skills.

## AI-efficient design retrieval

Use [the retrieval guide](workflow/retrieval.md) and `node scripts/design_catalog.cjs search "task intent" --type deck --limit 3` rather than reading all source catalogues. Node.js standard library only; no packages, embeddings, or network calls. The generated index includes original source locators, approved-only default selection, candidate opt-in, exact knowledge row selectors, and small GitHub-only lookup/detail files. Run reindex and validate after canonical changes; CI checks consistency. The short AGENTS.md routes to medium-specific authoring policy and selected source files.
