# Dashboard 01
Status: selected for reuse; template-specific implementation choices are working defaults, not new global design tokens.

Structure: left navigation rail, slim top header, responsive KPI row (1/2/4 columns), full-width time-series chart, then a record table with controls. Use the same reading order in every medium. Each KPI contains label, value, comparison/status and context; use tabular numbers. White canvas, neutral separators, soft rounding, selective accent only. Avoid tinted gradients and decorative shadows. Use Geist for UI, Geist Mono for technical identifiers only. Label chart series and statuses; use line style and color contrast. Show a table of underlying values or accessible text summary when appropriate.

Reusable blocks: app sidebar, navigation groups, user menu, page header, KPI cards, interactive time series, record table with controls, detail drawer, table pagination, selection, tabs, button, badge, checkbox, select, input, sheet, tooltip and separator.

Web: see templates/web/dashboard-01. Notion: see templates/notion/dashboard-01.md. Slides: recreate shell as title + 3–4 metrics + primary chart + source note; put detailed record table on a separate slide if needed. No claim of live data or actual database functionality without integration.
