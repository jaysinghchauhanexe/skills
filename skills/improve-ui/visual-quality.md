# Visual quality and composition

Use this reference for heroes, landing pages, editorial pages, dashboards, ecommerce pages, documentation, sections and components where the interface feels technically correct but visually generic. The examples involving products, phones or dashboards are conditional; apply the underlying composition rules to the actual subject.

## Generated-look rejection test

Reject the result and revise it when three or more of these are true:

- the background is a smooth blue/purple/pink blur with no material or spatial reason;
- the headline is a generic heavy sans with an arbitrary line break or gradient word;
- the hero phone is a tilted black frame whose screen is too small or too generic to read;
- the CTA uses a default pill, gradient, glow and lift together;
- the grid changes border colors instantly between states;
- every component has the same rounded rectangle grammar;
- the page could be relabeled for another product without changing its composition.
- the hero is a left-copy/right-phone split with no visual relationship between the copy, phone and CTA;
- the hero has no supporting proof, workflow detail or product-specific signal near the primary action when one is available.

Fix the largest failure in this order: type and message, focal subject, composition, surface material, state transitions, then decorative polish.

## Anti-slop composition test

Generic polish usually appears when the page has interchangeable sections: a centered headline, gradient glow, three equal cards, logo row, testimonial and rounded CTA with no product evidence. Replace the recipe with a specific promise, believable content, an asymmetric but legible focal point, and proof that belongs to the product. Use repetition for rhythm, not because every concept deserves a card.

At first glance, identify the subject, the next action and the reason to trust it. Keep the frame quiet enough for those elements to lead. If the answer depends on decorative effects, rewrite the content or rebuild the composition before adding more polish.

## Remove what does not earn attention

Every visible element should have one job: explain the product, establish hierarchy, support the primary action, show credible evidence or provide necessary feedback. Before adding a badge, caption, ornament, secondary action, floating label or extra surface, ask whether it improves understanding or actionability. If it does not, remove it. A composed section is not a collection of individually polished objects; it is a small number of elements with clear relationships and one dominant focal point.

Keep the number of competing focal elements low. Do not stack a large headline, multiple accent treatments, decorative shapes, several floating objects and multiple equally strong CTAs in the same view. Let one subject lead, let supporting content stay visually quiet, and use whitespace as structure rather than filling every gap.

## Consistency and width check

- Use one page container contract for the hero, bento sections, proof, FAQ and CTA unless a narrower reading measure is intentional.
- Use one type system, one radius family, one border hierarchy and one surface ladder across the page.
- Reuse the same control geometry and state transitions across all sections. Do not restyle a button, tab or card because it appears in a different section.
- Let visual or content-rich pages use a wide container when the focal artifact, grid, artwork or data visualization needs it. Keep text blocks constrained inside that container.
- Reject the page when a section looks like it came from a different template, when borders are brighter than the content, or when large desktop margins make the focal visual feel undersized.

## Start with composition

Before changing colors or adding cards, identify:

- the one message the section should communicate;
- the primary action and its visual weight;
- the strongest visual anchor, such as a product preview, workflow, chart or object;
- the alignment line shared by the copy, visual and following sections.

## Landing-page composition

Treat the homepage as one continuous visual journey rather than a stack of independently sized sections. Establish a single page container or grid with shared inline edges, gutters and responsive breakpoints. Every major section should inherit that grid, including sections whose media is narrower than the hero. Keep the section background and divider full width; constrain only the inner content that genuinely needs a readable measure.

If a screenshot, phone mockup or card is low width, place it in a deliberate visual column inside the shared grid. Do not shrink the entire section to the asset's width. A wide section with a controlled visual column gives the eye a clear path and prevents the page from feeling like unrelated blocks.

The hero visual is usually the strongest orientation asset on a homepage. Give it enough scale to establish the subject: on wide screens, let the media occupy a meaningful part of the composition or reach a readable viewport height, subject to its aspect ratio and the copy's readability. A phone mockup, artwork, chart or interface preview should be large enough for its important detail to be recognizable without zooming. Do not reduce the focal media to a small thumbnail simply to preserve empty space or equal column widths.

Use the image's natural focal point to set the composition. Let the device, artwork, chart, interface or subject surface bleed toward the viewport edge, crop nonessential frame space, or overlap the hero background when that increases presence. Keep the important content sharp and visible; never let decorative framing occupy more space than the subject itself. On mobile, move the visual below the copy but preserve a prominent scale and show the most informative state first.

For an eye-catching but trustworthy homepage, make the hero orient the visitor immediately: pair a specific promise with a believable focal subject, one clear primary action, and concise evidence such as a result, material detail, credential, process step, customer proof or transparent price. Give the focal visual enough scale to read; use cropping, edge bleed or an asymmetric column when that creates momentum. Avoid generic abstract blobs, empty device frames and collections of floating cards that make the page feel less credible. When a CTA, proof row or content block needs a symbol and no icon library exists, use a restrained custom inline SVG for a familiar action or state rather than a text glyph or decorative marker.

Use the hero's supporting proof as part of the composition, not as an afterthought. Place two to four concise details below or beside the CTA, separated by spacing or quiet dividers. Each detail must explain a real workflow, input, result or capability. Keep the row visually subordinate to the promise and product visual.

If the brand language supports Liquid Glass or glassmorphism, use one or two translucent focal surfaces to create depth around the product preview or navigation. Keep the core message, CTA and proof on a stable readable surface; do not turn the whole page into a blurred stack of cards. The effect should make the product feel more dimensional and trustworthy, not obscure the interface.

Prefer a composed split layout over two unrelated columns. On wide screens, give the copy and visual different but intentional widths, align them on a meaningful vertical axis, and let the visual extend toward the edge when that creates momentum. Do not leave a large empty half of the hero unless the emptiness is an intentional brand treatment.

For a subject-led hero, the focal visual should support the page promise. Use realistic content hierarchy, a clear focal state and one or two supporting details. Avoid a generic empty rectangle, media that is too small to read, or several floating cards competing for attention. If the subject cannot be recognized at the first viewport, increase its rendered size or simplify the surrounding composition before adding decoration.

## Build a surface ladder

Use a small, named hierarchy rather than styling every container independently:

```text
page background → section background → raised surface → interactive state
```

Each level needs a clear role. Usually two or three visible surface levels are enough. A raised surface should be lighter or darker than the surface behind it; choose the direction that preserves the theme's sense of elevation. On a light page, a card may be `#ededed` against `#fff`; on a dark page, it may be `#1a1a1a` against `#0a0a0a`.

Use no border when the surface contrast is already doing the separation. Use a subtle border only when the two surfaces are the same or nearly indistinguishable, or when the user explicitly requests one. Do not combine a strong surface shift, strong border, heavy shadow and large radius on the same card; that creates a UI kit look instead of hierarchy.

### Section contrast

Use section-level color changes to create rhythm, grouping and a clear sense of progression. The change can be subtle—such as a near-black page background moving to a slightly raised charcoal panel—or more pronounced when a proof, pricing or CTA section needs emphasis. Keep the transition intentional and tied to a change in content or task.

On dark pages, avoid placing every section on the exact same black surface. Use a small set of named tokens such as page, muted, raised and brand surfaces, then repeat them consistently. Do not alternate colors mechanically between every section, and do not use saturated backgrounds behind dense text. Maintain readable contrast for text, icons, controls and focus states across every section surface.

## Hero section decisions

- Keep the eyebrow, headline, supporting copy and actions as one readable group; do not let decorative elements interrupt their scan path.
- Give the headline the strongest typographic contrast and a controlled measure. Break lines because of meaning and composition, not by inserting arbitrary line breaks.
- Use one primary CTA. A secondary action can be quieter, but it must still look intentional and remain legible in both themes.
- Give the hero a distinctive product-led focal point and a reason to continue scrolling: show the next meaningful workflow, proof point or benefit below the fold, with a clear spatial relationship to the hero rather than an arbitrary gap.
- Keep the hero and following sections on the same container edges. If the hero uses a wide split composition, do not make the next section visibly narrower unless the narrower measure is a deliberate reading-width treatment for text.
- Use section height to support the content, not to create empty space. If the next section is important, let a hint of it appear or use a strong transition so the page has forward motion.
- Treat light and dark themes as designed compositions. Rebalance surface steps, muted text, borders, shadows and brand colors instead of mechanically inverting values.

## Cards and repeated content

Repeated cards should form a rhythm: consistent top alignment, content density, internal padding and action placement. If every card has equal visual weight, remove unnecessary decoration and use typography or spacing to establish the primary item.

Use a card when it groups content that benefits from separation or independent interaction. Do not wrap every text block in a card. A row, list, or section can often be clearer with a shared background and dividers; use those dividers only when the grouping needs them.

For nested content, reduce at least one of contrast, radius, shadow or padding. Nested cards should read as children of the parent, not as a second competing grid.

## Polish that survives implementation

- Use semantic color tokens and existing component primitives before adding one-off values.
- Keep icon family, stroke weight and optical size consistent; icons should support scanning rather than become decoration.
- Prefer one radius family with smaller radii for nested controls and media.
- Use shadows to communicate elevation sparingly. In dark mode, a small light ring or surface step usually survives better than a black blur.
- Use dividers, borders and shadows as separate tools. A divider organizes siblings; a border defines a same-surface boundary; a shadow communicates elevation.
- Check the result at the target viewport, then at a narrow viewport. If the desktop composition collapses into a cramped or oversized stack, redesign the order and spacing rather than merely shrinking it.

## Quality bar

Before finishing, ask:

1. Can a user identify the promise, primary action and next step in a few seconds?
2. Is there a clear focal point, or do all cards and controls compete equally?
3. Does every surface have a reason to exist and a visible relationship to the surface behind it?
4. Would the layout still feel intentional with borders and shadows removed?
5. Does the composition remain coherent in both light and dark themes and at narrow widths?
