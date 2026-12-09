---
name: improve-dashboard-ui
description: >-
  Design or improve dashboards with a modern minimal system: a tinted page ground, large-radius
  pale cards on one bento grid, one restrained accent family, pill status badges, evenly spaced
  controls and charts that answer one named question each — while preserving the product's
  information architecture, data and reachable actions.
---

# Improve Dashboard UI

Use this skill only for dashboards and other authenticated product surfaces: analytics, admin,
operations, finance, CRM, project management, monitoring, reporting, settings. Not for marketing
pages — no hero, no sections-per-screen rhythm, no photography, no effect fills. A dashboard is a
work surface a person scans and acts on many times a day; it should look quiet, ordered and exact.

Inspect the real route, data model, states, components and tokens before editing. Preserve the
product's information architecture and facts. If the existing product system is coherent, keep its
brand accent and fonts and apply the spacing, shape and hierarchy rules below to it. If there is no
coherent system, build the default system in `assets/dashboard.css`.

## Ask build-defining questions first

Before building or editing, ask the user concise, interactive multiple-choice questions (using your interactive question tool) for any build-defining preferences not already locked by the codebase—such as brand/accent color, typography/font pairing, and theme/density. For each question, provide a clear `(Recommended)` option first and a custom-answer option so the user can type their own choice. Keep questions tightly focused on what directly shapes the build.

## The look: modern minimal bento

The target is the soft, calm dashboard family: a slightly tinted grey-green page ground, white or
near-white cards with large radii floating on it, one accent hue used at three strengths, small
tinted icon chips, pill badges, and a bento grid of unequal cards aligned to one gutter. Data leads;
chrome disappears. Concretely (full tokens in `assets/dashboard.css`):

- **Ground and surfaces.** Page ground is a tinted light grey carrying the accent's hue
  (`--im-bg`), never pure white on light themes. Cards are white (`--im-surface`), radius 24px,
  hairline border at 8% ink, no shadow or a shadow so soft it only lifts the card off the ground.
  A dark card (near-black surface, light text) is allowed **once per view**, for the single metric
  that needs action — everything else stays pale.
- **One accent family.** Pick one hue. Strong (primary action, main data series), tint at ~13%
  (icon chips, pale fills), pale at ~34% (comparison bars). Semantic ok/warn/bad/info are steps
  beside it, always paired with words. A second saturated hue on the same view is a defect.
- **Bento grid.** One 12-column grid, one gutter (16–20px) on both axes, `gap` only — never margins
  between cards. Cards span whole columns (3/4/5/6/7/8 of 12); rows stretch to equal height. The
  most important surface gets the wide span; supporting surfaces sit beside or below it.
- **Type.** One sans. Page title 24px semibold; card titles 15px semibold; KPI labels 13px muted;
  KPI values 28px semibold tabular; body and tables 14px; secondary lines 13px muted. Size and
  spacing make the hierarchy; bold is not a hierarchy tool.
- **Charts.** Pastel discipline: the main series in the strong accent, comparisons in the pale
  step or neutral grey, area fills fading accent → transparent (the only gradient allowed, and
  only inside a chart). Bars start at zero with rounded tops; lines are 2.5px with round joins.
  No gridlines except the baseline. Every chart names its metric, unit and period in the card head.

## Non-negotiables

- **Even spacing is measurable, not eyeballed.** Controls are centred by flex, never by margins or
  per-button padding: `.im-btn` is `display:inline-flex; align-items:center; justify-content:center;
  gap:8px; height:40px; padding:0 18px; line-height:1`, icons are 16px `flex:none` blocks, rows use
  the parent's `gap`. Left padding equals right padding; all buttons in a row share one size class
  and therefore one height. Card padding is one token on all four sides. The gate measures these.
- **Numbers must agree.** A delta is computed from the values beside it, chart heights from the
  axis maximum stated in the subtitle, parts sum to the total they claim. Placeholder data is
  allowed only when internally consistent, and is listed in the final report.
- **One primary action per view.** Secondary actions sit beside it in the same row or behind an
  overflow menu. Tables keep one small row action, consistently.
- **Cards are earned.** A card holds one independent thing: a KPI, a chart, a table, a short list
  with an end. Related rows share one surface with hairline dividers; do not card-wrap every row,
  and never nest a card inside a card.
- **Status in words.** Badges are pill, tint fill + strong text (`Active`, `Closing soon`), never
  colour alone and never a decorative dot. Angular/pastel decoration, hatch patterns and fake
  sparklines are out.
- **No slop ingredients.** No WebGL or canvas effects in buttons, cards or digits; no glowing
  fields; no animated counters, pulsing charts or auto-playing loops; no photography, illustrations
  or people stock in a work surface; no hero, slogan or proof row. Motion is a 120–180ms state
  transition (a filter applying, a tab switching) and nothing else. See
  [dashboard-motion.md](references/dashboard-motion.md).
- **States are part of the design.** Default, hover, focus-visible, disabled, loading, empty,
  filtered and error states for every control and data surface, checked at 1440/1024/768/390px.

## Anatomy of a view

1. **Header row** — page title + one line of context left; search, secondary action, primary
   action right, all 40px tall on one row.
2. **KPI row** — up to four `im-stat` cards for the figures needed for today's decision. More than
   four is a table.
3. **Main surface** — the chart, table or workflow that answers the view's primary question, given
   the widest span. One dark focal card is allowed here, for the metric that needs action.
4. **Supporting surfaces** — secondary chart, upcoming-items list, recent activity: narrower spans,
   same grid, same padding token.

Read [dashboard-layout.md](references/dashboard-layout.md) for composition and responsive collapse,
[dashboard-system.md](references/dashboard-system.md) for tokens and control specs,
[dashboard-data.md](references/dashboard-data.md) before touching charts, tables, KPIs or lists,
and [icons.md](references/icons.md) for icon use.

## Workflow

1. Inspect the real dashboard: route, data fields, states, existing tokens and components.
2. Write down the primary task, primary action, the 1–4 decision metrics, and what is clutter
   (duplicate totals, repeated headings, controls that change nothing).
3. Decide the accent hue and confirm the token set. Prefer the product's existing font and accent
   when coherent; otherwise take the defaults in `assets/dashboard.css`.
4. Rebuild hierarchy and grouping on the bento grid before touching colour details. Keep the
   information architecture; remove decoration, duplicates and dead controls.
5. Build from the kit below. Start from `assets/dashboard-starter.html` for a new surface; for an
   existing app, port the tokens and anatomy into its component system rather than pasting files.
6. Verify visually at 1440, 1024, 768 and 390px with screenshots (`scripts/shoot.mjs`), then run
   the measurable checks in [dashboard-gate.md](references/dashboard-gate.md) — button padding
   parity, row height equality, gutter uniformity — and fix what they flag. Eyeballing is how
   uneven button spacing ships.

## The kit (dashboard-only)

Everything in this skill exists to build dashboards. Marketing-page material was removed on purpose;
do not reintroduce effects, scenes, photos or scroll choreography here.

- `assets/dashboard.css` — tokens (`--im-*`), shell (sidebar + main), bento grid, card, badge,
  table and header styles. The one stylesheet every component reads.
- `assets/dashboard-starter.html` — a complete example dashboard using only the pieces below.
- `assets/components/im-button/` — primary/secondary/small/icon buttons with the even-spacing
  contract. **All classes are `im-`** (improve); there is no `fx-` prefix anywhere in this skill,
  and output built with it must not invent one.
- `assets/components/im-stat/` — KPI card (label, value, context, tinted icon chip).
- `assets/components/im-chart/` — one-metric area chart with keyboard/pointer reading.
- `assets/components/im-bars/` — zero-baseline bars, latest period in the strong accent.
- `assets/components/im-tabs/` — segmented filter tabs (ARIA tabs pattern included).
- `assets/components/im-search/` — plain search field with combobox filtering.
- `assets/components/im-progress/` — bounded-share bar with the exact value in words.
- `assets/components/im-avatar/` — initials avatars and stacks.
- `assets/icons/icon.css` + `index.json`, fetched by `scripts/icons.mjs` — real brand and UI
  icons as local SVGs; never draw look-alikes.
- `scripts/shoot.mjs` — full-page screenshots at given widths for the verification loop.

For an existing codebase, treat the kit as the visual spec: port tokens, class-level spacing rules
and component anatomy into its framework (React/Vue/etc.) with the same values.

## Finish gate

Run [dashboard-gate.md](references/dashboard-gate.md) and report one of `GATE: PASS`, `GATE: OPEN`
(named, deferred) or `GATE: ERROR` (a required inspection could not run), with files changed,
viewports and states checked, alignment measurements, and any placeholder data used.
