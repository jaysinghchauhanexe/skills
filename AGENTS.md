# AGENTS.md

This is the single source of guidance for agents working in this repository. It is a public collection of reusable skills for product interfaces, with each installable skill living in its own directory under `skills/`.

The collection ships through `npx skills add jaysinghchauhanexe/skills`. The current skills are `improve-ui`, which helps agents improve an existing web interface's visual polish, usability, consistency and accessibility while preserving the target project's intent and design system, and `improve-dashboard-ui`, which owns dashboard-specific guidance (tinted-ground bento system, `im-` components, data surfaces and its finish gate).

## Before you finish

Before completing a change, verify the following:

- Every changed skill has valid YAML frontmatter, and its `name` matches its directory name.
- Every relative link in `SKILL.md`, `README.md` and supporting references points to an existing file.
- New scripts or assets are necessary, have a clear purpose and are tested with realistic input.
- Public documentation contains no private paths, credentials, machine-specific assumptions or unrelated instructions.
- Root documentation lists every installable skill and uses the correct installation command.
- The final diff contains only changes needed for the requested task.

There is currently no repository-local lint command. If a validator is available in the working environment, run it against the changed skill folder. If a check fails because the rule is correct, fix the skill or documentation; if the check exposes a missing convention, add the check before adding more prose.

## One rule, one skill

Keep each rule with the skill that owns it. `improve-ui` owns its interface-improvement guidance and links to focused references for icons, buttons, typography, colors, gradients, spacing, surfaces, visual quality, badges and severity reporting. `improve-dashboard-ui` owns the dashboard system, layout, data surfaces and gate; do not copy its rules into `improve-ui` — link or name the skill instead.

Do not copy a reference's full guidance into `SKILL.md` or into another skill. Link to the relevant file at the point where the guidance is needed. If a future skill needs a rule already owned by `improve-ui`, name the related skill or reference instead of creating a conflicting duplicate.

## What the improve-ui entry file says

`skills/improve-ui/SKILL.md` should remain the operational entry point. It should:

- explain what the skill does in its opening lines;
- tell agents to inspect the real surface and match the target project's existing system;
- state the non-obvious global constraint against decorative dots and marker shapes;
- route detailed decisions to only the relevant supporting references;
- prioritize hierarchy, interaction, layout, accessibility and responsive behavior before polish;
- require a concise verification and result report.

The skill's `README.md` is public-facing documentation. Keep it useful for someone discovering or installing the skill, but do not turn it into a second copy of the operational instructions.

## How the prose reads

- Describe the outcome and decision criteria, not generic design advice.
- Match the target project's framework, tokens, components and visual language; do not impose a new design system.
- Use prescriptive language for real requirements and qualify heuristics with their context.
- Prefer headings that state the point, such as `Prioritize changes that users feel`.
- Keep descriptions concise and focused on what the skill does and when it applies.
- Remove sentences that do not change an agent's decision, establish a repository fact or define a meaningful constraint.

## Contribution boundaries

Make the smallest change that satisfies the request. Preserve existing user work, avoid unrelated rewrites and ask before making destructive or broad repository changes.
