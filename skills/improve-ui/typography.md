# Typography

## Monospace is opt-in

Do not use a monospace font as the default personality shortcut. Use the established display, reading or UI face for headings, body copy, navigation, labels, buttons, forms and most metrics. A mono face is appropriate only when one of these is true:

- the content is genuinely code-like, such as code, commands, file paths, tokens or tabular technical values;
- the existing product identity has a documented mono treatment that is still legible and intentional;
- a small, clearly scoped use adds distinctive personality that the primary type system cannot provide on its own.

When the third case applies, name the personality role before adding it, keep the scope narrow and compare it against an expressive non-mono alternative. Never apply monospace to an entire page, every label, all-caps eyebrows, buttons or generic "tech" surfaces just to make an interface feel more technical. Do not use mono for dense paragraphs or long headings when its spacing harms reading rhythm.

## Weight is not decoration

Use normal or medium weights for most interface text, labels, controls and headings. Use semibold only on H1 or H2 when size, spacing and measure do not establish enough hierarchy. Use a bold weight only when the existing brand or a deliberately bold visual personality makes it necessary; name that reason before applying it. Do not make H3s, CTAs, eyebrows, card titles or body copy semibold by default, and do not use bold to compensate for a crowded composition or weak hierarchy.

## Anti-slop type decisions

Treat the default-font problem as a decision problem, not a ban on a specific font. Inter and other popular UI sans faces are allowed when the project already uses them or when they are deliberately paired and tuned. Do not use one neutral geometric sans for every role at default weights, sizes and spacing.

For a new visual direction, choose one characterful display or headline face and one quiet reading/UI face, or choose one family with enough optical and weight range to create real contrast. Stop at two families unless the brief requires more. Record why each face belongs to the product's audience and voice.

Make at least one deliberate typographic move when using a common font: pair it with a contrasting headline face, define a non-default scale, tune display tracking, use optical sizing, or create a product-specific numeral treatment. Do not change fonts without changing the hierarchy and spacing that make the choice intentional.

For a hero or prominent introductory section, prefer a characterful display face for the main statement and a quieter reading/UI face for supporting copy and controls when the site's voice allows it. Use the display face for a short, specific statement—not for every heading. Add an accent word through typeface, italic, weight or color only when it carries meaning; never use a decorative accent word to imitate a reference.

Do not make a page look modern by using the same heavy geometric sans, oversized white heading and pink gradient word everywhere. Define a type system with these roles before styling: display or headline, title, body, label and numeric/data where applicable. Give each role a reason, measure, weight and line-height.

Use one family when it has enough range. Use two families only when the contrast has a named role—for example, an expressive display face paired with a neutral reading face. Do not pair fonts because they are individually fashionable. Do not use a display or script face for body copy, labels, prices or dense UI.

Prefer a solid accent color, weight, italics, an alternate face or an inline object for emphasis. Do not use gradient-filled text by default. If gradient text is explicitly part of the brand, apply it to one short phrase, keep a solid-color fallback and verify it in forced colors and reduced-transparency contexts.

Typography is the interface's voice. Choose type roles from the product's content and character, not from a generic startup landing-page recipe. Do not use an oversized all-caps eyebrow, a dramatic gradient headline, extreme weight contrast or pseudo-editorial line breaks to manufacture personality. Distinctiveness can come from vocabulary, measure, rhythm, a real brand typeface or deliberate restraint.

Audit the words as well as the CSS. Replace vague filler such as “seamless”, “powerful”, “unlock”, “supercharge” and “AI-powered” with a concrete outcome, object or action when the product allows it. Keep headings specific enough that the layout still makes sense with color and imagery removed.

Use this reference when reviewing or changing type. First inspect the site's existing type scale, font files, CSS variables, component styles or Tailwind theme. If the system is coherent, preserve it. Change it only when the scale, hierarchy, readability or responsive behavior is visibly wrong.

## Adapt to the site's character

Do not flatten a distinctive design into a generic type system. Some products intentionally use very large, heavy or strongly bold typography. Keep that character only when it is established by the brand or explicitly requested, and ensure it remains readable.

Change an existing type style when it causes a concrete problem, such as:

- Heading levels that are too similar to establish hierarchy.
- Large or bold text that overwhelms the primary task.
- Body text that is too small, cramped or difficult to scan.
- Line-height that causes collisions or excessive gaps.
- Inconsistent sizes that make repeated components feel unrelated.
- Text wrapping that breaks the layout at realistic widths.

## Default size rhythm

Use a `4px` step as the default size rhythm when no established scale exists. Typical values include `16px`, `20px`, `24px`, `28px`, `32px` and `40px`. The rhythm is a starting point, not a reason to change a successful existing design.

Use the following heading scale as a practical baseline:

| Token | Hand-tuned | Perfect fourth (`×1.333`) |
| --- | ---: | ---: |
| `h6` | `14px` | `14px` |
| `h5` | `16px` | `16px` |
| `h4` section heading | `20px` | `21px` |
| `h3` | `24px` | `28px` |
| `h2` | `32px` | `38px` |
| `h1` | `40px` | `50px` |

Prefer the hand-tuned values for interfaces that need a compact, controlled scale. Use the perfect-fourth values when the design benefits from stronger editorial contrast. Do not mix both columns randomly.

## H4 as an eyebrow or pre-heading

In many interfaces, `h4` is used as a pre-heading or eyebrow above a larger heading. In that role, it should match the base font size rather than the `20px` section-heading value:

- Use `16px` when the base text size is `16px`.
- Use `14px` when the base text size is `14px`.

Keep the semantic heading level separate from its visual size. An `h4` can be `16px` or `14px` when it introduces the next heading, especially when its distinction comes from weight, color, letter-spacing or casing.

```css
.eyebrow,
h4.eyebrow {
  font-size: var(--type-body-size, 16px);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.02em;
}

.section-heading,
h4.section-heading {
  font-size: 20px;
  line-height: 1.2;
}
```

Do not enlarge an eyebrow to `20px` just because the element is an `h4`. Use the larger `h4` style only when it is functioning as a true section heading.

## Weight, line-height and measure

- Use `text-wrap: balance` for short headings and `text-wrap: pretty` for longer supporting copy when supported; do not insert manual line breaks to force a screenshot-like composition unless the break is part of the content direction.
- Keep display headlines short enough to read as a single thought. If a headline needs many lines, reduce its size, widen its measure or rewrite it before adding decorative treatment.
- Use optical size and variable font axes only when the loaded font supports them. Verify that the chosen weight exists; do not simulate a heavy weight that damages counters and spacing.

- Use weight to clarify hierarchy, not to make every label feel important.
- Keep body text at a comfortable reading weight. Use normal or medium for headings below H2, key metrics and controls by default. Reserve semibold for H1/H2 hierarchy and bold or heavier weights for deliberate brand expression only.
- Use tighter line-height for large headings and more generous line-height for paragraphs.
- Keep long-form text near `45–75` characters per line where possible.
- Avoid all-caps for long strings. If uppercase is required, increase tracking slightly and keep the text short.
- Define text styles as a complete set: family, size, weight, line-height, letter-spacing and color.

```css
:root {
  --type-body-size: 16px;
  --type-body-leading: 1.5;
  --type-heading-leading: 1.1;
  --type-h1-size: 40px;
  --type-h2-size: 32px;
  --type-h3-size: 24px;
}

.heading-xl {
  font-size: var(--type-h1-size);
  font-weight: 600;
  line-height: var(--type-heading-leading);
  letter-spacing: -0.02em;
}

.body {
  font-size: var(--type-body-size);
  line-height: var(--type-body-leading);
}
```

## Responsive type

At each breakpoint, check the headline as a composition: no orphaned one-word lines, no cramped line-height, no collision with the visual, no CTA pushed below the fold by oversized type, and no mobile heading that is merely a scaled desktop heading. Use a separate mobile measure and line-height when needed.

Scale large display text down when it would dominate a small viewport or force awkward wrapping. Keep body text readable instead of shrinking it to solve layout problems.

```css
.heading-xl {
  font-size: clamp(32px, 5vw, 50px);
  line-height: 1.05;
}
```

Test headings with realistic content, including long words, translated strings and narrow screens. Do not fix wrapping by hiding meaningful text or forcing a fixed height.

## Tailwind projects

If the project uses Tailwind, inspect `tailwind.config.*`, `@theme`, CSS variables and existing utility patterns before adding classes. Reuse the project's named tokens when they exist.

```html
<h1 class="text-[40px] font-semibold leading-[1.1] tracking-[-0.02em]">
  Page title
</h1>
<p class="text-base leading-6 text-[var(--text-secondary)]">
  Supporting explanation.
</p>
```

For repeated values, prefer theme tokens over scattered arbitrary utilities:

```js
// tailwind.config.js
export default {
  theme: {
    extend: {
      fontSize: {
        h1: ['40px', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        h2: ['32px', { lineHeight: '1.15', letterSpacing: '-0.015em' }],
        h3: ['24px', { lineHeight: '1.2' }],
      },
    },
  },
};
```

Do not add a new Tailwind scale when the project already has a functioning one. Extend only the missing token or correct the specific style that is inconsistent.

## Good and bad examples

Good. The hierarchy is visible, the scale is coherent and the body copy remains readable.

```html
<h1 class="text-[40px] font-semibold leading-tight">Team settings</h1>
<h2 class="mt-8 text-[24px] font-semibold leading-tight">Members</h2>
<p class="mt-2 max-w-prose text-base leading-6">
  Manage access and roles for everyone on your team.
</p>
```

Bad. Random sizes, forced uppercase and an arbitrary line-height make the hierarchy inconsistent.

```html
<h1 style="font-size: 43px; line-height: 0.8;">TEAM SETTINGS</h1>
<h2 style="font-size: 19px;">Members</h2>
<p style="font-size: 11px; line-height: 11px;">Manage access and roles.</p>
```

