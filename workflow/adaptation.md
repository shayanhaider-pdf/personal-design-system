# Cross-identity adaptation checklist

Read the selected identity's complete DESIGN.md (or personal handbook and tokens) and project constraints first. Build a project-local mapping; do not modify originals. Use original source assets only within reuse rights. Each item must be mapped, deliberately preserved, or marked not applicable with reason.

| Dimension | What to adapt and verify |
|---|---|
| Theme and atmosphere | visual character, tone, density, light/dark preference, contrast, restraint; avoid generic visual defaults |
| Palette and roles | canvas, surfaces, foregrounds, accents, semantic states, links, disabled, chart encodings; preserve meaning, measure contrast, avoid color-only distinctions |
| Typography | family/fallback licensing, weight, tracking, line height, size scale, hierarchy, numeric/mono, language and reading context |
| Component styling | shape, radius, border width/color, dividers, padding, size, control states, selection/focus/hover/error/disabled, icons and stroke weights |
| Layout | grid, margins, spacing rhythm, alignment, responsive sizing, whitespace, content density and overflow; medium-specific fitting |
| Depth and elevation | shadows, blur, opacity, layering, gradients, surface contrast, z-order |
| Do/don't rules | preserve the selected identity's distinctive patterns and anti-patterns; explain conflicts rather than blindly copying |
| Responsive behavior | breakpoints, reflow, touch and keyboard targets, screen reader semantics, mobile navigation, large-screen reading and print/projection constraints |
| Motion and interaction | timing, easing, transitions, behavior, input modalities, meaningful state changes, reduced motion; convert appropriately to static/native medium |
| Imagery and data | crops, composition, illustration treatment, image rights, chart semantics, labels, units, uncertainty and non-color encodings |
| Agent guidance and implementation | translate upstream prompt guidance into local constraints; native components, dependencies, editability, export, performance and accessibility |
| Outcome and consistency | every element supports the task/message, matches identity and neighboring elements, and renders as intended |

Respect the complete upstream specification; these dimensions are a verification framework, not a substitute for reading it. For PowerPoint use native editable components where requested; approximate unavailable effects and disclose. For Notion use supported native blocks. When the source spec omits a detail, derive a coherent choice from its other rules and label it as a project assumption. Keep identity-specific derivatives and their provenance separate from the source library.
