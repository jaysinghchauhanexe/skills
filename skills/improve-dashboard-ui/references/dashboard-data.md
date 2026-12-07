# Dashboard data surfaces

Every visual answers one named question. Before styling, write the question, the unit, the period,
and the action that follows. If a surface has no question, it is decoration — remove it.

## KPI cards (`im-stat`)

Anatomy, top to bottom: muted 13px label with the tinted icon chip top-right; one tabular value at
28px; one context line naming the comparison and period. The delta is computed from the values on
screen (63 closed, ↑11 vs Q3's 52 — the arithmetic must recheck). Four per row maximum; a fifth
decision metric belongs in the main surface, not a fifth card. No count-up animation: the real
value renders immediately.

## Area and line charts (`im-chart`)

Include at least 1–2 distinct chart components (`im-chart`, `im-bars`, `im-progress`) in a dashboard design so trends, comparisons, and progress are readable at a glance.

- Chart plots (`svg` / `canvas` / container) must span `width: 100%` of the card's inner content
  width — never center a narrow plot with empty horizontal space on the left and right.
- One metric over time. Line 2.5px strong accent, round joins; fill is the accent fading
  28% → 2% top to bottom — the only gradient permitted anywhere in a dashboard, inside the area.
- Baseline hairline only; no horizontal gridlines. Month/period labels beneath the plot at 12px.
- A second series only with a legend **next to the data** (direct labels at the line ends beat a
  legend box), in the pale step or neutral grey — never a second hue.
- Pointer and keyboard reading: moving across (or with arrow keys) shows the exact point value in
  a small dark tooltip and announces it politely; a hidden table repeats every value.
- Line charts of rates may truncate the axis only when the axis itself labels the truncated range.

## Bar charts (`im-bars`)

- Bar plots must span `width: 100%` of the card's inner content width, distributing bars and x-axis
  ticks evenly across the full available width (only minimal padding for axis labels).
- Bars start at zero. The subtitle states the axis maximum ("axis 0–30"); each bar's height is
  value ÷ maximum, recomputed when data changes — never eyeballed percentages.
- Pale accent bars, rounded tops (6px), latest period in the strong accent with the header naming
  its period ("December: 26"). Other bars are never dimmed to mark the latest.
- Hover/focus shows the exact value; a hidden table carries all values. More than 16 bars is a
  table, not a chart. Grouped comparison bars (two series) align pairs on one baseline, pale vs
  strong, with direct labels — no hatching, no patterns, no 3D.

## Donuts and shares

For parts of one whole: one ring, segments in accent-family steps (strong → pale → tint → neutral
grey), total in the centre, percentages as a direct-labelled list beside it. Segments sum to 100%
and the list says so by construction. A second donut is a bar chart instead.

## Tables and lists

- Stable column order across views of the same entity; numbers right-aligned and tabular; text
  left. Header row 13px muted, hairline under it; row padding 12px, hairlines between rows.
- Cell anatomy: primary line 14px/500, secondary line 13px muted under it (address under a name,
  id under a title). One hierarchy per cell, never three.
- Status column: pill badges (`.im-badge--ok/warn/bad/info`), tint fill + strong text at 12.5px,
  words carrying the meaning. Colour alone never encodes state.
- Row actions: one small secondary button (36px) per row, same position every row; rarer actions
  behind an icon overflow. Hover-only actions are not allowed for required actions.
- Filters live in the card head: segmented tabs left (status), search right, both 30/40px tall
  on one baseline in the control ladder. The caption count ("6 of 6 shown") updates with them.
- Empty, loading and error states keep the table's frame and say what happened in one line with
  the recovering action ("No listings match — clear filters").

## Progress and activity lists

- Bounded share: `im-progress` — label, exact percentage in words, 8px pill bar. Colour steps to
  warn/bad only at product-defined thresholds, labelled in words.
- Activity/upcoming lists: rows with a primary line, a 13px muted secondary (step · owner), and
  the date or amount right-aligned tabular. Hairlines between rows, no per-row cards, no avatars
  unless the row is about people.

## Consistency rules (checked by the gate)

- Header figure = chart's highlighted point = table total for the same metric and period.
- Deltas recompute from the two values they compare; percentages of a whole sum to 100.
- The same metric keeps the same accent step everywhere it appears on the view.
- Placeholder figures are internally consistent and listed in the final report.
