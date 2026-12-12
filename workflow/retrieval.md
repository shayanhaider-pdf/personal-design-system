# Retrieve and maintain design resources

## Fast path (Node.js 18+ and Git; no packages, APIs or embeddings)

Run from this repository's checkout. Search works without initializing vendor submodules. Results are JSON and default to three records; never paste whole index files into a model when the CLI is available.

```sh
node scripts/design_catalog.cjs search "formal analytical presentation" --type deck --limit 3
node scripts/design_catalog.cjs search "two column comparison" --type component --limit 3
node scripts/design_catalog.cjs search "accessible charts" --type knowledge
node scripts/design_catalog.cjs search "minimal technical design" --type identity
node scripts/design_catalog.cjs related slide:two-column --type component
node scripts/design_catalog.cjs locate deck:cartesian
node scripts/design_catalog.cjs show identity:apple
node scripts/design_catalog.cjs show slide:two-column --content --max-chars 12000
node scripts/design_catalog.cjs stats
```

Search returns compact, ranked candidates, exact IDs, short summaries and source/preview pointers. It uses deterministic lexical ranking, not semantic embeddings or visual verification; adjust distinctive search terms if needed. Default selection excludes candidates and informal-only full decks. Use `--formality informal` for explicitly informal deck work, `--formality any` only for an explicit exception; `--include-candidates` only if exploring unapproved references. Use `--medium`, `--category`, `--type`, `--exclude ID` (repeat) and `--limit 1..10`. When asking for different examples, exclude previously seen canonical IDs. Cross-medium components can be searched without a medium restriction. `show` and `locate` accept exact canonical IDs or recorded aliases, including an explicitly named candidate. Related search excludes its own ID; it suggests candidates, not proven compatible components.

`locate` returns canonical metadata file/key, selected source file paths with roles, provenance and pinned source, previews and CSV selectors. Retrieve **only selected files**. `show --content` reads one selected text file; choose an exact listed `--file PATH` if needed. CSV records return one exact `No` row, not the dataset. Whole-stack references require `--row N`; verify the stack rule in the original. For a selected identity, read the complete original specification (use direct file access or raise `--max-chars`; the response explicitly reports truncation). Hosted/linked references may have no local source. Source previews may be reconstructed or from the corresponding upstream same-slug deck rather than the selected version: respect previewKind.

## GitHub-only fallback

Search the generated `index/` directory using the appropriate **lookup** file, or GitHub code search restricted to it where available. Each lookup row is `[id,title,status,keywords,detail-file,line]`. Read only selected lines in the detail shard using the connector's file-range option. Lines are 1-based; a trailing comma is just JSON array punctuation. The [manifest](../index/manifest.json) maps every shard/lookup, but do not load it unless needed. The detail shards hold at most 12 records and approximately 10k characters. The lookup lists are abbreviated; use exact IDs and consult the authoritative record if needed.

| Task | Lookup under index/ |
|---|---|
| Identity | lookup-identity-default.json, lookup-identity-professional.json, lookup-identity-everyday.json, lookup-identity-expressive.json |
| Full presentation | lookup-templates-decks.json |
| Individual slide/layout | lookup-components-slides.json |
| Web components | lookup-components-web.json |
| Cross-output reusable element | lookup-components-other.json |
| Web/app/document/Notion | lookup-templates-web.json, lookup-templates-document.json, lookup-templates-notion.json |
| Animation / visualizations | lookup-animations.json, lookup-visualizations.json |
| Chart / design / UX / motion / platform knowledge | lookup-knowledge-charts.json, lookup-knowledge-styles.json, lookup-knowledge-ux-guidelines.json, lookup-knowledge-motion.json, lookup-knowledge-app-interface.json, lookup-knowledge-stacks.json |
| Page patterns / proposals / curated bundles | lookup-knowledge-landing.json, lookup-knowledge-ui-reasoning.json, lookup-knowledge-bundles.json |
| HTML presentation runtime | lookup-runtime.json |

Use pinned upstream source links for submodules when the connector cannot access the gitlink's contents. Use exact CSV selectors; fetch the selected CSV row or locally filter without flooding the model. Never treat a link, screenshot, generated metadata or unreviewed archive row as proof of approval, license clearance, or implementation testing. Connector-only lookup is less capable than the CLI; state when ranking is manual.

## Canonical records and edits

- Full-deck entries: templates/presentations/deck-catalogue.json. Keep one ID per slug and the selected version's precedence. Individual slides: templates/presentations/html-ppt-curated/index.json.
- Cross-medium references: references/catalogue.json. Record useful elements, tags, medium/category, approval, provenance and license, and exact files when copied; use aliases to link an existing canonical record. Existing dashboard components are derived from tracked files in the designated dashboard component directory.
- New first-class reusable local resources: library.json. Add id, title, type (template, component, animation, visualization, application, runtime, or layout/reusable-element aliases), status, medium array, tags/useCases, exact files (path/role objects or path strings) or external source, provenance and license. Use type collection only for nonselectable aggregate containers. For a new full deck, identity or knowledge record use its dedicated canonical manifest. Never add duplicate IDs or aliases; candidates require separate user approval.
- External identities and approved knowledge selectors: identities/index.json and knowledge/index.json. Keep pins and original sources intact; update search hints only from verified source data. Source hints in metadata/search-hints.json are compact extracted labels/keywords and pinned screenshot links, not a second authority on approvals. Reindex regenerates all lookup/detail shards from canonical catalogues plus those hints. Local curated deck hints are synchronized by ordinary reindex. If upstream pins or approved source rows change, refresh hints from explicitly initialized pinned submodules; a missing hint fails closed.

After an authorized change: locate the record; edit only its canonical metadata or explicitly requested working template, preserve original third-party sources and use a separate project-local derivative for adaptations. Stage new assets and canonical files before reindexing (the dashboard uses tracked files only).

```sh
node scripts/design_catalog.cjs reindex
# Stage generated additions/removals before validation, e.g. git add index metadata
node scripts/design_catalog.cjs validate
node --test tests/design_catalog.test.cjs
# If upstream pins or approved identity/knowledge rows changed:
# initialize the relevant trusted submodules explicitly first
node scripts/design_catalog.cjs reindex --refresh-upstream
node scripts/design_catalog.cjs validate --strict
```

The ordinary validator reports uninitialized upstream paths as deferred; strict validation requires the three pinned submodules. Neither command installs, downloads, executes vendor code or changes approval. Commit canonical changes, regenerated index/hints, and relevant tests together. Never hand-edit generated index JSON. CI checks the index for staleness and regression tests; check git diff for unrelated changes. 
