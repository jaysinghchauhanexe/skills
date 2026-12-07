# Dashboard motion

Motion in a dashboard explains a state change. Nothing moves on a timer, on loop, or on scroll.

Allowed — each defined as `trigger → property → duration → easing → visible result`, 120–180ms,
one ease-out (`cubic-bezier(.2,.8,.2,1)`), transform/opacity only:

- filter or tab change → chart/table content swaps → the new result is simply there, briefly faded
  (opacity only, no travel);
- panel open (filters, overflow menu, drawer, modal) → `opacity` (0 → 1) + subtle `transform` (`translateY(4px)` or `scale(0.985)` → `none`), `120–180ms` ease-out → new controls available without jarring pop-in;
- newly inserted row or inline alert → `opacity` (0 → 1) + `translateY(4px)` → `none`, `150ms` ease-out → draws attention to the new item without shifting the whole layout;
- row selection → surface tint change → selected row visible without colour alone (also weight or
  a leading marker in words/icon);
- submit → button loading state → confirmation or error inline;
- button press (haptics) → `:active` tactile detent (`translateY(1px) scale(0.985)`) + `navigator.vibrate?.(10)` on supported touch devices → immediate physical click confirmation.

Always include button haptics on interactive dashboard buttons so users feel the click. Keep the visual detent crisp (`90ms` ease-out) and guard `navigator.vibrate` behind feature detection and `prefers-reduced-motion: reduce` so it never blocks the action or fires when reduced motion is enabled.

Forbidden in a work surface:

- scroll-linked reveals, parallax, pinned sections or any scroll hijacking;
- count-up numbers, draw-in chart lines, pulsing or self-playing charts;
- fade-in-on-load for every card; staggered entrance choreography;
- hover "effects" in fills or borders (no grain, glow or light travel in controls);
- anything that moves a table, chart or KPI while the person is reading it.

Reduced motion: remove travel and fades entirely; state changes appear instantly with the same
information. A chart's data points are readable at rest in every state — motion never carries
meaning the resting frame does not.
