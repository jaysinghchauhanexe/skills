# Gradients

## Anti-slop gradient test

Use a gradient only when it creates a meaningful spatial transition, expresses an established brand material, separates a section, or protects a focal object. One restrained field is usually more credible than a gradient on every card, button and heading. Avoid the familiar purple-blue “AI glow”, rainbow washes, mesh blobs and animated aurora defaults unless the product's identity and content justify them.

Before keeping a gradient, compare a flat-color version at the same viewport. If the flat version is clearer, more readable and equally distinctive, keep the flat version. Never put important text directly over a changing or high-chroma field without a stable reading surface.

Use this reference when adding or reviewing gradients in buttons, hero sections, cards or page backgrounds. Gradients should support hierarchy, depth or brand expression. They should not compensate for weak layout or unclear content.

## Use OKLCH for new gradients

When creating new colors, use OKLCH stops by default. Preserve the project's existing color format if it already has a defined palette.

```css
.hero {
  background:
    linear-gradient(135deg,
      oklch(62% 0.2 265) 0%,
      oklch(48% 0.18 305) 100%);
}
```

Keep the number of stops small. Two stops are usually enough; add a third only when it creates a deliberate transition or protects text contrast.

## Hero and section backgrounds

For a hero, place the visual energy behind the section rather than behind every element. Keep content on a stable reading surface or add a scrim when the background competes with text.

```css
.hero {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--color-surface);
}

.hero::before {
  position: absolute;
  inset: 0;
  z-index: -1;
  content: "";
  background: radial-gradient(
    circle at 75% 20%,
    oklch(78% 0.14 260 / 0.38),
    transparent 52%
  );
}
```

Use section backgrounds to mark a meaningful change in content or hierarchy. Do not alternate background colors on every section without a structural reason.

## Text and contrast

Check text against the gradient at every point where it can appear, including responsive crops and dark mode. If contrast varies, put text on a solid or translucent surface instead of hoping a shadow will solve it.

```css
.hero__content {
  max-width: 42rem;
  padding: 32px;
  color: var(--color-text-on-brand);
  background: oklch(20% 0.04 260 / 0.22);
  border: 1px solid oklch(100% 0 0 / 0.16);
  border-radius: 16px;
  backdrop-filter: blur(12px);
}
```

When a translucent surface is part of the design language, a restrained blur can support the gradient without replacing contrast. Use `backdrop-filter` only on the selected glass surface, keep a solid or near-opaque fallback, and test the text against the actual background behind the surface. Do not use blur to rescue an unreadable gradient.

Do not use gradients as the only signal for status, selection or errors. Pair them with text, icons or other state cues.

## Direction and motion

Use logical or semantic direction. A decorative gradient may remain visually fixed in RTL, while a directional transition should follow the layout. Respect `prefers-reduced-motion` when animating gradient positions.

```css
@media (prefers-reduced-motion: no-preference) {
  .hero::before {
    animation: gradient-drift 12s ease-in-out infinite alternate;
  }
}
```

Avoid animated gradients in dense interfaces or behind important text. They increase visual noise and can reduce readability.

## Good and bad examples

Good. A restrained gradient creates depth while the content remains readable.

```css
.feature-section {
  background:
    linear-gradient(180deg, oklch(98% 0.02 260), oklch(100% 0 0));
}
```

Bad. Many saturated stops create noise and make contrast unpredictable.

```css
.hero {
  background: linear-gradient(90deg, red, lime, blue, yellow, magenta);
}
```

