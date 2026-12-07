---
name: improve-ui
description: Improve an existing web interface's visual polish, usability and consistency while preserving its product intent and design system.
---

# Improve UI

Improve an existing interface by identifying the highest-impact problems and making focused, production-ready changes. Preserve the product's intent, existing component patterns and technical stack unless the requested improvement requires a deliberate change.

## Start with the real surface

Inspect the relevant page, component, styles and shared tokens before editing. Identify the primary user task, the current visual hierarchy and the states a user can reach. Match existing conventions for framework, CSS, components, icons, spacing and responsive behavior.

Treat an established token or component system as the default source of truth. Extend it when necessary rather than introducing one-off values that create drift.

## No decorative dots

Do not use dots, circles, bullets, or other small marker shapes as decorative UI anywhere in the interface. This includes eyebrow and badge markers, colored status indicators, feature-list separators, card labels, timeline points, and pseudo-elements. A colored dot is not an icon and must not be used as one. Use plain text, spacing, a divider, or a meaningful icon instead. If no icon library exists, create a small inline SVG for familiar symbols such as arrows, checkmarks and close icons; do not substitute Unicode glyphs or decorative shapes. This prohibition applies globally, even when a dot seems visually minor or is repeated across sections.

If the project uses Tailwind, inspect its theme and existing utility conventions before editing. Reuse named tokens and component classes instead of scattering arbitrary values. Use the reference files below for the relevant design decision.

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

