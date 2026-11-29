# Design handbook — v0.3 draft

## Approved direction
- Combine white-first Swiss-style clarity with Graphite-style soft rounding and a matching dark mode.
- Use predominantly monochromatic surfaces, visual hierarchy, whitespace and contrast to guide attention.
- Avoid warm beige palettes and large blue-on-blue surfaces.
- Maintain consistency across media without forcing identical components.

## Candidate implementation
The exact theme export is in references/shadcn-bbYRY1I.css and tokens.json. Preserve source values as OKLCH.
- White backgrounds and near-black text in light mode; dark backgrounds and charcoal cards in dark mode.
- Lime is the primary action color in this reference; its use as the universal highlight is pending explicit approval. The CSS accent role is neutral, not lime.
- Base radius 0.45rem (7.2px at a 16px root).
- Five grayscale chart colors, identical in both modes. Test contrast against each background; do not rely on color alone to distinguish series.
- Typeface, spacing scale, iconography, shadow rules and semantic status palette beyond the supplied tokens remain open.

## Platform adaptations (proposed)
Web: apply the exact CSS tokens after approval.
Presentations and documents: convert to sRGB/hex and adapt typography, margins, line weights and layout to the medium.
Charts: use restrained grayscale with intentional highlight, labels and accessible series differentiation.
Notion: use native neutral styling and consistent page hierarchy; exact colors and radii are not generally available.

## Decision history
2026-11-29: Approved Swiss/Graphite direction; imported candidate theme bbYRY1I with exact source CSS. Typography and additional specifications pending.
