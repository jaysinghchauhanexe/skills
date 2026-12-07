---
name: improve-ui
description: Improve an existing web interface by applying explicit rules for hierarchy, layout, accessibility, responsive behavior and restrained visual polish without changing its product intent.
---

# Improve UI

Use this skill to improve an existing web interface. Inspect the real page, component, styles, tokens and reachable states before editing. Preserve the product's intent, framework, design system, content and existing component patterns unless the user explicitly asks for a change.

## Follow these rules

- Do inspect the actual route, component, styles, shared tokens and assets before changing them.
- Do identify the primary user task and primary action before styling.
- Do reuse existing tokens, components, icons, spacing and responsive conventions.
- Do fix hierarchy, interaction, layout and accessibility before visual polish.
- Do make each section, component and visual treatment serve a named user task, state, relationship or content role.
- Do use real product content and real product states.
- Do preserve existing copy and facts unless copy changes are requested.
- Do check the changed surface at narrow, medium and wide viewports.
- Do check every applicable reachable state: default, hover, focus-visible, pressed, disabled, loading, empty, success and error.
- Do preserve semantic HTML, keyboard access, visible focus, readable contrast, non-color state cues and reduced-motion behavior.
- Do report the files changed, the states and viewports checked, and anything not checked.

- Do not invent testimonials, customers, logos, metrics, prices, addresses, capabilities or product data.
- Do not replace the product's design system with a new one.
- Do not add one-off values when an existing token or component can be reused.
- Do not make a component look finished by adding borders, gradients, shadows, cards or rounded corners to a weak layout.
- Do not make every item, card, row or control equally prominent.
- Do not use color alone to communicate status.
- Do not remove keyboard access, focus indicators, readable contrast or reduced-motion support for visual reasons.
- Do not create clipping, overlap or accidental horizontal scrolling.
- Do not use generic stock or generated imagery when it could represent any company in the category.

## Mandatory workflow

1. Inspect the real surface and write down the primary task, primary action, current hierarchy, existing system and reachable states.
2. Preserve all required facts and content. Mark assumptions; never present assumptions as facts.
3. Fix the highest-impact issue first using this order: hierarchy and actions, interaction states, layout and responsive behavior, typography and readability, color and contrast, then surface polish.
4. Build or adjust the composition before tuning individual decoration. Keep one clear focal point and one clear primary action.
5. Verify the result in a real browser when available at `1440px`, `1024px`, `768px` and `390px` for page work. For component work, inspect the component in surrounding content and at the narrowest supported width.
6. Run the finish gate below. Report `GATE: PASS` only when all applicable checks were inspected and no fixable high-impact issue remains. Report `GATE: OPEN` when a known issue is intentionally deferred. Report `GATE: ERROR` when a required route, asset, state or browser inspection could not run.

For page-level work, define these decisions before markup: product and audience, primary action, hard facts, voice, type roles, semantic color roles, shape/radius roles, focal material and one purposeful motion behavior. Do not use “modern,” “clean,” “premium,” “futuristic” or “AI” as the decision itself. If the brief lacks product-specific facts, use the existing product evidence and state the smallest assumption.

## Global visual prohibitions

- Never use decorative dots, circles, bullets, small marker shapes or pseudo-elements anywhere in the interface. This includes eyebrow markers, badge markers, status dots, feature separators, card labels and timeline points.
- Never use a colored dot as an icon. Use text, spacing, a divider or a meaningful icon instead.
- Never use Unicode glyphs as substitute icons when a familiar inline SVG can be used.
- Never use centered generic “Build faster with AI” hero copy with a purple-blue glow as a default pattern.
- Never make a hero from only gradients, abstract blobs, empty device frames or floating mini-cards.
- Never use equal feature cards unless the content actually contains equal concepts.
- Never use logo clouds, fake proof, invented metrics or generic “trusted by” sections.
- Never add a badge, sparkle, pill, glass panel, gradient or animation only to fill empty space.
- Never use placeholder dashboard data that does not demonstrate the user's real task.
- Never give unrelated components different radius, color and shadow systems.
- Never animate every element or add scroll effects that do not reveal hierarchy or state.

Break a prohibition only when the existing brand, explicit brief or user task gives that pattern a specific job. State that job in the result report.

## Required design checks

Before keeping a treatment, answer all four questions:

1. What task, state or relationship does it communicate?
2. Is it content, feedback, a control or decoration, and do its semantics match?
3. Does removing its color, border, radius, icon and shadow make the content clearer or weaker?
4. Is it repeated because the product requires it, or because hierarchy is missing?

Reject the treatment when it is generic, vague, equal-weight, or decorative without a clear role. Add one product-specific signal—real data, a recognizable workflow, a meaningful object, an editorial composition or a purposeful interaction—before adding ornament.

## Finish gate

| Check | PASS condition | Failure condition |
| --- | --- | --- |
| First screen | Product, audience, hard fact and next action are clear | Vague slogan or empty visual leads |
| Hierarchy | One focal point and one primary action lead the reading order | Cards, badges and buttons compete equally |
| Evidence | Claims use real content or are marked assumptions | Invented logos, stats or testimonials |
| Layout | Alignment, grouping, section width and heights are intentional | Clipping, overlap, unexplained blank space or unrelated grids |
| Asset use | Media is specific, legible and subject-led | Generic image or empty device frame |
| Mobile | Content reflows without clipping or overlap | Desktop layout is squeezed into a phone |
| Accessibility | Names, focus, contrast, target size, state cues and motion are checked | A visual treatment removes a usable state |

## Reference routing

Read only the files relevant to the surface being changed. Treat their anti-patterns and decision rules as mandatory for that decision:

- [icons.md](icons.md) for icon and SVG rules.
- [buttons.md](buttons.md) for button hierarchy, dimensions and states.
- [typography.md](typography.md) for type roles, scale and readability.
- [colors.md](colors.md) for semantic colors, contrast, themes and non-color cues.
- [gradient.md](gradient.md) for gradients, legibility and reduced motion.
- [spacing.md](spacing.md) for containers, gaps and responsive rhythm.
- [surfaces.md](surfaces.md) for cards, borders, radii, shadows and images.
- [visual-quality.md](visual-quality.md) for composition, heroes, dashboards and repeated cards.
- [badge.md](badge.md) for status, category and count badges.
- [severity.md](severity.md) for review severity, confidence, coverage and verdicts.

## Result report

End with:

- `GATE: PASS`, `GATE: OPEN` or `GATE: ERROR`.
- The user-impact changes.
- The files or components changed.
- The viewport sizes and reachable states inspected.
- Any deferred issue, failed inspection or assumption.
