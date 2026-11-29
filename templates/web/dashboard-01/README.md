# Dashboard 01 — personal design system
Source: [shadcn dashboard-01](https://github.com/shadcn-ui/ui/tree/0e5b2e621a9ee4cf6a604bbe6c5c0d5b70561eb4/apps/v4/registry/new-york-v4/blocks/dashboard-01), MIT. See LICENSE.upstream.md and UPSTREAM.json for file-level provenance. All 11 block files and recursive registry dependency files are included locally, with their imports relocated.

## Use
Copy this directory into a new workspace, install with `npm install`, then `npm run dev` and open /dashboard. Use a supported Node version for Next.js. The template is a Next.js / React / Tailwind v4 starter, based on the upstream legacy Radix registry. For an existing project copy the needed components, hooks and data and merge the token mapping rather than overwriting the project's globals. `npm run typecheck` and `npm run build` should be run after install. Dependency versions are based on the pinned upstream app; this starter has not been installed or browser-tested in this session. No lockfile has been generated.

## Visual reconciliation
Light only. Use existing light design tokens; lime is the default action color with adaptive overrides. Flat white cards, thin borders, 0.45rem radius and Geist/Geist Mono. Typeset is scoped to prose; compact dashboard uses 14px / 1.5 as a template-local working default, not a global standard. Grayscale chart series with dashed mobile stroke, visible legend and restrained solid fills. Preserve textual status labels and neutral status icons; detailed status palette remains open. Upstream Tabler/Lucide icon dependencies retained pending a global icon decision. Navigation and table labels/data are examples. No authentication, persistence or backend is included. No new dark mode dependency or switcher.

## Reusable pieces
- app/dashboard/page.tsx: responsive page shell and data wiring.
- components/dashboard-01: sidebar, header, KPI cards, chart, table, navigation and user menu.
- components/ui: shared controls and primitives.
- hooks/use-mobile.ts: responsive behavior.
- app/globals.css: design tokens and scoped styling; app/typeset.css: prose.
- [Notion mapping](../../notion/dashboard-01.md) and [layout specification](../../../layouts/dashboard-01.md).
