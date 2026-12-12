# Cross-output reference library

This library expands choices across the five existing output categories. New entries are **candidate references**, and the local examples are **original candidate specimens**. Their compact sizing, spacing and layouts are proposals; they do not amend approved design rules or tokens.

Open the [local specimen gallery](../templates/examples/index.html) in a browser to compare six compositions. It uses no network scripts, fonts or third-party media. Geist is the working font name with a system fallback. The page labels illustrative data and implements only local preview controls.

The [machine-readable catalogue](catalogue.json) contains 28 records: four existing baselines, 18 candidates and six user-selected web references (including one full application). Every record includes a source, preview, license evidence, reuse policy, useful elements, adaptation notes, tone, density and verification date. Source checks were performed on 2026-12-11. Linked upstream pages have not been visually or runtime tested in this intake.

## Choose by the output

| Output | Start here | Use it to compare |
| --- | --- | --- |
| Presentations | Existing [Monochrome, Cartesian and Capsule](https://github.com/shayanhaider-pdf/personal-design-system/blob/main/templates/presentations/deck-catalogue.json) | Neutral formal baseline, analytical structure and softer modular grouping. Keep the existing selected versions and shared editor. |
| Websites and HTML | [Starlight docs](https://starlight.astro.build/), [shadcn fields](https://ui.shadcn.com/docs/components/field), [AstroWind landing examples](https://astrowind.vercel.app/), [assistant-ui copilot](https://www.assistant-ui.com/examples/form-demo) and [artifacts](https://www.assistant-ui.com/examples/artifacts) | Documentation navigation, grouped forms, product explanation and AI workspaces. The existing [dashboard starter](https://github.com/shayanhaider-pdf/personal-design-system/tree/main/templates/web/dashboard-01) remains the app-shell baseline. |
| Full applications | [Jellyfin](applications/jellyfin/README.md) | Media/content libraries, browsing, detail screens and playback. Also eligible for website/HTML design references; use the same canonical record. |
| Visualizations | [Observable Plot examples](https://observablehq.com/@observablehq/-/collection/plot-examples), [labeled trend](https://vega.github.io/vega-lite/examples/interactive_multi_line_label.html), [small multiples](https://vega.github.io/vega-lite/examples/facet_grid_bar.html), [Mermaid flowcharts](https://mermaid.js.org/syntax/flowchart.html), [gearing interaction](https://observablehq.com/@d3/epicyclic-gearing) | Trend, comparison, distribution, systems and moving mechanisms. Select by analytical or explanatory purpose. |
| Notion | Official [Design System](https://www.notion.com/templates/product-design-system), [Projects & Tasks](https://www.notion.com/templates/notion-projects-and-tasks), [Product Spec](https://www.notion.com/templates/product-spec-notion) and [Engineering Wiki](https://www.notion.com/templates/engineering-wiki) | Native hierarchy, linked records, focused views and build briefs. Some Marketplace extractions omit the actual template; inspect natively before adopting. |
| Documents | [Quarto report](https://quarto-dev.github.io/quarto-gallery/articles/html/html.html), [margin layout](https://quarto-dev.github.io/quarto-gallery/page-layout/tufte.html), [Typst compact report](https://typst.app/universe/package/basic-report/), [MADR decisions](https://github.com/adr/madr) | Evidence-led prose, side notes, short printable reports and concise decisions. A new document engine is optional. |

## Original reusable blueprints

These are original Markdown starting points, not exported Word files or already-created native Notion templates. Replace bracketed prompts with real content and delete sections that do not help the reader.

| Documents | Native Notion blueprints |
| --- | --- |
| [Decision memo](../templates/documents/decision-memo.md) | [Reference record](../templates/notion/reference-record.md) |
| [Evidence report](../templates/documents/evidence-report.md) | [Product brief](../templates/notion/product-brief.md) |
| [Technical guide](../templates/documents/technical-guide.md) | [Decision log](../templates/notion/decision-log.md) |

## Reuse and overlap decisions

- Reuse existing slide libraries, classifications and the shared presentation editor. This intake adds no presentation library or runtime.
- Extend the existing dashboard's primitives for forms. A reference does not require adding a second UI kit.
- Treat assistant-ui copilot/artifacts as two patterns from one source family, and Vega-Lite trend/small-multiple charts as two patterns from one source family.
- Observable Plot and Vega-Lite provide overlapping chart references. Prefer the target project's existing plotting library when implementing their compositions.
- Quarto article and margin layouts share a source family. Typst is an optional print reference, not a required new dependency.
- Preserve existing Notion Projects, Checklist items and relations. Use blueprint sections in the right existing page; create no parallel project/task system.

## Source versus specimen

Source links show upstream work. The local gallery uses original HTML/CSS and fabricated, clearly labeled example content; it is not a reproduction of those pages. Reference licenses are recorded for possible future reuse. This intake copies no upstream implementation, images, fonts or template text.

MIT/ISC/BSD permissions for software do not automatically cover external media, data or hosted notebooks. Notion Marketplace templates and the D3 notebook remain link-only here because redistribution rights were not verified. If source is later imported, select the required files, pin the revision and preserve the applicable license and attribution.

Candidate specimens follow the recorded light-only white/neutral direction and default lime accent. They do not resolve pending global typography, spacing, status-color or chart rules. Root [DESIGN.md](https://github.com/shayanhaider-pdf/personal-design-system/blob/main/DESIGN.md) and [tokens.json](https://github.com/shayanhaider-pdf/personal-design-system/blob/main/tokens.json) remain authoritative.

## User-selected web component references

- [Orbit Hero by @floodesign](https://21st.dev/@floodesign/components/orbit-cards-hero) (`web-orbit-cards-hero`): animated cards around a stable focal point. Retrieve the original source and integration prompt when needed. The supplied originals remain unadapted; the public catalogue does not mirror preview media or media-containing source. Code is listed as MIT; check asset rights separately. No global tokens or design rules are changed.

## User-selected full-page web templates

These four original packages are classified by page purpose and reusable interaction patterns, rather than treated as global design rules. All are credited to Kedhareswer Naidu; MIT code licensing is declared in the supplied documentation. Preserve the supplied ZIPs, examples and documentation without modification.

| Subcategory | Template | Reusable patterns |
| --- | --- | --- |
| Product & e-commerce / scroll storytelling | [Alto Coffee](https://kedhar-components.pages.dev/#alto-coffee-template) | Environmental transitions, geographic origins, parallax product cards, product demonstrations, commerce UI |
| Events & conferences / registration | [Onward Summit](https://kedhar-components.pages.dev/#onward-summit-template) | Pointer-responsive glyphs, role-specific content, agenda filters, calendar export, registration |
| Portfolios & creative showcases / motion storytelling | [Glyph Fan Motion](https://kedhar-components.pages.dev/#glyph-fan-motion-template) | Icon-to-letter reveal, scatter and fan, scroll scenes, kinetic typography, testimonials |
| SaaS & fintech / live product demonstrations | [Teal Treasury](https://kedhar-components.pages.dev/#teal-treasury-landing) | Interactive dashboard hero, feature morphs, charts, calculators and pricing |

For exact versions, consult `originalIntake` in `catalogue.json` and retrieve the original ZIPs from the owner's private ChatGPT Library under `Personal Design System/Original Web Templates`. Each original archive has a SHA-256 checksum. The public repository records the catalogue, not the original ZIP bytes. Future agents may adapt the templates to a requested target format; no original styles, code or design tokens are changed by this intake. External media rights and dependencies must be checked before deploying; default product, registration and financial interactions are illustrative. Archive integrity was checked, but live previews and builds were not run.

## User-selected full-application references

- [Jellyfin — personal media server](applications/jellyfin/README.md) (`app-jellyfin`): media/content library and playback experience; cross-listed under full applications and web/HTML. Original prompt and exact server revision retained. The server source is GPL v2 and the web UI is in a separate repository. Retrieve the relevant source only at implementation time; do not install or adapt during catalogue intake.

## External identity and knowledge collections

The approved identity and knowledge indexes are separate from this cross-output composition catalogue: [identities](../identities/index.json), [knowledge](../knowledge/index.json). Use them with [the design workflow](../workflow/design-workflow.md); do not duplicate full-deck or component records, treat external identities as templates, or overwrite originals.
