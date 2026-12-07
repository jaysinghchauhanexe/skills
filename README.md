# Reusable agent skills

A small, focused collection of reusable skills for Codex and other compatible coding agents.

## Available skills

### `improve-ui`

Improve an existing web interface's visual polish, usability and consistency while preserving its product intent and design system.

Use this skill when an agent needs to review or improve a real interface across hierarchy, layout, typography, color, accessibility, responsive behavior and interaction states. It also includes guidance for avoiding decorative UI patterns that reduce clarity, such as meaningless dots and excessive surface decoration.

The skill includes focused references for:

- buttons, badges and icons
- colors, gradients and surfaces
- spacing and typography
- restrained, purposeful typography choices
- minimal compositions with clear focal hierarchy
- repeatable visual test cases for skill evaluation
- visual composition and quality review
- scroll-linked section choreography
- severity, confidence and review reporting

## Install

Install the collection from GitHub with the `skills` CLI:

```bash
npx skills add jaysinghchauhanexe/skills
```

To install only this skill:

```bash
npx skills add jaysinghchauhanexe/skills --skill improve-ui
```

## Repository structure

```text
.
├── AGENTS.md
├── README.md
└── skills/
    └── improve-ui/
        ├── SKILL.md
        ├── agents/openai.yaml
        └── *.md                 # focused design references
```

Each installable skill lives in `skills/<skill-name>/` and must contain a `SKILL.md` entry point. Supporting references should stay inside the skill directory and be linked from `SKILL.md` when they are needed for a particular task.

## Adding a skill

Create a lowercase, hyphenated directory under `skills/`, add valid YAML frontmatter to `SKILL.md`, and keep the skill focused on one reusable job. See [`AGENTS.md`](AGENTS.md) for the authoring and verification requirements.

## License

Add the repository's chosen open-source license before publishing if you want others to reuse, modify or redistribute these skills under explicit terms.
