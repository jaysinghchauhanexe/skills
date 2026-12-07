# Reusable agent skills

A small, focused collection of reusable skills for Codex and other compatible coding agents.

## Available skills

### `improve-ui`

Improve an existing web interface's visual polish, usability and consistency while preserving its product intent and design system.

Use this skill when an agent needs to review or improve a real interface across hierarchy, layout, typography, color, accessibility, responsive behavior and interaction states. It also includes guidance for avoiding decorative UI patterns that reduce clarity, such as meaningless dots and excessive surface decoration.

### `improve-dashboard-ui`

Design or improve dashboards with a modern minimal system — a tinted page ground, large-radius pale cards on one bento grid, one restrained accent family, pill status badges and evenly spaced controls — while preserving the product's information architecture, data and reachable actions.

The skill ships only dashboard material: a token stylesheet and starter page (`assets/dashboard.css`, `assets/dashboard-starter.html`), eight `im-` components (button, KPI stat, area chart, bars, tabs, search, progress, avatar), real-icon support, and a screenshot script for verification. Its references cover:

- the dashboard system: surfaces, accent steps, the spacing scale and the even-spacing button contract
- bento layout, sidebar anatomy and responsive collapse
- data surfaces: KPI cards, charts, tables, badges and number-consistency rules
- state-only motion (no scroll choreography, no animated counters)
- a finish gate with measurable alignment checks (button padding parity, icon centring, gutter uniformity)

## Install

Install the collection from GitHub with the `skills` CLI:

```bash
npx skills add jaysinghchauhanexe/skills
```

To install only this skill:

```bash
npx skills add jaysinghchauhanexe/skills --skill improve-ui
```

To install the dashboard skill:

```bash
npx skills add jaysinghchauhanexe/skills --skill improve-dashboard-ui
```

## Repository structure

```text
.
├── AGENTS.md
├── README.md
└── skills/
    ├── improve-ui/
    │   ├── SKILL.md
    │   ├── agents/openai.yaml
    │   └── *.md                 # focused design references
    └── improve-dashboard-ui/
        ├── SKILL.md
        ├── agents/openai.yaml
        ├── references/          # dashboard system, layout, data, motion, gate, icons
        ├── assets/              # dashboard.css, starter, im-* components, icons
        └── scripts/             # shoot.mjs (screenshots), icons.mjs (icon fetching)
```

Each installable skill lives in `skills/<skill-name>/` and must contain a `SKILL.md` entry point. Supporting references should stay inside the skill directory and be linked from `SKILL.md` when they are needed for a particular task.

## Adding a skill

Create a lowercase, hyphenated directory under `skills/`, add valid YAML frontmatter to `SKILL.md`, and keep the skill focused on one reusable job. See [`AGENTS.md`](AGENTS.md) for the authoring and verification requirements.

## License

Add the repository's chosen open-source license before publishing if you want others to reuse, modify or redistribute these skills under explicit terms.
