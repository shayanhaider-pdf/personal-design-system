# Presentation & interactive HTML template library

**Required selection:** [User-approved deck classification guide](DECK-SELECTION.md) and [deck catalogue](deck-catalogue.json). For business or unspecified contexts use formal or both full decks; informal contexts use informal or both. The user's visual review is authoritative. [User-selected frontend-slides-editable](frontend-slides-editable/README.md) versions take precedence over duplicate names. Individual slide layouts are style-agnostic.

## Reusable elements

[Compact agenda](agenda/README.md): two approved, interchangeable context-agnostic variants (minimal dividers and subtle active background).

## Shared HTML editor

For editable browser presentations, use [the shared editor](editor/README.md) with the selected layouts below. It provides edit mode, media, page management, history and standalone export without changing template selection or design rules. Native PowerPoint remains a separate workflow.

## Curated individual slide library

Use [html-ppt-curated](html-ppt-curated/README.md) as the first choice for individual PowerPoint and HTML slide layouts. Contains the 30 user-selected original HTML slides, a visual gallery and a machine-readable index. The broader library below remains an optional reference.

[Beautiful HTML Templates](https://github.com/zarazhangrui/beautiful-html-templates/tree/e5e204fb1f3b06290846e7dcd7aceddabeceec8c) by Zara Zhang (MIT) is included as a pinned Git submodule at [beautiful-html-templates](./beautiful-html-templates). The pin comes from the supplied ZIP archive; its index.json matches the upstream commit. It contains all 34 HTML templates, 102 screenshots, design specifications, metadata, runtime and scripts.

## Browse or use

```bash
git submodule update --init --recursive
```

- [Visual gallery](https://github.com/zarazhangrui/beautiful-html-templates/blob/e5e204fb1f3b06290846e7dcd7aceddabeceec8c/README.md)
- [Template index](https://github.com/zarazhangrui/beautiful-html-templates/blob/e5e204fb1f3b06290846e7dcd7aceddabeceec8c/index.json)
- [Agent instructions](https://github.com/zarazhangrui/beautiful-html-templates/blob/e5e204fb1f3b06290846e7dcd7aceddabeceec8c/AGENTS.md)
- [License](https://github.com/zarazhangrui/beautiful-html-templates/blob/e5e204fb1f3b06290846e7dcd7aceddabeceec8c/LICENSE)

For slides and HTML decks, choose a template using the index, inspect screenshots, read the selected design instructions and adapt the original HTML. For native PowerPoint, use the visual layout as a reference and recreate it with editable PowerPoint elements. For interactive web segments, borrow the relevant layout and interactions, adapting them to the host page. Do not apply a fixed 16:9 canvas to normal responsive web sections unless requested.

These are external reference designs, not new approved personal design tokens. Preserve source attribution and the MIT license. Keep upstream source unchanged and put adaptations outside the submodule. Apply the personal design system where requested; use the upstream style directly when the user requests it.
