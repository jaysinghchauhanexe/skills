# Dashboard motion

Motion in a dashboard explains a state change. Nothing moves on a timer, on loop, or on scroll.

Allowed — each defined as `trigger → property → duration → easing → visible result`, 120–180ms,
one ease-out (`cubic-bezier(.2,.8,.2,1)`), transform/opacity only:

- filter or tab change → chart/table content swaps → the new result is simply there, briefly faded
  (opacity only, no travel);
- panel open (filters, overflow menu) → height/opacity → new controls available;
- row selection → surface tint change → selected row visible without colour alone (also weight or
  a leading marker in words/icon);
- submit → button loading state → confirmation or error inline.

Forbidden in a work surface:

- scroll-linked reveals, parallax, pinned sections or any scroll hijacking;
- count-up numbers, draw-in chart lines, pulsing or self-playing charts;
- fade-in-on-load for every card; staggered entrance choreography;
- hover "effects" in fills or borders (no grain, glow or light travel in controls);
- anything that moves a table, chart or KPI while the person is reading it.

Reduced motion: remove travel and fades entirely; state changes appear instantly with the same
information. A chart's data points are readable at rest in every state — motion never carries
meaning the resting frame does not.
