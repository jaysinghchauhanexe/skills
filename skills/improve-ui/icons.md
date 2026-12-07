# Icons

Use this reference when designing, importing or reviewing interface icons.

## Anti-slop icon test

Use an icon when it improves recognition, scanning or spatial orientation. Do not add icons to every heading, card, badge and button as visual filler. Familiarity is contextual: a magnifier can mean search, but an abstract sparkle, brain, magic wand or gradient blob should not imply “AI” without a product-specific explanation. Prefer the same symbol for the same action and a label when recognition is uncertain.

Do not create a bespoke glyph when the product already has a family. Avoid mixing outline, filled, duotone and 3D styles in one surface. Inspect negative space and optical weight at the actual render size; the icon should support adjacent content rather than become the loudest object.

## When no icon library exists

Create simple inline SVG icons when an action or state benefits from a familiar symbol. Arrows, chevrons, checkmarks, plus signs, close icons, external-link symbols, search, menu and play controls are appropriate custom SVG candidates. Use a consistent `24 × 24` viewBox, `currentColor`, a restrained stroke width and `aria-hidden="true"` when adjacent text already names the action. Keep custom icons functional and minimal; do not create dots, circles or abstract marks to fill empty space.

```html
<a class="button button--secondary" href="/features">
  Explore features
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <path d="M5 12h13m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</a>
```

Do not use a text character such as `→`, `✓` or `×` when a custom SVG can express the same meaning consistently across browsers and states.

## Match icon stroke to text weight

Keep icon stroke weight visually aligned with the nearby text weight. An icon that is much heavier or lighter than its label makes the interface feel inconsistent.

## One SVG, recolored per state

Draw every icon with `currentColor` and let CSS state drive the color. Strip hardcoded fills such as `fill="#666"` when importing icons and replace them with `currentColor`.

## Outline default, fill active

Where an icon set offers outline and filled variants, use them as a state pair. Never interchange them arbitrarily.

| Variant | Use for |
| --- | --- |
| Outline | Default state in toolbars, list rows and inline text |
| Fill | Selected or active state, such as the active tab, a toggled bookmark or a liked heart |

## Design at render size

Test every icon at the smallest size at which it renders, often `16px`. It must remain recognizable at that size.

Prefer a simplified glyph for small contexts over scaling down detailed artwork. When the icon set ships per-size grids such as `16`, `20` and `24`, use the grid that matches the render size. A `24px` drawing scaled to `16px` can land off the pixel grid and render softly.

Always use SVG, never raster images.

## Icons in RTL

Under `dir="rtl"`, flip icons whose meaning is tied to reading direction and leave the rest unchanged.

| Flip | Do not flip |
| --- | --- |
| Back and forward arrows, navigation chevrons | Logos and brand marks |
| Text-block glyphs for alignment, lists and indent | Checkmarks |
| Speaker and volume waves | Physical objects such as clocks, cups and pencils |
| Directional glyphs such as "send" | Media playback, which stays LTR by convention |

## Good and bad code examples

### Color with `currentColor`

Good. The SVG inherits the button's CSS color in every state.

```html
<button class="icon-button" aria-label="Search">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="m21 21-4.35-4.35m2.1-5.4a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"
      fill="none"
      stroke="currentColor"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
    />
  </svg>
</button>
```

```css
.icon-button {
  color: #667085;
}

.icon-button:hover,
.icon-button:focus-visible {
  color: #344054;
}
```

Bad. A hardcoded fill prevents the icon from following its state.

```html
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#666" d="m21 21-4.35-4.35..." />
</svg>
```

### Outline default and fill active

Good. Keep outline and filled artwork as an intentional state pair.

```html
<button class="bookmark" aria-pressed="false" aria-label="Bookmark">
  <svg class="bookmark__outline" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 3.75h12v17l-6-3.5-6 3.5v-17Z" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
  <svg class="bookmark__fill" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 3.75h12v17l-6-3.5-6 3.5v-17Z" fill="currentColor" />
  </svg>
</button>
```

```css
.bookmark__fill {
  display: none;
}

.bookmark[aria-pressed="true"] .bookmark__outline {
  display: none;
}

.bookmark[aria-pressed="true"] .bookmark__fill {
  display: block;
}
```

Bad. Do not use the filled icon as the default and change only its color to imply selection.

```html
<!-- Filled artwork is shown in every state. The state difference is ambiguous. -->
<button class="bookmark" aria-pressed="false" aria-label="Bookmark">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" d="M6 3.75h12v17l-6-3.5-6 3.5v-17Z" />
  </svg>
</button>
```

### Design at the render size

Good. Use a grid and viewBox designed for the actual `16px` render size.

```html
<svg class="icon icon--16" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
  <path d="M8 1.5v13M1.5 8h13" stroke="currentColor" stroke-width="1.5" />
</svg>
```

Bad. Scaling detailed `24px` artwork down to `16px` can soften edges and lose small features.

```html
<svg class="icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
  <!-- Detailed 24px geometry forced into a 16px context. -->
  <path d="M3 12..." stroke="currentColor" stroke-width="2" />
</svg>
```

### RTL directionality

Good. Flip only a glyph whose meaning depends on reading direction.

```css
[dir="rtl"] .icon--directional {
  transform: scaleX(-1);
}
```

```html
<span dir="rtl">
  <svg class="icon--directional" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
</span>
```

Bad. Flipping every icon under RTL also mirrors logos, checkmarks and physical objects.

```css
[dir="rtl"] svg {
  transform: scaleX(-1);
}
```

