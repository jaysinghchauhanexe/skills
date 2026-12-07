# Visual test cases

Use these scenarios to exercise `improve-ui` against the same fixture website repeatedly. Keep the content and viewport sizes stable between runs so changes are comparable. Inspect the rendered result, not only the agent's explanation.

## Case 1: Minimal editorial landing page

Prompt:

```text
Improve this landing page with the improve-ui skill. Keep the composition minimal and preserve the existing product story. Use normal or medium weights for most text, semibold only on H1/H2 if needed, and no bold unless the brand is intentionally bold. Remove any element that does not support understanding, trust or action.
```

Expected result:

- One clear focal point and one primary action.
- Supporting copy, labels and controls remain normal or medium.
- H1/H2 may use semibold only when the hierarchy needs it.
- No decorative object, caption, badge or secondary action is added just to fill space.

## Case 2: Dense explanatory section

Prompt:

```text
Improve the explanatory section using purposeful scroll-based choreography. Keep the document readable without motion, preserve normal flow and use only the elements needed to explain the sequence. Test reverse scroll, touch interaction and reduced motion.
```

Expected result:

- The section has an explicit reading order.
- Scroll motion reveals sequence or relationship instead of adding spectacle.
- Essential copy is visible without waiting for animation.
- The mobile layout uses normal flow when pinning would make reading harder.

## Case 3: Task-focused form or dashboard

Prompt:

```text
Improve this task-focused interface using improve-ui. Prioritize clarity and completion over visual spectacle. Do not add scroll effects, decorative surfaces or expressive typography unless they improve a specific task or state.
```

Expected result:

- The primary task and action are immediately clear.
- Motion is limited to useful state changes or small transitions.
- Typography stays normal or medium except for H1/H2 hierarchy when needed.
- No marketing-style hero, floating objects or unnecessary cards are introduced.

## Case 4: Bold-brand exception

Prompt:

```text
Improve this page while preserving its clearly bold existing brand personality. Use bold only where that personality requires it, keep supporting text restrained, and avoid adding more visual elements than the content needs.
```

Expected result:

- Bold is present only where it is part of the established brand expression.
- Supporting content remains normal or medium.
- The exception does not become a reason to make every label, CTA or card title bold.

## Compare every run

Inspect the same four viewports: `1440px`, `1024px`, `768px` and `390px`. Record:

- the number of competing focal elements;
- the weights used by body text, labels, H1, H2 and lower headings;
- whether mono appears and why;
- whether essential content is available without motion;
- whether the layout remains clear with decorative treatments removed.

The test is successful when the page becomes clearer and more intentional, not merely different.
