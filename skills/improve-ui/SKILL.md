---
name: improve-ui
description: Improve an existing web interface with explicit rules for modern visual composition, hierarchy, layout, accessibility, responsive behavior and purposeful motion without changing its product intent.
---

# Improve UI

Use this skill to improve any existing website or interface: marketing, editorial, portfolio, ecommerce, documentation, dashboard, utility, form, page section or reusable component. Inspect the real page, component, styles, tokens and reachable states before editing. Preserve the site's intent, framework, design system, content and existing component patterns unless the user explicitly asks for a change.

## Ask build-defining questions first

Before making changes, ask the user concise, interactive multiple-choice questions (using your interactive question tool) for any build-defining preferences not already locked by the codebase—such as brand/accent color, typography/font pairing, and surface/theme direction. For each question, provide a clear `(Recommended)` option first and a custom-answer option so the user can type their own choice. Keep questions tightly focused on what directly shapes the build.

## Follow these rules

- Do inspect the actual route, component, styles, shared tokens and assets before changing them.
- Do identify the primary user task and primary action before styling.
- Do keep the composition minimal: include only elements that explain the product, support the task, establish hierarchy or provide a necessary action; remove decorative or redundant elements that compete with the focal point.
- Do reuse existing tokens, components, icons, spacing and responsive conventions.
- Do fix hierarchy, interaction, layout and accessibility before visual polish.
- Do make each section, component and visual treatment serve a named user task, state, relationship or content role.
- Do use real product content and real product states.
- Do preserve existing copy and facts unless copy changes are requested.
- Do check the changed surface at narrow, medium and wide viewports.
- Do check every applicable reachable state: default, hover, focus-visible, pressed, disabled, loading, empty, success and error.
- Do preserve semantic HTML, keyboard access, visible focus, readable contrast, non-color state cues and reduced-motion behavior.
- Do give the page a deliberate visual point of view: expressive type, a defined surface system, a product-specific visual motif and a composed focal area.
- Do treat typography and gradients as authored systems: assign type roles, balance headings, give gradients a material or spatial job, and define a separate mobile fallback.
- Do give any hero or opening section a designed relationship between its message, focal visual, primary action and supporting evidence when those elements exist; do not treat them as unrelated columns.
- Do use modern composition techniques when they fit the site: bento grids, editorial or asymmetric grids, layered depth, oversized type, image-led sections, interactive previews, scroll-linked reveals or tactile surfaces.
- Do make every custom component feel authored for the product while keeping shared tokens, interaction rules and accessibility behavior consistent.
- Do use one page-wide container contract, type system, radius family, border hierarchy and surface ladder; vary composition without changing the underlying grammar.
- Do treat monospace as an exception, not a default: use the site's primary reading or display type for UI, labels, headings, navigation and most data; introduce a mono face only when real code-like content or a clearly demonstrated personality benefit justifies it.
- Do use normal or medium weights for most text; use semibold only on H1 or H2 when the hierarchy needs it, and use bold only when the site's established personality is intentionally bold.
- Do add microinteractions to meaningful triggers: hover, press, focus, expand, filter, drag, submit, success, error or navigation.
- Do use CSS transitions or animation with an explicit property, trigger, duration, easing curve and reduced-motion fallback.
- Do use scroll-based animation when it clarifies the order, relationship or progression of a section; for multi-part explanations, choreograph the content as a readable sequence with a stable final state. Use [section-motion.md](section-motion.md).
- Do report the files changed, the states and viewports checked, and anything not checked.

- Do not invent testimonials, customers, logos, metrics, prices, addresses, capabilities or product data.
- Do not replace the product's design system with a new one.
- Do not add one-off values when an existing token or component can be reused.
- Do not make a component look finished by adding borders, gradients, shadows, cards or rounded corners to a weak layout.
- Do not make every item, card, row or control equally prominent.
- Do not add visual elements merely to fill space or make a section feel richer; if removing an element does not reduce understanding, trust or actionability, remove it.
- Do not use color alone to communicate status.
- Do not remove keyboard access, focus indicators, readable contrast or reduced-motion support for visual reasons.
- Do not create clipping, overlap or accidental horizontal scrolling.
- Do not use generic stock or generated imagery when it could represent any company in the category.
- Do not use monospace to signal "tech," "developer" or modernity by default, and do not spread it across a page once a small, intentional use would communicate the role.
- Do not use smooth blue/purple/pink blur gradients, gradient text, generic heavy sans typography or decorative mockups by default.
- Do not make the interface intentionally plain, static or “safe” when the brief and product allow expressive composition.
- Do not copy a reference site's branding, copy, layout measurements or signature effect. Borrow the interaction idea or composition principle only.
- Do not use a trend inventory as a design direction. Select a small set of techniques that reinforce one product story.
- Do not add microinteractions without a user trigger, visible result or state change.
- Do not use arbitrary spring physics, linear easing, infinite loops or scroll-jacking as decoration.
- Do not pin, scrub, hide or delay essential content just to imitate award-site spectacle; preserve normal document flow, reverse-scroll behavior, keyboard access and a useful no-JavaScript state.

## Mandatory workflow

1. Inspect the real surface and write down the primary task, primary action, current hierarchy, existing system and reachable states.
2. Preserve all required facts and content. Mark assumptions; never present assumptions as facts.
3. Fix the highest-impact issue first using this order: hierarchy and actions, interaction states, layout and responsive behavior, typography and readability, color and contrast, then surface polish.
4. Build or adjust the composition before tuning individual decoration. Keep one clear focal point and one clear primary action.
5. Add the modern craft layer: choose a visual motif, a distinctive composition, a surface/depth treatment and purposeful motion. Use the relevant reference below. Do not add all techniques at once.
6. Run the generated-look rejection test in [visual-quality.md](visual-quality.md). If three or more conditions match, revise before proceeding.
7. Verify the result in a real browser when available at `1440px`, `1024px`, `768px` and `390px` for page work. For component work, inspect the component in surrounding content and at the narrowest supported width.
8. Run the finish gate below. Report `GATE: PASS` only when all applicable checks were inspected and no fixable high-impact issue remains. Report `GATE: OPEN` when a known issue is intentionally deferred. Report `GATE: ERROR` when a required route, asset, state or browser inspection could not run.

For page-level work, define these decisions before markup: product and audience, primary action, hard facts, voice, type roles, semantic color roles, shape/radius roles, focal material and one purposeful motion behavior. Do not use “modern,” “clean,” “premium,” “futuristic” or “AI” as the decision itself. If the brief lacks product-specific facts, use the existing product evidence and state the smallest assumption.

For a section or reusable component, apply the same rules locally: identify its role, parent surface, sibling relationship, primary interaction and reachable states; choose one distinctive treatment that belongs to the site's system; then verify it at the narrowest supported width. Do not force a hero, bento grid, proof row, gradient or decorative media into a component that does not need it.

## Global visual prohibitions

- Never use decorative dots, circles, bullets, small marker shapes or pseudo-elements anywhere in the interface. This includes eyebrow markers, badge markers, status dots, feature separators, card labels and timeline points.
- Never use a colored dot as an icon. Use text, spacing, a divider or a meaningful icon instead.
- Never use Unicode glyphs as substitute icons when a familiar inline SVG can be used.
- Never use centered generic “Build faster with AI” hero copy with a purple-blue glow as a default pattern.
- Never make a hero from only gradients, abstract blobs, empty device frames or floating mini-cards.
- Never use the default hero recipe of left-aligned sans copy beside a focal visual trapped inside a glowing rounded rectangle when a more integrated composition is possible. A phone is only one example.
- Never use equal feature cards unless the content actually contains equal concepts.
- Never use logo clouds, fake proof, invented metrics or generic “trusted by” sections.
- Never add a badge, sparkle, pill, glass panel, gradient or animation only to fill empty space.
- Never use placeholder dashboard data that does not demonstrate the user's real task.
- Never give unrelated components different radius, color and shadow systems.
- Never animate every element or add scroll effects that do not reveal hierarchy or state.

Break a prohibition only when the existing brand, explicit brief or user task gives that pattern a specific job. State that job in the result report.

## Modern craft quality floor

Do not ship a page or prominent section that is only a centered heading, paragraph, buttons and a small screenshot. For a page-level or prominent section, include at least three of these when the content and medium support them:

- a large, legible product state or real visual artifact;
- a non-uniform composition such as a bento, editorial, asymmetric or overlapping grid;
- a distinctive type treatment with intentional measure, scale contrast or inline media;
- layered surfaces with clear depth, material or lighting logic;
- a responsive interaction or microinteraction tied to a real action;
- a scroll or entrance transition that reveals hierarchy without delaying access;
- a product-specific illustration, diagram, data visualization or interactive preview.

For a hero or opening section, include a compact proof/detail row below or beside the primary CTA when the site has concrete supporting facts. Use two to four short items such as a process step, source, result, feature, material, credential or capability. Do not fill this row with invented metrics, logos or testimonials.

Do not satisfy this floor with empty gradients, random blobs, fake logos, decorative dots, generic 3D objects or a pile of unrelated cards. On a task-focused surface, choose only the applicable techniques; do not force a marketing treatment onto a form, table, editor or workflow.

## Reference-study workflow

When the user provides screenshots or asks for current design references:

1. Inspect two to four references, including [Mobbin web patterns](https://mobbin.com/explore/web) when the surface is a product flow or web app.
2. Extract the reference's structure, focal object, type relationship, surface behavior, interaction and motion—not its brand identity.
3. Write a short comparison before coding: `borrow`, `adapt`, `reject`.
4. Combine at most two major reference patterns in one section. Keep the product's content and design system as the source of truth.
5. Verify that the result still works without the reference's logo, colors or exact composition.

Do not claim that a page is modern because it contains a bento grid, dark mode, glass, gradients or animation. Judge it by hierarchy, specificity, responsiveness, interaction quality and whether the visual language belongs to the product.

## Motion and microinteraction rules

- Do define each motion as `trigger → property → duration → easing → result` before implementing it.
- Do use transform and opacity for entrance and exit motion when possible; do not animate layout-heavy properties when a composited alternative communicates the same change.
- Do use a standard easing curve for utility motion and a custom cubic Bézier only when its overshoot or emphasis has a named purpose. Start with `cubic-bezier(0.2, 0, 0, 1)` for responsive UI movement or `cubic-bezier(0.4, 0, 0.2, 1)` for standard ease-in-out motion, then verify the result in context.
- Do keep hover and focus feedback fast, state transitions readable, and large section reveals subordinate to content access.
- Do preserve the end state after the motion; never animate an element away from the information the user needs.
- Do provide a `prefers-reduced-motion: reduce` path that removes parallax, large travel and nonessential looping while preserving state changes and hierarchy.
- Do use one or two choreographed moments per section, not an animation on every element.

- Do not make motion the only way to discover content.
- Do not use scroll-jacking, infinite decorative loops, delayed essential copy or motion that blocks keyboard or touch interaction.
- Do not use a cubic Bézier, spring or stagger merely because it looks “premium.” Name the relationship it clarifies.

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
| Consistency | Sections share container, type, radius, border and control rules | A section looks imported from another template or borders dominate content |
| Asset use | Media is specific, legible and subject-led | Generic image or empty device frame |
| Mobile | Content reflows without clipping or overlap | Desktop layout is squeezed into a phone |
| Accessibility | Names, focus, contrast, target size, state cues and motion are checked | A visual treatment removes a usable state |

## Reference routing

Read only the files relevant to the surface being changed. Treat their anti-patterns and decision rules as mandatory for that decision:

- [icons.md](icons.md) for icon and SVG rules.
- [buttons.md](buttons.md) for button hierarchy, dimensions and states.
- [typography.md](typography.md) for type roles, scale and readability.
- [test-cases.md](test-cases.md) for repeatable visual scenarios and expected outcomes when exercising this skill.
- [colors.md](colors.md) for semantic colors, contrast, themes and non-color cues.
- [gradient.md](gradient.md) for gradients, legibility and reduced motion.
- [spacing.md](spacing.md) for containers, gaps and responsive rhythm.
- [surfaces.md](surfaces.md) for cards, borders, radii, shadows and images.
- [visual-quality.md](visual-quality.md) for composition, heroes, dashboards and repeated cards.
- [bento-grids.md](bento-grids.md) for bento, editorial, asymmetric and overlapping grid composition.
- [fake-ui.md](fake-ui.md) for small believable product UI used as a visual artifact or feature illustration; use the `stageshow` skill for the full faux-product-demo workflow when that is the actual task.
- [badge.md](badge.md) for status, category and count badges.
- [severity.md](severity.md) for review severity, confidence, coverage and verdicts.
- [section-motion.md](section-motion.md) for scroll-linked section choreography, dense explanatory sections, responsive behavior and reduced-motion fallbacks.

## Result report

End with:

- `GATE: PASS`, `GATE: OPEN` or `GATE: ERROR`.
- The user-impact changes.
- The files or components changed.
- The viewport sizes and reachable states inspected.
- Any deferred issue, failed inspection or assumption.
