# improve-ui

Improve any existing website or interface's visual polish, usability and consistency while preserving its site intent and design system.

## When to use it

Use this skill when reviewing or improving any existing website, page, section, component or product surface. It applies to marketing, editorial, portfolio, ecommerce, documentation, dashboards, utilities, forms and workflows. It helps an agent prioritize changes across:

- visual hierarchy and primary actions
- layout, alignment and responsive behavior
- typography, spacing and readability
- color, contrast and semantic states
- buttons, badges, icons and surfaces
- accessibility and keyboard interaction
- visual composition and restrained polish
- purposeful scroll-based section choreography
- restrained, purposeful typography choices
- minimal compositions with clear focal hierarchy

The skill is intended for improving an existing interface. It does not replace the project's established product intent, component patterns or design system.

It is deliberately skeptical of interchangeable “AI-slop” patterns: repeated pills, decorative dots, gradient washes, glass cards, vague marketing copy and equal-weight component grids. It does not ban a visual treatment when the product gives it a clear job; it asks the agent to prove that job in context.

## Install

Install it from the collection with:

```bash
npx skills add jaysinghchauhanexe/skills --skill improve-ui
```

## Contents

- [`SKILL.md`](SKILL.md) — the main agent instructions
- [`agents/openai.yaml`](agents/openai.yaml) — optional display metadata
- [`icons.md`](icons.md) — icon and SVG guidance
- [`buttons.md`](buttons.md) — button hierarchy and interaction states
- [`typography.md`](typography.md) — type scale and readable hierarchy
- [`colors.md`](colors.md) — semantic colors, contrast and themes
- [`gradient.md`](gradient.md) — gradients and legibility
- [`spacing.md`](spacing.md) — spacing rhythm and responsive layout
- [`surfaces.md`](surfaces.md) — cards, borders, shadows and optical alignment
- [`visual-quality.md`](visual-quality.md) — composition and visual-quality review
- [`bento-grids.md`](bento-grids.md) — bento, editorial, asymmetric and overlapping grids
- [`fake-ui.md`](fake-ui.md) — small believable product UI artifacts and previews
- [`badge.md`](badge.md) — status, category and count badges
- [`severity.md`](severity.md) — review severity, confidence and verdict reporting
- [`section-motion.md`](section-motion.md) — scroll-linked choreography for sections with multiple explanations
- [`test-cases.md`](test-cases.md) — repeatable visual scenarios for evaluating rendered output

## Operating rules

For the exact workflow, prohibitions and finish gate, use [`SKILL.md`](SKILL.md).

- Do inspect the real surface and existing design system before editing.
- Do fix hierarchy, actions, interaction states, layout and accessibility before polish.
- Do reuse existing tokens, components, icons and interaction patterns.
- Do give the page a deliberate visual point of view with expressive type, a surface system, a product-specific motif and a composed focal area.
- Do use bento/editorial composition, layered depth, oversized type, image-led sections, interactive previews and purposeful microinteractions when they fit the product.
- Do define motion as a trigger, property, duration, easing curve and result; provide a reduced-motion path.
- Do keep monospace opt-in and narrowly scoped; use it only for genuine code-like content or a clearly demonstrated personality role.
- Do keep compositions minimal and remove elements that do not explain, support, orient, prove or provide necessary feedback.
- Do use normal or medium for most text; use semibold only for H1/H2 when needed, and bold only for an intentionally bold brand personality.
- Do use [test-cases.md](test-cases.md) to exercise the skill against repeatable visual scenarios and compare rendered results.
- Do use scroll-based motion when it clarifies sequence, pairing, progression or unfolding; for dense explanatory sections, make the reading order explicit and keep a useful resting state.
- Do research typography and gradients as systems: assign type roles, balance headings, give gradients a material or spatial job, and define mobile fallbacks.
- Do choose typography deliberately: pair a characterful headline face with a quiet body/UI face or use one family with a demonstrated range; define the scale, weights and spacing.
- Do use real subject matter, media or believable fake UI when the page needs a visual artifact; do not use a tilted black phone, smooth blue glow or default pill CTA as a substitute for art direction.
- Do integrate the hero or opening visual with the page composition and add a concise proof/detail row when real supporting facts exist.
- Do transition borders, surfaces and shadows between component states; do not change them instantaneously.
- Do use quiet default borders and reserve bright borders for focus, selected or active states.
- Do use a wider container for visual or content-rich pages when the focal media or grid needs it, while keeping text measures readable.
- Do study two to four current references, including Mobbin for product flows, and borrow structure or interaction—not branding or exact layouts.
- Do verify applicable viewports and reachable states.
- Do report what was checked and use `GATE: PASS`, `GATE: OPEN` or `GATE: ERROR`.
- For a component or section, apply the rules locally to its role, parent surface, sibling relationship, interaction states and narrowest supported width; do not force page-level hero patterns into it.
- Do not invent product facts or use decorative dots, circles or marker shapes.
- Do not ship a page that is only centered copy, buttons and a small screenshot when the product supports richer composition.
- Do not stack trends, add motion without a trigger, or copy a reference site's identity.
- Do not use scroll-jacking, long blank pinning, hidden essential copy, or effects that fail on reverse scroll, touch, keyboard navigation or reduced motion.
- Do not use smooth blue/purple/pink blur gradients, gradient text, generic heavy sans typography or device mockups by default.
- Do not use monospace across the interface as a shortcut for technicality, modernity or personality.
- Do not use extra objects, labels, decorative treatments or bold text to fill space or compensate for weak hierarchy.
- Do not use a generic left-copy/right-visual hero, a focal asset trapped in a glowing rounded panel, or a CTA with no nearby site-specific proof when proof exists.
- Do not use high-contrast borders on every card, tile or section, or force every page into a narrow 1120px container.
- Do not add visual treatments without a clear task, state, relationship or content role.

## Research anchors

The guidance is informed by established design-system and accessibility practice: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Material typography](https://m3.material.io/styles/typography/applying-type), [Bruvora's anti-slop typography guide](https://www.bruvora.com/blog/stop-ai-slop-typography), [MDN text wrapping](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap), [Mobbin web patterns](https://mobbin.com/explore/web), [Material motion and easing](https://m1.material.io/motion/duration-easing.html), [Material cards and elevation](https://m2.material.io/go/design-cards/), [MDN reduced-motion guidance](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility), and [Studio 2am's gradient-background article](https://studio2am.co/blogs/news/gradient-background-design-for-landing-pages-that-dont-look-ai-generated). These are decision anchors, not templates to reproduce.
