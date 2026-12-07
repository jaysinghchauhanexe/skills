# Badges

Use this reference when designing compact labels for status, category, count or metadata. A badge should add quick context without becoming the primary control or carrying essential information alone.

Badges should look like compact, branded annotations: colored text, a lightly tinted background, a fine tinted border and an optional inset highlight for depth. Do not turn them into miniature buttons or generic gray pills.

## Badge variants

Use semantic variants and keep their meaning consistent across the product.

| Variant | Use |
| --- | --- |
| Neutral | Category, metadata or an uncommitted state |
| Brand | Selected context or product-specific emphasis |
| Info | Informational state or guidance |
| Success | Completed, connected, active or healthy |
| Warning | Attention needed or a risky but recoverable state |
| Danger | Failed, blocked, expired or destructive state |
| Count | Quantity, unread items or compact totals |

Never rely on color alone. Pair status color with text, an icon, a shape or an accessible label.

## Icon rule

An icon is optional, not a badge requirement. Add one only when the state is faster to recognize as a symbol, the icon is used consistently for that meaning elsewhere, and the label still works without it. A badge for a category or short piece of metadata is often clearer as text alone. Do not add an icon merely to make an empty pill feel designed.

Never use a decorative dot or circle as the badge icon. If a badge benefits from a familiar status symbol and the project has no icon library, create a small inline SVG check, warning, lock, calendar or similar meaningful icon. If no icon is needed, render the badge as text only. Do not invent an emoji, Unicode symbol, CSS dot or circle to fill the space. This is a site-wide rule: do not reintroduce dot markers in eyebrows, section labels, feature lists, card metadata, timelines, or other nearby UI either.

```html
<!-- Icon library available: meaningful icon first. -->
<span class="badge badge--success">
  <ActivityIcon aria-hidden="true" />
  Active
</span>

<!-- No icon library: use a small custom SVG when the status benefits from one. -->
<span class="badge badge--success">
  <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
    <path d="m5 12 4 4L19 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
  Active
</span>
```

## Shape and dimensions

Use a small, consistent height and horizontal padding. A pill shape works well for short statuses; use a modest radius when the rest of the product uses rounded rectangles. Match the compact, airy proportions of a label rather than squeezing the text against the edge.

Do not default every label to a pill. Use a low-radius label, inline text, a key-value row or a divider when the content is not a discrete state. Reserve high-contrast or fully rounded treatment for a small number of scannable states; a page covered in equal pills has no hierarchy.

```css
.badge {
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  gap: 5px;
  padding-inline: 9px;
  border: 1px solid;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.badge > svg {
  width: 13px;
  height: 13px;
  flex: 0 0 13px;
  stroke-width: 2;
}

.badge-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}
```

Use `4px` to `6px` between the icon and label, `8px` to `10px` horizontal padding, and `6px` to `8px` between adjacent badges. Keep a badge at least `24px` high for legibility, but do not make a non-interactive badge look like a control with excessive height or a large shadow.

Do not make badges so small that the label becomes unreadable or the touch target is mistaken for an interactive control.

## Color and state

Use semantic color tokens from [colors.md](colors.md). Use the brand or semantic state color for the text, that same color at `0.10` opacity for the background, and the same color at `0.50` opacity for the border. This preserves a unified hue while keeping the fill quiet and the edge legible.

```css
.badge--success {
  --badge-accent: var(--color-success-strong);
  color: var(--badge-accent);
  background: color-mix(in srgb, var(--badge-accent) 10%, transparent);
  border-color: color-mix(in srgb, var(--badge-accent) 50%, transparent);
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--badge-accent) 18%, transparent);
}

.badge--danger {
  --badge-accent: var(--color-danger-strong);
  color: var(--badge-accent);
  background: color-mix(in srgb, var(--badge-accent) 10%, transparent);
  border-color: color-mix(in srgb, var(--badge-accent) 50%, transparent);
  box-shadow: inset 0 -1px 0 color-mix(in srgb, var(--badge-accent) 18%, transparent);
}
```

Use the same recipe for brand, info and warning badges by changing only `--badge-accent`. If `color-mix()` is not supported by the target browser, use precomputed semantic tokens with the same 10% background and 50% border relationship; do not fall back to a fully saturated fill.

For count badges, reserve space for the expected range and avoid jumping widths when the count changes. Use `99+` when a precise large value is not needed.

## Truncation and responsive behavior

Keep badge labels short. If a label can be long, define a maximum width and expose the complete value through accessible text or a tooltip. Do not let a badge push a primary action out of view.

```css
.badge--long {
  max-width: 16rem;
  overflow: hidden;
  text-overflow: ellipsis;
}
```

## Anti-slop review

Before adding a badge, identify the missing sentence it saves the user from reading. If it does not shorten recognition, distinguish a real state, or support filtering, remove it. Do not use “New”, “Popular”, “AI-powered”, “Featured” or “Best” as decorative endorsements without a product rule and a way for the user to verify the claim. Do not use a status badge for information that is already obvious from a heading, button label or surrounding sentence.

Differentiate tag, badge and chip behavior: a read-only label is not clickable; a selectable or dismissible item needs the corresponding control semantics and states. If a count changes the user's next action, show the count; if not, omit the number. Test long, translated and zero-state labels, and confirm that the badge does not outrank the content it annotates.

## Good and bad examples

Good. The text communicates the state, the meaningful leading icon reinforces it, and the brand tint creates depth without a heavy fill.

```html
<span class="badge badge--warning" role="status">
  <CalendarIcon aria-hidden="true" />
  Payment needs attention
</span>
```

Good when no icon library exists. The badge stays text-only rather than using a fake marker.

```html
<span class="badge badge--warning" role="status">Payment needs attention</span>
```

Bad. A decorative dot or circle adds noise and does not explain the state. Do not replace the meaningful icon with a colored marker, and do not use the same marker pattern elsewhere on the page.

