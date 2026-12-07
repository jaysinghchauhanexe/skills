# Reporting

Use this format when `improve-ui` produces a standalone UI review. If another skill orchestrates the work, that skill's reporting rules replace this file.

## Report anti-slop findings as user impact

Do not report “looks AI-generated” as a taste judgment. Name the observable cause and consequence: repeated equal-weight cards hide the primary task; decorative badges add scan noise; a gradient makes focus contrast unstable; vague copy prevents the user from predicting the result. Only call a visual pattern a finding when it affects comprehension, hierarchy, trust, consistency or accessibility. Include the removal test or comparison that supports the finding when relevant.

## Severity

Choose the highest level that fits. If the evidence sits between two levels, choose the higher one.

| Level | Meaning | Example |
| --- | --- | --- |
| `HIGH` | Blocks the primary task, creates a serious accessibility failure or makes a key state unusable | Keyboard users cannot reach the primary action; focus is trapped with no exit; an error is invisible to assistive technology |
| `MEDIUM` | Creates a real behavior defect, repeated inconsistency or meaningful loss of clarity without fully blocking the task | The active icon state is indistinguishable; a responsive layout clips controls; focus styling disappears on one surface |
| `LOW` | Isolated visual polish with no meaningful behavioral or accessibility impact | One icon is 2px misaligned; one card has a small spacing inconsistency |

## Confidence

Tag every finding as `Confirmed` or `Likely`.

- `Confirmed` means the issue was seen in code, rendered output or a reproducible interaction.
- `Likely` means the issue was inferred from a pattern but not verified in the rendered interface or interaction.

Never present a `Likely` finding as `Confirmed`.

## Format

1. Open with one summary line: `N findings: X HIGH, Y MEDIUM, Z LOW`.
2. Group findings under the UI principle each one violates, ordered by severity from highest to lowest.
3. Use one row per root cause, listing every affected location in that row.

| Severity | Confidence | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- |

- **Location**: Use `path/to/file:line`. Separate multiple locations with commas. For screenshot-only findings, name the screen and element.
- **Before / After**: Show the actual code, token or value. Keep each to one line. Use `—` when no code change is applicable.
- **Why**: Name the violated principle and explain the concrete user impact.

Do not split one root cause into multiple rows. Do not list the same issue under multiple principles.

## Coverage

After the findings table, list what was inspected and what was not. Include files, screens, viewport sizes and reachable states such as default, hover, focus, disabled, loading, empty, success and error.

Anything not inspected is unreviewed, not clean.

## Verdict

End with exactly one line:

- `Block` when any `HIGH` finding remains.
- `Approve` when no `HIGH` finding remains. Keep remaining `MEDIUM` and `LOW` findings in the table as follow-up work.

Never `Approve` an area listed as not inspected.

With nothing to report, write `No actionable findings` and state what was verified before the verdict.

Do not pad the report with praise or restate the implementation.

