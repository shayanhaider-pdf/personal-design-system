# Dashboard 01 — Notion-native blueprint

Use this as a reference, not a React embed. Native Notion cannot enforce arbitrary CSS, Geist, exact radius, custom hover states or interactive Recharts. Use default font, full-width page, neutral icons, restrained callouts and native databases. No new dark variant.

## Overview
Create a full-width page titled [Workspace / Project name]. Add a single-line subtitle describing scope and last update. A small link row can replace the app sidebar (Overview, Projects, Records, Reports, Settings). Avoid duplicate navigation.

## Key metrics
Use a four-column row on desktop, with one neutral callout per metric: Total records, Completed, In progress, Blocked. Each contains a label, prominent metric, unit or comparison, and concise context. Use linked filtered database views/counts or formula/rollup properties for live values; placeholder values are not live. Let Notion stack columns on small screens.

## Trend
Use a native chart view if available in the workspace, or an embedded/static chart with title, date range and source. Use gray series and one justified highlight; include text labels or a data view. Add 7/30/90-day filtered views where supported.

## Records
Create or link a database with Name (title), Status (status), Category (select), Owner (person), Updated (date), Target (number), Progress (formula or rollup as appropriate). Add table view with filter/sort, board by status and a completed view. Use native row pages as detail drawers. Do not invent progress formulas without understanding underlying data.

## Example copy-ready structure
# Workspace overview
Scope: [project or team] · Updated: [date]

Overview · Projects · Records · Reports

## Key metrics
[Total records] | [Completed] | [In progress] | [Blocked]

## Activity trend
[Linked chart or visual with date range and source]

## Records
[Linked database table, filter and sort]

## Notes
[Decisions, blockers, next steps]

Use the existing project database rather than duplicating data whenever one is available. Exact platform limitations should be disclosed.
