# Spacing

## Anti-slop spacing test

Spacing should reveal relationships: label to value, control to feedback, item to item, group to group. Do not use giant empty hero padding, identical card padding or a uniform `gap` everywhere to make a layout look premium. Start from content density and reading order, then use the smallest change that makes the relationship legible.

Audit repeated components in context. If every card has the same generous breathing room despite different content, the page is likely using whitespace as decoration. If unrelated sections share the same gap, add a real grouping cue or revise the hierarchy instead of stretching the page.

Use this reference when reviewing layout rhythm, padding, margins, gaps and section spacing. Inspect existing spacing tokens first. If the project has no coherent scale, use a `4px` base unit and keep values consistent.

## Use the spacing scale

Start with `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `40px`, `48px` and `64px`. Use smaller values for related content and larger values to separate groups or sections.

```css
:root {
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
}
```

Do not force every measurement onto the scale when optical alignment or content requires an adjustment. Explain exceptions through the component rather than adding random values everywhere.

## Padding, margin and gap

- Use padding to create space inside a component.
- Use `gap` to separate siblings in a flex or grid layout.
- Use margin sparingly for relationships that cannot be expressed by the parent layout.
- Prefer logical properties such as `padding-inline`, `margin-block` and `inset-inline` so RTL layouts remain correct.
- Keep repeated component padding consistent across similar surfaces.

```css
.card {
  padding: var(--space-6);
}

.card__actions {
  display: flex;
  gap: var(--space-2);
  margin-block-start: var(--space-6);
}
```

Avoid stacked margins that create accidental collapse or make spacing depend on DOM order. Put the relationship on the parent when possible.

## Layout rhythm

Use tighter spacing within a group and larger spacing between groups:

```text
label → field:       8px
field → field:      16px
group → group:      24px
section → section:  48px or more
```

Align related content to the same edge and baseline. Do not use spacing to compensate for unclear hierarchy, oversized icons or incorrect line-height.

## Containers and sections

Choose the container width from the site surface instead of applying one narrow max-width everywhere. Use roughly `1120px–1280px` for dense utility or editorial pages, and allow `1280px–1440px` for visual or content-rich pages whose focal media, artwork, data display or bento grid needs room. Keep copy columns readable inside the wider container; widening the page must not widen paragraphs indefinitely.

At wide desktop widths, increase the container before increasing empty side margins. At phone and tablet widths, keep the same alignment contract but change the composition and reading order. Do not force a 1120px cap on a 1440px page when it creates unused space beside the actual focal content.

Use the site-wide container rule above at all breakpoints. Choose the width from the site surface instead of applying one narrow max-width everywhere. Use roughly `1120px–1280px` for dense utility or editorial pages, and allow `1280px–1440px` for visual or content-rich pages whose focal media, artwork, data display or bento grid needs room. Keep copy columns readable inside the wider container; widening the page must not widen paragraphs indefinitely.

Give page content a readable maximum width and consistent inline padding. Let the page background reach the viewport edge while the content aligns to the shared container.

```css
.container {
  width: min(100% - 32px, 1280px);
  margin-inline: auto;
}

@media (min-width: 768px) {
  .container {
    width: min(100% - 64px, 1280px);
  }
}
```

Use a larger named token such as `--container-wide: 1440px` only when the page's focal content or grid actually needs it. Keep `max-width` on text blocks even inside a wide container.

For a landing page, this container is a page-wide alignment contract, not a suggestion for one section. Reuse the same max-width, inline padding and breakpoint rules for the hero, feature sections and proof sections. A narrow image belongs inside the container; it must not cause its parent section to adopt a smaller width. If a section intentionally uses a reading measure, make that choice explicit and keep full-width backgrounds, dividers and alignment edges intact.

Use responsive spacing when a large desktop rhythm makes mobile feel sparse. Keep touch controls comfortably separated even when visual spacing is compact.

## Tailwind projects

Reuse the project's spacing scale and utilities. If Tailwind is used, prefer named utilities such as `p-6`, `gap-4`, `mt-8`, `px-4` and `space-y-6` over arbitrary values.

```html
<section class="mx-auto w-full max-w-7xl px-4 py-12 md:px-8 md:py-16">
  <div class="space-y-6">...</div>
</section>
```

## Good and bad examples

Good. The parent controls sibling spacing and the component owns internal padding.

```css
.form-section {
  display: grid;
  gap: 24px;
}

.field {
  display: grid;
  gap: 8px;
  padding: 16px;
}
```

Bad. Unrelated margins and arbitrary values make the rhythm fragile.

```css
.field label { margin-bottom: 7px; }
.field input { margin-top: 13px; }
.field + .field { margin-top: 19px; }
```

