# Compact agenda — approved reusable element

One component, two variants. Both are context-agnostic, not full-deck templates; choose according to slide density, color and visual richness, or explicit user preference.

- **dividers:** muted inactive sections, subtle vertical separators, bold active section. Prefer when the content is visually rich or the accent would compete with it.
- **soft:** muted inactive sections, bold active section on a small pale accent background. Prefer when a restrained accent improves orientation.

Use a consistent variant within a deck. Keep the row top-left, close to the top edge (8px in the 1440px prototype, roughly 22–23px high), content-width only, with minimal padding and inherited Geist typography. Include every real section in order; no numbering or decorative labels. Omit on the title slide and when navigation adds no value. Wrap on narrow screens rather than clip; adapt sizing to the medium. For an alternate project accent override both soft background and text colors with accessible values.

[agenda.css](agenda.css) is the shared implementation. Example:

```html
<nav class="deck-agenda" data-variant="dividers" aria-label="Presentation sections">
  <span>Role overview</span>
  <span aria-current="page">Delivery approach</span>
  <span>Project samples</span>
</nav>
```

Use `data-variant="soft"` for the other style. For interactive HTML use buttons or links and update the single `aria-current="page"` item on navigation. For native PowerPoint recreate with editable text and shapes. For editable HTML decks inline the scoped CSS into the existing deck builder; do not introduce a second runtime.

Download [demo.html](demo.html) and agenda.css into the same folder and open the demo to compare both. Example content is illustrative, not a required deck layout.
