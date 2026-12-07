# Surfaces

Use this reference when designing cards, panels, images, borders, radii, shadows and hero or section backgrounds. Surfaces should clarify hierarchy and grouping, not turn every element into a floating card.

## Anti-slop surface test

Do not wrap every element in a rounded card. A card is justified when its content forms an independent unit, has a distinct task, or needs separation from adjacent content. Use a list, table, shared section background or divider when those structures communicate the relationship better. Avoid the repeated recipe of white card + large radius + border + shadow + floating icon; it makes unrelated content look interchangeable.

Choose at most the surface cues needed for the job: contrast, boundary, elevation, radius or spacing. If all are strong, the surface becomes a component showcase instead of a hierarchy. Remove shadows and borders during review; the content order should still be understandable.

Cards may use a meaningful icon when it improves scanning—for example, a lock for security, a check for completion or an arrow for navigation. If the project has no icon library, draw that symbol as a small inline SVG using the conventions in [icons.md](icons.md). Do not add colored dots, circles or invented marks to card headers just to create visual interest.

## Liquid Glass and glassmorphism

Use Liquid Glass or glassmorphism only when the product already calls for translucent layers, atmospheric depth or a premium spatial interface. Do not add blur merely because it is fashionable, and do not apply it to every card, button or section. Use it selectively for a floating navigation bar, hero overlay, modal, media panel or one intentional focal surface where the background content helps establish depth.

The effect needs three layers: a readable translucent fill, a restrained border or highlight that defines the edge, and a background with enough tonal variation for the material to be visible. Keep text and controls on the glass surface, not over an uncontrolled image. Test the surface against light and dark content, hover and focus states, narrow screens and reduced-transparency preferences.

```css
.glass-panel {
  background: color-mix(in srgb, var(--color-surface) 72%, transparent);
  border: 1px solid color-mix(in srgb, var(--color-border) 72%, transparent);
  box-shadow: 0 12px 32px oklch(0 0 0 / 0.12);
  -webkit-backdrop-filter: blur(18px) saturate(120%);
  backdrop-filter: blur(18px) saturate(120%);
}

@media (prefers-reduced-transparency: reduce) {
  .glass-panel {
    background: var(--color-surface-raised);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }
}
```

Always provide an opaque or near-opaque fallback for browsers without `backdrop-filter`, high-contrast modes and users who reduce transparency. Keep blur radii moderate, avoid stacking multiple blurred layers, and verify that performance remains acceptable on mobile. Glass is successful only when it improves grouping and depth while preserving contrast, focus visibility and content legibility.

## Cards and surface hierarchy

Use a surface when content needs separation from its parent or when an interaction benefits from a clear boundary. Prefer spacing and grouping before adding a background, border or shadow.

Choose the card surface in relation to the surface behind it. A card must be visibly lighter or darker than its parent; do not make the card and parent the same color unless a border is providing the separation. For example, use a light-gray card such as `#ededed` on a white `#fff` background, or a lighter card such as `#1a1a1a` on a dark `#0a0a0a` background. In a tokenized system, choose the nearest raised or recessed surface token with enough perceptual lightness difference for the card to read without decoration.

Use this decision order:

1. If the card and parent backgrounds already have clear contrast, omit the card border. Let the surface contrast, spacing and radius establish the boundary.
2. If the card and parent use the same or nearly indistinguishable background, add a subtle border to create the missing boundary.
3. If the user explicitly asks for bordered cards, keep the requested border even when surface contrast is sufficient.
4. If the card is nested inside another card, reduce its contrast, radius or shadow so the nesting remains legible without making every layer equally prominent.

Do not add a border by default to every card. Borders are a fallback for low-contrast surfaces, not a required decoration. Keep a transparent border in the base layout only when a component needs a stable box size for hover, focus, forced-colors or another state change.

```css
.card {
  background: var(--color-surface-raised);
  border-radius: 16px;
  padding: 24px;
}

/* Use only when the parent and card surfaces are the same or too close. */
.card--outlined {
  border: 1px solid var(--color-border);
}
```

Do not nest several equally strong cards without a hierarchy. Reduce contrast, shadow or radius for nested surfaces so the parent remains visually dominant.

## Concentric border radius

When a surface contains a nested surface, account for the inner padding and border:

```text
outer radius = inner radius + padding + border width
```

```css
.card {
  padding: 8px;
  border-radius: 20px;
}

.card__inner {
  border-radius: 12px;
}
```

Using the same radius on both layers often creates uneven corners.

## Borders

Use a two-level border system: `border-subtle` for default grouping and `border-strong` only for focus-visible, selected, active or explicitly emphasized states. On dark pages, default borders should read as structure, not as bright outlines. Start with a low-opacity neutral or `color-mix()` token and compare the result in grayscale.

Do not use a high-contrast border on every bento tile, card and section. If neighboring surfaces already differ, remove the border. If a border is needed, keep its color and weight consistent across the section and transition its color or opacity instead of switching it instantly.

Use borders for boundaries, grouping and control states when surface contrast is insufficient or a border is explicitly requested. Keep the weight stable so hover or focus does not move surrounding content.

```css
.card--outlined {
  border: 1px solid var(--color-border);
}

.card--outlined:hover {
  border-color: var(--color-border-strong);
}
```

Keep `--color-border-strong` reserved for interaction or emphasis. Do not make every card use the hover/active value at rest.

For shadows that act as a border, keep a transparent border in the base layout only when that stable box size is needed for forced-colors mode or a hover/focus state; do not use it as a permanent visual border on every card.

## Shadows and depth

Use the smallest shadow that communicates elevation. A subtle ring plus ambient lift is usually more durable than a large dark blur.

```css
:root {
  --shadow-surface:
    0 0 0 1px oklch(0 0 0 / 0.06),
    0 1px 2px -1px oklch(0 0 0 / 0.06),
    0 2px 4px oklch(0 0 0 / 0.04);
}

.card {
  box-shadow: var(--shadow-surface);
}
```

In dark mode, large black shadows often disappear. Prefer a subtle light ring or a small surface contrast instead.

```css
[data-theme="dark"] {
  --shadow-surface: 0 0 0 1px oklch(100% 0 0 / 0.1);
}
```

Do not use shadows as the only focus indicator. Use a visible focus ring as described in [buttons.md](buttons.md).

## Optical alignment

Judge icons, illustrations and text by perceived weight, not only their bounding boxes. Arrows, stars, triangles and asymmetric icons may need a corrected `viewBox` or a small wrapper offset.

```css
.play-button svg {
  transform: translateX(2px);
}
```

Keep these adjustments local to the asset or component. Do not add global offsets that affect unrelated icons.

## Images and media

## Device and product mockups

Use a real product screenshot, a believable in-product state or a purpose-built fake UI artifact. Do not build the focal device as a black rounded rectangle with a random screen, bezel, glow and tilt.

- Do keep the device frame, screen crop, status chrome, radius, perspective and shadow consistent with one physical object.
- Do keep the UI inside the device readable at the rendered size; simplify the screen rather than shrinking it into noise.
- Do use perspective only when it supports the composition and does not distort the product state.
- Do use one material logic: a photographic device frame with a flat UI needs an intentional contrast; do not mix bevels, neon glows and unrelated glass effects.
- Do keep the device's supporting light source connected to the page's named gradient or surface material.
- Do provide a flat, undistorted mobile fallback when perspective or bleed makes the screen unreadable.
- Do not use the device frame as evidence of a feature the screen does not demonstrate.

Use an inner outline for images when the image edge needs separation. An outline does not change layout size like a border can.

```css
.content-image {
  outline: 1px solid var(--color-image-outline);
  outline-offset: -1px;
  border-radius: 12px;
}
```

Match the image radius to its containing surface and use `object-fit` intentionally. Do not crop important content without checking the focal point at every breakpoint.

## Hero and section surfaces

Use a hero background to establish the opening context, not to overpower the headline. Keep the content container aligned with the rest of the page.

When the hero contains a focal image, device mockup, artwork, chart or interface preview, size the media as a focal surface rather than a decorative accent. Preserve enough rendered scale for the important content to be legible, crop excess frame space, and allow intentional edge bleed when it improves presence. Do not let a narrow asset force the entire hero into a small composition; control the asset inside the shared hero grid.

Integrate the focal visual with the page composition. Let it overlap a section edge, share a background field, extend beyond a container edge or align with the copy's baseline when that creates a clear relationship. Do not put the visual in a generic rounded panel simply because the asset needs a background. The panel must either show a real subject surface or be removed.

```css
.hero {
  min-height: 560px;
  display: grid;
  align-items: center;
  background: var(--color-surface-brand);
}

.section--muted {
  background: var(--color-surface-muted);
}
```

Give major sections a deliberate surface relationship so the page does not read as one undifferentiated slab. Reuse a small semantic ladder—page, muted, raised and brand surfaces—and change the background when the content grouping or user task changes. On a dark interface, even a modest lightness step is useful. Keep the shift subtle enough that text remains primary; use borders or dividers only when the surface difference is not sufficient.

Use a distinct section background only when it communicates a meaningful grouping or change in task. Read [gradient.md](gradient.md) for gradient backgrounds and text-legibility rules.

