# Dashboard finish gate

Inspect the rendered dashboard — screenshots at 1440, 1024, 768 and 390px via
`scripts/shoot.mjs` — then measure. Alignment defects are found by measuring, not by looking.

## Measurable checks (run in the page, e.g. DevTools console or CDP eval)

```js
// 1. Button padding parity + icon/label centring, for every .im-btn
[...document.querySelectorAll('.im-btn')].map(b => {
  const cs = getComputedStyle(b), r = b.getBoundingClientRect();
  const svg = b.querySelector('svg');
  const iconMid = svg ? svg.getBoundingClientRect().top + svg.getBoundingClientRect().height/2 : null;
  return { label: b.textContent.trim().slice(0,18), h: r.height,
    padL: cs.paddingLeft, padR: cs.paddingRight,
    iconCentreOffset: iconMid ? Math.abs(iconMid - (r.top + r.height/2)) : null };
});
// PASS: padL === padR (±1px), iconCentreOffset ≤ 1px, equal h within each row (40 / 36).

// 2. Grid gutter uniformity: same gap between neighbouring cards, both axes
// 3. No fx-/cx- classes anywhere in the built output (im- only)
document.querySelectorAll('[class*="fx-"], [class*="cx-"]').length; // PASS: 0
```

## PASS conditions

- **Purpose in 3 seconds:** every dashboard view has a top header (title + context on the left,
  scope/action controls on the right), and the primary action and main surface are identifiable
  without scrolling past decoration. All cards use the active theme's surface (no inverted black
  card on a light theme).
- **Full-width charts:** line, area, and bar charts span 100% of their card's inner width with
  evenly distributed x-axis ticks and no dead horizontal margins.
- **Alignment:** every button passes padding-parity and centring above (±1px); buttons in a row
  share one height; card padding is the token value on all sides; the bento gutter is one value
  horizontally and vertically; KPI cards in a row are equal height.
- **Accent discipline:** one hue family; strong/tint/pale used by role, not by whim. No second
  saturated hue, no gradients outside chart fills, no hatch or pattern fills, no decorative dots.
- **Numbers agree:** header figures match chart highlights and table totals; deltas recompute;
  bar heights equal value ÷ stated axis maximum; shares sum to 100%.
- **No slop ingredients:** no effect/glow fills in controls, no animated counters or loops, no
  photography or stock people, no scroll motion. Loading/empty/error/filtered states exist for
  every data surface.
- **States and access:** hover, focus-visible (2px accent ring everywhere interactive), disabled,
  selected (not colour alone), keyboard order, contrast ≥4.5:1 for text and badges, 40px control
  targets (36px small), reduced-motion respected.
- **Responsive:** at 1024/768/390 nothing clips or overlaps; the sidebar collapse keeps the
  current item marked; tables scroll inside their card; no page-level horizontal scroll; text
  never shrinks below 12.5px to fit.
- **Naming:** output classes use the `im-` prefix; no `fx-` or `cx-` leftovers from source material.

## Report

End with `GATE: PASS`, `GATE: OPEN` (name the deferred item) or `GATE: ERROR` (name the
inspection that could not run), followed by: files changed; viewports and states checked; the
alignment measurements (buttons checked, max padding-parity error, max centre offset, row height
spread); placeholder data used, if any; deferred issues.
