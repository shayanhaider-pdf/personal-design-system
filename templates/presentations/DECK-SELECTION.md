# Presentation template selection

Use [deck-catalogue.json](deck-catalogue.json) as the authoritative machine-readable routing index for all 34 unique full-deck styles. User-selected versions take precedence over older same-name entries. The 30 curated individual slide layouts remain style-agnostic and can be reused in either context. 

## Business / formal

Formal means the original design has a restrained, credible visual hierarchy that can be adapted for client deliverables, management updates, regulated work, advisory, research or executive presentations. Use only these full-deck references for business tasks; if no context is provided, default to formal. Even formal source styling must be adapted to the approved light-only, white-first palette, Geist typography and restrained adaptive accent. In particular dark, cream and saturated original backgrounds are not approved design tokens. 

| Deck | Source | Rationale |
|---|---|---|
| [Blue Professional](frontend-slides-editable/templates/blue-professional/template.html) | Selected upload | Restrained single accent, clear modern sans, consulting and B2B hierarchy. |
| [Cartesian](frontend-slides-editable/templates/cartesian/template.html) | Selected upload | Quiet neutral palette, classical serif and clean sans, considered whitespace; white-first adaptation needed. |
| [Editorial Forest](frontend-slides-editable/templates/editorial-forest/template.html) | Selected upload | Quarterly-review structure and composed serif hierarchy; neutralize pink and large dark fields for business. |
| [Emerald Editorial](beautiful-html-templates/templates/emerald-editorial/template.html) | Existing library | Executive briefing structure, controlled editorial hierarchy; replace saturated fields with white and restrained accents. |
| [Grove](beautiful-html-templates/templates/grove/template.html) | Existing library | Classical serif and calm single accent suit advisory work after removing dark fields and warm palette. |
| [Monochrome](frontend-slides-editable/templates/monochrome/template.html) | Selected upload | Black typography, ledger-like hierarchy and minimal ornament; replace ivory with white. |
| [Signal](beautiful-html-templates/templates/signal/template.html) | Existing library | Institutional hierarchy and sober restrained accents; adapt mixed backgrounds to light-only. |
| [Soft Editorial](beautiful-html-templates/templates/soft-editorial/template.html) | Existing library | Quiet, elegant hierarchy and low density; reduce decorative pastel accents and warm paper to neutral whites. |
| [Vellum](beautiful-html-templates/templates/vellum/template.html) | Existing library | Scholarly and restrained serif hierarchy; convert dark canvas to white. |

## Informal / expressive

These full-deck styles use expressive typography, retro motifs, saturated palettes, illustration or conspicuous visual identity. Use them for creative, informal or explicitly requested contexts; exclude from automatic business-deck selection. This is a conservative classification for the user's business context, not a judgment of design quality. 

| Deck | Source | Rationale |
|---|---|---|
| [8-Bit Orbit](beautiful-html-templates/templates/8-bit-orbit/template.html) | Existing library | Pixel-art neon arcade styling and sci-fi voice. |
| [Biennale Yellow](beautiful-html-templates/templates/biennale-yellow/template.html) | Existing library | Atmospheric sun-glow gradients and art-poster visual identity; niche rather than general corporate default. |
| [BlockFrame](frontend-slides-editable/templates/block-frame/template.html) | Selected upload | Chunky neo-brutalist outlines, neon-pastel blocks and playful visual weight. |
| [Bold Poster](frontend-slides-editable/templates/bold-poster/template.html) | Selected upload | Oversized expressive Shrikhand and dramatic poster typography. |
| [Broadside](beautiful-html-templates/templates/broadside/template.html) | Existing library | Dark high-impact headline/poster treatment and loud orange accent. |
| [Capsule](frontend-slides-editable/templates/capsule/template.html) | Selected upload | Rounded pill modules and multiple pastel-pop accents establish a playful visual identity. |
| [Cobalt Grid](frontend-slides-editable/templates/cobalt-grid/template.html) | Selected upload | Electric blue italic serif and conspicuous pixel-glitch motifs; technical-looking but expressive. |
| [Coral](frontend-slides-editable/templates/coral/template.html) | Selected upload | Oversized condensed display typography and saturated coral/black fashion-magazine treatment. |
| [Creative Mode](frontend-slides-editable/templates/creative-mode/template.html) | Selected upload | Multiple saturated accents and ultra-heavy graphic poster type. |
| [Daisy Days](frontend-slides-editable/templates/daisy-days/template.html) | Selected upload | Pastel illustrations, rainbows and cheerful hand-drawn ornament. |
| [Editorial Tri-Tone](frontend-slides-editable/templates/editorial-tri-tone/template.html) | Selected upload | Full-bleed pink, mustard and burgundy blocks and fashion-editorial display styling. |
| [Long Table](beautiful-html-templates/templates/long-table/template.html) | Existing library | Warm social/hospitality branding and bold magazine styling. |
| [Mat](beautiful-html-templates/templates/mat/template.html) | Existing library | Tactile mid-century styling, sage/orange palette and analog brand voice. |
| [Neo-Grid Bold](beautiful-html-templates/templates/neo-grid-bold/template.html) | Existing library | Neon yellow, uppercase display and assertive neo-brutalist grid. |
| [People's Platform (Block & Bold)](beautiful-html-templates/templates/peoples-platform/template.html) | Existing library | Activist-poster palette and brush/slab typography. |
| [Pin & Paper](beautiful-html-templates/templates/pin-and-paper/template.html) | Existing library | Handwriting, illustrations and paper-grain texture. |
| [Pink Script — After Hours](beautiful-html-templates/templates/pink-script/template.html) | Existing library | Hot-pink accent, dark nightlife-oriented editorial styling. |
| [Playful](beautiful-html-templates/templates/playful/template.html) | Existing library | Peach palette and upbeat indie display styling. |
| [Raw Grid](frontend-slides-editable/templates/raw-grid/template.html) | Selected upload | Thick borders, offset shadows and punchy pink/sage graphics. |
| [Retro Windows](frontend-slides-editable/templates/retro-windows/template.html) | Selected upload | Windows 95 chrome and pixel nostalgia. |
| [Retro Zine](beautiful-html-templates/templates/retro-zine/template.html) | Existing library | Handwritten and lo-fi printed-zine aesthetic. |
| [Sakura Chroma](frontend-slides-editable/templates/sakura-chroma/template.html) | Selected upload | Rainbow ribbons, condensed display type and retro cassette imagery. |
| [Scatterbrain](beautiful-html-templates/templates/scatterbrain/template.html) | Existing library | Sticky notes, handwriting and intentional visual messiness. |
| [Stencil & Tablet](beautiful-html-templates/templates/stencil-tablet/template.html) | Existing library | Stencil-cut lettering and six-color earthy archival graphic identity. |
| [Studio](beautiful-html-templates/templates/studio/template.html) | Existing library | Black/electric-yellow, high-voltage design studio typography. |

## Individual slides and HTML elements

[30 individual layouts](html-ppt-curated/README.md) are neutral composition patterns, not style classifications. Quotes, columns, charts, image splits and diagrams work in either context; adapt hierarchy, type, color, placement, spacing and interaction to the prompt. HTML UI elements can borrow relevant composition and CSS/JS, without imposing a fixed presentation canvas. Do not copy sample text or flatten PowerPoint into screenshots. Render and inspect the actual output. 

## Browser preview

Download the repo ZIP and open the local selected deck's template.html. The older broader library is a pinned submodule; initialize it with git submodule update --init --recursive or use its upstream links in the catalogue. External web fonts and chart scripts may require internet. Individual layout gallery: html-ppt-curated/gallery.html.
