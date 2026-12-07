# improve-ui

Improve an existing web interface's visual polish, usability and consistency while preserving its product intent and design system.

## When to use it

Use this skill when reviewing or improving an existing web page, component or product surface. It helps an agent prioritize changes across:

- visual hierarchy and primary actions
- layout, alignment and responsive behavior
- typography, spacing and readability
- color, contrast and semantic states
- buttons, badges, icons and surfaces
- accessibility and keyboard interaction
- visual composition and restrained polish

The skill is intended for improving an existing interface. It does not replace the project's established product intent, component patterns or design system.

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
- [`badge.md`](badge.md) — status, category and count badges
- [`severity.md`](severity.md) — review severity, confidence and verdict reporting

## Design principles

- Fix hierarchy, usability and layout before adding surface polish.
- Reuse existing tokens, components, icons and interaction patterns.
- Do not use decorative dots, circles or marker shapes as UI decoration.
- Account for focus, disabled, loading, empty, success and error states when applicable.
- Preserve keyboard access, readable contrast, non-color state cues and reduced-motion behavior.
- Check narrow, medium and wide layouts before finishing.
