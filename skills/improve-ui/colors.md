# Colors

## Anti-slop color decisions

Color is a scarce attention budget. Use the strongest chroma for actions, selection and states that require a response; keep metadata and structural surfaces quiet. Do not make every section a different gradient or every category a saturated color. A palette feels intentional when roles repeat and exceptions have a reason, not when every component is colorful.

Do not invent a neon accent because it is common in generated interfaces. Derive color from the existing brand, content, data meaning and theme. If a color cannot be named as a stable semantic role, it probably does not belong in a shared component. Check the actual rendered pair, adjacent surfaces, focus state and grayscale reading order; a beautiful token can still fail in context.

Use this reference when reviewing or changing interface color. Inspect existing design tokens, theme variables, Tailwind colors and dark-mode rules first. If the site already has a coherent color system, reuse it instead of introducing a parallel palette.

## Preserve the existing system

Do not configure new colors when the project already defines usable tokens. Change an existing token only when it causes a concrete problem such as insufficient contrast, ambiguous state meaning, poor dark-mode behavior or inconsistent emphasis.

Use semantic roles rather than raw color names:

```css
:root {
  --color-surface: #ffffff;
  --color-surface-muted: #f5f7fa;
  --color-text: #101828;
  --color-text-muted: #667085;
  --color-border: #d0d5dd;
  --color-brand: #175cd3;
  --color-danger: #d92d20;
  --color-success: #039855;
  --color-focus: #2e90fa;
}
```

Components should consume roles such as `--color-text-muted` or `--color-danger`, not scattered values such as `#667085` or `red`.

## Color format

Use OKLCH as the default format when creating new colors or extending a palette. It makes lightness and chroma easier to tune consistently across a scale.

```css
:root {
  --color-brand: oklch(52% 0.19 255);
  --color-brand-strong: oklch(44% 0.2 255);
  --color-surface: oklch(100% 0 0);
  --color-text: oklch(20% 0.02 255);
}
```

If the site already uses HEX, RGB, HSL, Display-P3 or another defined format, preserve that format. Do not convert an existing palette only for consistency with this preference. Convert or mix formats only when the project needs a specific capability, such as a new OKLCH scale, a wider-gamut color or a browser-compatible fallback.

## Build a useful hierarchy

Use at least two border roles when the surface needs boundaries: a quiet default border and a stronger focus/active border. On dark surfaces, keep the default border in the low-contrast range—usually a light neutral mixed at roughly 8–16% opacity—and reserve roughly 18–28% or the focus color for focus, selected or active states. Never use opaque white or full-strength brand red as the default border for every tile.

Make the border quieter than primary text and usually quieter than secondary text. If a border is the first thing noticed in a screenshot, reduce its opacity, remove it, or let surface contrast do the separation.

Use color to separate surfaces, establish text hierarchy and communicate state. A practical text hierarchy usually includes primary, secondary, placeholder and disabled roles.

Do not make every element colorful. Strong color should signal action, status, selection or brand, not decorate every container.

Define a small surface palette for page and section contrast. A landing page should not keep every section on one identical background, especially in dark mode; use measured lightness changes to separate the hero, feature groups, proof, pricing and CTA when their roles differ. Keep these changes semantic and reusable, not arbitrary per-section colors. Avoid saturated section fills behind long-form copy, and verify text, icon, control and focus contrast on each surface.

| Role | Use |
| --- | --- |
| Primary text | Headings, essential labels and key values |
| Secondary text | Supporting descriptions and metadata |
| Muted text | Low-priority context that remains readable |
| Border | Separation and control boundaries |
| Brand | Primary actions, links and selected controls |
| Danger | Destructive actions and errors |
| Success | Positive confirmation and completed status |
| Warning | Risk or attention that is not an error |

## Contrast and non-color meaning

Check rendered foreground and background pairs, not just token values. Text, icons and controls must remain distinguishable in their actual states.

Never use color as the only signal for errors, success, selection or disabled state. Pair it with text, a meaningful icon, shape, border, pattern or state attribute. If no icon library exists, use a custom inline SVG for a familiar symbol such as a check, warning, lock or close icon; never use a colored dot as the state cue.

```html
<p class="field-error" role="alert">
  <svg aria-hidden="true" viewBox="0 0 24 24">...</svg>
  Enter a valid email address.
</p>
```

Bad. The only indication is a red border, which is unavailable to many users.

```css
.field[aria-invalid="true"] {
  border-color: red;
}
```

## States and themes

Define colors for default, hover, focus-visible, pressed, disabled, selected, loading, success, warning and error states where the component supports them. Keep state changes understandable in grayscale and high-contrast conditions.

For dark mode, do not mechanically invert every value. Rebalance surface elevation, text contrast, borders and brand colors for the dark background.

```css
:root {
  --color-surface: #ffffff;
  --color-text: #101828;
}

[data-theme="dark"] {
  --color-surface: #101828;
  --color-text: #f2f4f7;
}
```

## Tailwind projects

If Tailwind is present, use the project's existing semantic classes and theme tokens. Add or adjust values in the theme only when a repeated role is genuinely missing.

```html
<button class="bg-brand text-on-brand hover:bg-brand-strong focus-visible:ring-focus">
  Save changes
</button>
```

Avoid introducing one-off arbitrary colors in markup when a semantic token can represent the role.

## Good and bad examples

Good. The component uses semantic roles and preserves a visible focus state.

```css
.button--primary {
  color: var(--color-on-brand);
  background: var(--color-brand);
}

.button--primary:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}
```

Bad. Raw values make theme changes and state consistency difficult.

```css
.save-button {
  color: white;
  background: #1d4ed8;
}

.save-button:focus {
  outline: none;
}
```

