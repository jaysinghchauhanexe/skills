---
name: improve-ui
description: Improve an existing web interface's visual polish, usability and consistency while preserving its product intent and design system.
---

# Improve UI

Improve an existing interface by identifying the highest-impact problems and making focused, production-ready changes. Preserve the product's intent, existing component patterns and technical stack unless the requested improvement requires a deliberate change.

This is a taste-and-finish workflow, not a checklist of fashionable CSS. Start with what the product is, who it serves, what it needs the visitor to do, and what real material is available. Then establish a visual direction before editing markup. A page should look made for this product, not like a competent example of its category.

This skill is also a guard against interchangeable, AI-generated-looking UI. “Polished” does not mean more pills, gradients, glass, icons, cards or micro-interactions. A treatment earns its place only when it communicates product meaning, improves a decision, or supports a real interaction. Prefer evidence from the content model, user task and existing product language over a fashionable component recipe.

## Start with the real surface

Inspect the relevant page, component, styles and shared tokens before editing. Identify the primary user task, the current visual hierarchy and the states a user can reach. Match existing conventions for framework, CSS, components, icons, spacing and responsive behavior.

Treat an established token or component system as the default source of truth. Extend it when necessary rather than introducing one-off values that create drift.

## Run the work as a design pass

For a substantial redesign or polish request, work in this order:

1. **Inventory the brief.** Record the product, audience, primary action, facts that must remain, existing assets, routes, stack and constraints. Do not invent testimonials, customers, metrics, prices, addresses or product capabilities.
2. **Write the direction.** Choose a voice, type character, palette family, surface behavior, image strategy and one motion idea that fit the product. State why the direction fits. “Modern”, “premium”, “clean” and “AI” are not directions.
3. **Plan the page as screens.** Give each section one job, one focal object or proof point, and a clear relationship to the next section. Do not start with a hero, three cards and a CTA because the category usually has them.
4. **Build the strongest thing first.** Make the first screen communicate what is sold, for whom, one hard fact and one primary action. Use real content hierarchy and a believable product state; do not use an empty mockup as the visual anchor.
5. **Check in a real browser.** Inspect wide, tablet and phone views, then fix the largest visible failure. Repeat until the gate is clean or every remaining issue is explicitly waived.

For a small component change, use the same logic locally: name the user decision, choose the component's semantic role, check it in surrounding content, and verify all reachable states.

For a page-level redesign, write this direction card before markup:

- **Brief:** product, audience, primary action, hard facts, real material and constraints.
- **Voice:** how the product speaks, plus three words it would never use.
- **Type:** display and body roles, measure, heading rhythm and why they fit.
- **Color:** page, raised, action and state roles, with a reason for the hue.
- **Shape:** radius family and where sharper or softer geometry is meaningful.
- **Material:** the real image, illustration, product UI or data object carrying the story.
- **Motion:** one entrance, transition or live moment and what it helps people notice.

“Modern”, “minimal”, “premium”, “futuristic” and “clean” are not direction cards. If the brief could describe ten competitors without changing a word, request or identify product-specific facts. Do not invent testimonials, customers, metrics, prices, addresses or capabilities.

Use this page gate at every representative viewport:

| Check | PASS condition | Typical failure |
| --- | --- | --- |
| First screen | Product, audience, hard fact and next action are clear | Vague slogan above an empty mockup |
| Focal point | One object or proof point leads the eye | Cards, badges and buttons compete equally |
| Evidence | Claims use real content or marked assumptions | Invented logos, stats or testimonials |
| Composition | Sections share alignment logic and purposeful heights | Narrow wrappers and blank stretches |
| Category fit | Type, palette, imagery and motion fit the business | Same purple glow and glass cards everywhere |
| Asset use | Media is specific, legible and subject-led | Generic stock image or empty device frame |
| Copy | Headings name an outcome, object, place or action | “Unlock your potential” filler |
| Mobile | Content grows without clipping or overlap | Desktop layout squeezed into a phone |
| Accessibility | Names, focus, contrast, target size and motion are checked | Aesthetic treatment removes usable states |

Report `GATE: PASS` when no fixable high-impact issue remains, `GATE: OPEN` when a known issue is intentionally deferred, and `GATE: ERROR` when the required browser, route, asset or state could not be inspected. Never claim a pass for an uninspected viewport or state.

## Hard bans against category templates

Do not use these as defaults:

- centered “Build faster with AI” hero copy with a purple-blue glow;
- a hero made only from gradients, abstract blobs, empty device frames or floating mini-cards;
- three equal feature cards when the content does not form three equal concepts;
- logo clouds, invented testimonials, fake metrics or generic “trusted by” proof;
- a badge, sparkle, dot, pill, glass panel or gradient added only to fill a quiet area;
- placeholder dashboard data that does not demonstrate the user's real task;
- a different radius, color and shadow treatment for every component;
- motion on every element or scroll effects that do not reveal hierarchy;
- stock imagery or generated imagery that could represent any company in the category.

Break a ban only when the brief, existing brand or user task gives the pattern a specific job. Record that reason in the result report.

## No decorative dots

Do not use dots, circles, bullets, or other small marker shapes as decorative UI anywhere in the interface. This includes eyebrow and badge markers, colored status indicators, feature-list separators, card labels, timeline points, and pseudo-elements. A colored dot is not an icon and must not be used as one. Use plain text, spacing, a divider, or a meaningful icon instead. If no icon library exists, create a small inline SVG for familiar symbols such as arrows, checkmarks and close icons; do not substitute Unicode glyphs or decorative shapes. This prohibition applies globally, even when a dot seems visually minor or is repeated across sections.

If the project uses Tailwind, inspect its theme and existing utility conventions before editing. Reuse named tokens and component classes instead of scattering arbitrary values. Use the reference files below for the relevant design decision.

## Run the anti-slop pass

Before styling a component, answer four questions:

1. What user decision, state or relationship does this element communicate?
2. Is it content, feedback, a control or decoration? Its semantics and affordance must agree.
3. What would be clearer if the color, border, radius, icon and shadow were removed?
4. Is the treatment repeated because the product needs it, or because the layout has no stronger hierarchy?

Reject a treatment when it is generic enough to paste into any SaaS dashboard, when every item receives equal emphasis, when the copy is vague, or when visual polish hides missing content, weak states or unclear actions. Use one distinctive, product-specific signal—real data, a recognizable workflow, a meaningful object, an editorial composition or a purposeful interaction—before adding ornament.

Do not turn the anti-slop goal into a new visual monoculture. A plain text label can be more credible than a badge; a square corner can be more appropriate than a pill; a quiet page can be more intentional than a gradient. Follow the product's existing language and user evidence.

## Design references

Read only the references relevant to the surface being changed:

- [icons.md](icons.md) for icon stroke, SVG color, outline and fill states, render sizes and RTL mirroring.
- [buttons.md](buttons.md) for button variants, hierarchy, dimensions, padding, borders, icons, states and responsive action groups.
- [typography.md](typography.md) for type scales, 4px size rhythm, `h4` eyebrows, strong typography and Tailwind type tokens.
- [colors.md](colors.md) for semantic color tokens, OKLCH defaults, contrast, color theory, themes and non-color state cues.
- [gradient.md](gradient.md) for gradients, hero backgrounds, section backgrounds, text legibility and reduced motion.
- [spacing.md](spacing.md) for padding, margin, gap, containers, section rhythm and responsive spacing.
- [surfaces.md](surfaces.md) for cards, surface hierarchy, border radius, borders, shadows, images and optical alignment.
- [visual-quality.md](visual-quality.md) for composition, hero sections, surface ladders, card restraint and the final visual-quality bar.
- [badge.md](badge.md) for status, category and count badges, sizing, padding, color and accessibility.
- [severity.md](severity.md) for standalone review severity, confidence, coverage and verdict reporting.

## Make design decisions before styling

For a visually weak or generic screen, solve the composition before polishing individual components. Establish the message, primary action, focal visual, alignment system and surface hierarchy first. Then tune typography, color, spacing and states. Do not make a weak layout feel finished by adding more borders, gradients, shadows or rounded cards.

Read [visual-quality.md](visual-quality.md) for landing-page, hero, dashboard and repeated-card work.

For landing pages, keep one shared page grid from the hero through the final section. Do not give a later section a narrower unrelated max-width just because its image or card is narrow. A visual may occupy a smaller column, but its section wrapper should preserve the same outer edges, inline padding and alignment lines as the hero. Use the full available section width to create direction, then control the visual's own width inside that grid. Treat the hero product image as a primary sales element: render it at a prominent, readable scale—often around 40–55% of the desktop hero composition—rather than as a small supporting thumbnail. On mobile, stack it below the copy but keep it visually dominant and show its most persuasive state first.

Use Liquid Glass or glassmorphism only when it fits the user's established design language—for example, a translucent, layered, depth-oriented product aesthetic. Treat blur and translucency as optional hierarchy tools, not a default visual upgrade. Read [surfaces.md](surfaces.md) for contrast, fallback and accessibility rules before adding them.

For each reference, read the anti-pattern and decision sections, not only the token examples. The examples are starting points; do not copy their values into every component.

## Prioritize changes that users feel

Fix issues in this order:

1. Confusing hierarchy, unclear primary actions or broken interaction states.
2. Layout problems such as poor grouping, alignment, overflow or weak responsive behavior.
3. Typography problems that harm scanning, readability or information density.
4. Color and contrast problems that reduce clarity or accessibility.
5. Surface polish such as spacing rhythm, borders, radii, shadows and icon alignment.

Prefer a small number of coherent changes over scattered decoration. Do not add gradients, excessive rounded cards, arbitrary animations or new visual treatments without a clear role. A visually strong result should remain understandable if decorative borders and shadows are removed.

## Make the interface complete

When changing an interactive surface, account for its reachable states: default, hover, focus-visible, pressed, disabled, loading, empty, success and error when applicable. Keep feedback close to the action that caused it.

Use semantic elements and accessible names. Preserve keyboard access, visible focus, readable contrast and reduced-motion behavior. Never rely on color alone to communicate status.

For responsive work, check narrow, medium and wide layouts. Prevent clipping and accidental horizontal scrolling. Let content determine height where possible, and provide an intentional expansion path for content that must be truncated.

## Verify before finishing

Render or inspect the changed surface at representative viewport sizes. Check the main task with keyboard navigation and confirm that the most important action remains visually and structurally clear.

Also perform a removal test: temporarily remove gradients, shadows, decorative icons, badges and borders. If hierarchy or comprehension collapses, the component is probably relying on decoration instead of structure. Perform a repetition test across a representative list: if every row has the same emphasis, color and shape, identify which item or state actually deserves attention.

For pages, check at `1440px`, `1024px`, `768px` and `390px` when the environment permits. Look for equal left and right edges, clipped or overlapping content, empty sections, weak first-screen hierarchy, missing or unreadable focal media, horizontal scrolling, small tap targets, missing accessible names, broken focus rings and motion that ignores reduced-motion preferences. Capture before and after evidence for a redesign.

Use a finish gate: `PASS` when no fixable high-impact issue remains, `OPEN` when a known issue is intentionally deferred, and `ERROR` when the browser or required inspection could not run. Never claim a pass for a viewport or state that was not inspected.

Before finishing, confirm:

| Check | Look for |
| --- | --- |
| Hierarchy | One clear primary action and an understandable reading order |
| Layout | Consistent alignment, grouping, spacing and responsive behavior |
| States | Focus, disabled, loading, empty, success and error states where relevant |
| Accessibility | Semantic controls, visible focus, contrast and non-color cues |
| Consistency | Existing tokens, components, icons and interaction patterns are reused |
| Composition | The message, focal visual, primary action and alignment system are deliberate |
| Surfaces | Cards contrast with their parent; borders appear only when needed or requested |
| Restraint | Every new style supports comprehension, feedback or task completion |

## Report the result

Summarize the changes by user impact, mention the files or components touched and call out any states or viewport sizes that could not be verified. If the request is underspecified, make the smallest reasonable improvement and state the assumption.

