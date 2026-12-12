# Design handbook — v0.5 draft

This handbook defines the personal default visual identity. Explicit project-specific alternatives follow [the design workflow](workflow/design-workflow.md); they do not amend this handbook or tokens.

## Approved direction
- Combine white-first Swiss-style clarity with Graphite-style soft rounding.
- Maintain light mode only. Do not build, test or maintain a dark variant or theme switcher unless explicitly requested.
- Use predominantly monochromatic surfaces, visual hierarchy, whitespace and contrast to guide attention.
- Adopt adaptive accents: lime is the default primary highlight, but projects may use a different accent when justified by purpose or context. Keep neutral surfaces consistent, avoid competing accents and ensure foreground contrast.
- Avoid warm beige palettes and large blue-on-blue surfaces.
- Maintain consistency across media without forcing identical components.

## Candidate implementation
The exact source theme is archived in references/shadcn-bbYRY1I.css. Active light-mode reference values are in tokens.json. Preserve source values as OKLCH.
- White backgrounds and near-black text.
- Lime is the default primary action color; the CSS accent role is neutral, not lime. When adapting the primary, update its foreground and relevant sidebar/interaction roles coherently.
- Base radius 0.45rem (7.2px at a 16px root).
- Five grayscale chart colors. Test contrast against white backgrounds and do not rely on color alone to distinguish series.
- Layout spacing scale, compact UI and slide typography, iconography, shadow rules and detailed semantic status palette remain open.

## Typography (working reference)
Source: user-provided shadcn/typeset CSS in typeset.css and screenshot showing Geist and Geist Mono. The stylesheet inherits its body font and refers to heading/mono variables; map these to Geist / Geist Mono in the implementing app. Do not assume the CSS itself installs fonts.
- Body and headings: Geist; code: Geist Mono. Use a suitable system fallback where font installation is unavailable (platform fallback selection pending).
- Long-form prose: 1em base, 1.125x below 48rem; 1x at 48rem and above or print; line height 1.75 and block rhythm 1.25em.
- H1/H2/H3/H4 ratios: 1.75/1.25/1.125/1; weight 600; respective line heights 1.3/1.4/1.45/1.5.
- H5/H6: 0.875/0.8125, weight 500, muted color, line height 1.5; H6 uppercase with 0.08em tracking.
- Strong weight 600; links weight 500 and underlined; tables tabular numbers with 1.5 line height and thin row rules; captions 0.875em in muted color; code uses mono.
- Use this relative hierarchy for documents and content, not as fixed pixel/point sizes for presentations or dense dashboards. The mobile multiplier is a web prose rule, not a universal requirement. Compact UI, slide scales and general layout spacing remain pending.
- Preserve the original stylesheet, including its semantic mark highlight; adapt the visual implementation only when necessary.

## Platform adaptations (proposed)
Web: apply the light CSS tokens, with justified accent overrides.
Presentations and documents: convert to sRGB/hex and adapt typography, margins, line weights and layout to the medium.
Charts: use restrained grayscale with intentional highlight, labels and accessible series differentiation.
Notion: use native neutral styling and consistent page hierarchy; exact colors and radii are not generally available.

## Decision history
2026-11-29: Approved Swiss/Graphite direction; imported candidate theme bbYRY1I with exact source CSS.
2026-11-29: Approved adaptive accent strategy (B), with lime as default; removed dark mode from scope to reduce maintenance. Original source retained unchanged. Typography and additional specifications were pending.

2026-11-29: Imported user-supplied Typeset stylesheet and captured Geist / Geist Mono as working typography choice. Prose hierarchy extracted; compact UI/slide sizing remains open.

## Presentation reference selection (approved direction, 2026-12-05)
Complete deck references are classified formal, informal or both according to the user's visual review on 2026-12-05. Business and unknown contexts use formal or both; informal contexts use informal or both. The user's classifications supersede earlier AI assessments. Individual slide compositions and reusable HTML elements are style-agnostic. See [selection guide](templates/presentations/DECK-SELECTION.md). Source style remains a reference, not a change to approved tokens.

## Presentation and HTML information economy (approved 2026-12-05)

- No standalone eyebrow/kicker, section tag, decorative top-right badge or redundant micro-label. No alternate/monospace font for decorative labels. Apply to both formal and informal decks and analogous HTML sections; strip these from imported templates.
- Slide header: omit it or use the [approved compact agenda element](templates/presentations/agenda/README.md), containing ALL actual deck sections in order. Choose minimal dividers or subtle active background according to color and visual density; both are allowed in any deck. Keep the row top-left, close to the top edge, content-width only, with muted inactive sections. Cover/title slide has no agenda or header. Example: Role overview | Delivery approach | Project examples (bold Delivery approach on the delivery slide). In HTML, use an equivalent section navigator only when it aids orientation; no invented navigation for standalone components.
- No decorative numbering, zero-padded numbers (01, /01, 01/03), or project/card enumeration. Use plain 1, 2, 3 only when sequence conveys meaning (e.g. process steps). No default slide counters or redundant counts.
- No repetitive footers, company/role/section labels or decorative footer rules. Retain only required attribution, legal information or explicitly requested navigation; actual interactive editor controls are separate from slide content.
- Reclaim the freed space for content and useful whitespace, not new ornaments. Before delivery visually check every slide for these violations. These rules override all source-template styling; required content, titles, data labels and meaningful diagrams remain intact.
