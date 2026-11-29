# Design handbook — v0.4 draft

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
- Typeface, spacing scale, iconography, shadow rules and detailed semantic status palette remain open.

## Platform adaptations (proposed)
Web: apply the light CSS tokens, with justified accent overrides.
Presentations and documents: convert to sRGB/hex and adapt typography, margins, line weights and layout to the medium.
Charts: use restrained grayscale with intentional highlight, labels and accessible series differentiation.
Notion: use native neutral styling and consistent page hierarchy; exact colors and radii are not generally available.

## Decision history
2026-11-29: Approved Swiss/Graphite direction; imported candidate theme bbYRY1I with exact source CSS.
2026-11-29: Approved adaptive accent strategy (B), with lime as default; removed dark mode from scope to reduce maintenance. Original source retained unchanged. Typography and additional specifications pending.
