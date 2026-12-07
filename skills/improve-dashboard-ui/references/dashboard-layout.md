# Dashboard layout

Compose the view as a work surface on one bento grid — not as a stack of equal boxes, and not as a
marketing page with a sidebar bolted on.

## The grid

- 12 columns, one gutter (16px, 20px at ≥1280px) on both axes, `gap` only. No card margins, no
  per-card widths outside the span system.
- Spans: KPI cards span 3 (four across); supporting charts/lists span 4–5; the main surface spans
  7–8; a full-width table spans 12. Rows stretch items to equal height — heights align because the
  grid says so, not because each card was sized by hand.
- One dominant surface per view. If every card is the same span and the same visual weight, nothing
  is the main thing; widen the primary surface and let secondaries shrink.
- Keep all cards on the same surface family (light cards on light themes, dark cards on dark themes);
  do not invert a single KPI card into a solid black block on a light theme.

## View anatomy

```text
header (title + context | search · secondary · primary)
KPI row (≤4 im-stat cards)
main row (primary chart span 8 | focal/action card span 4)
second row (comparison span 7 | next-actions list span 5)
table card (span 12) when the view is lookup/action heavy
```

- **Top header is required on every dashboard view:** title + short context/date on the left;
  scope controls (date/range select, search/filter), secondary action, and primary action on the
  right, all 40px tall on one row. The search field is a filter for this view, sized to its
  placeholder, not a stretched bar.
- Remove repeated headings and duplicate totals: if the KPI row already says "18 pending", the
  table caption does not repeat it. The count line under a table title ("6 of 6 shown") is the
  one allowed echo, because it changes with filters.
- Whitespace separates groups; a new card is for a new independent thing, not for emphasis.

## Responsive collapse

- **≤1100px:** spans 3–8 all collapse to span 6 (two across). KPIs go two-up; a span-8 chart sits
  beside its span-4 partner at equal half width. Text sizes do not shrink.
- **≤767px:** sidebar becomes a top block (brand, wrapping nav items, no footer line); every card
  spans 12 and stacks in task order: KPIs, main surface, focal card, supporting, table. Tables
  scroll horizontally inside their card (`.im-table-scroll`) with the header row visible; primary
  actions (View etc.) stay reachable without sideways hunting where practical.
- Header actions wrap under the title; the primary action keeps its 40px height — never squeeze
  controls to fit a row, wrap the row.
- Never clip controls, hide required data, shrink text below 12.5px, or allow accidental page-level
  horizontal scrolling. Check at 390px specifically for the header row and the widest table.

## Density

Density serves scanning: KPI cards are airy (24px padding at wide), tables are compact (12px row
padding), lists sit between (10px rows with a 13px secondary line). Do not fit more above the fold
by shrinking all three; let the page scroll in task order. A dashboard is not a poster — the first
screen must show title, KPIs and the top of the main surface, and that is enough.
