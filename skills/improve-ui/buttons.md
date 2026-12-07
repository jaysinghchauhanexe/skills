# Buttons

Use this reference when designing, reviewing or implementing buttons. Match the project's existing tokens and component conventions first, then use these rules to fill gaps and keep variants consistent.

## Choose the right button variant

Use one primary action per surface when possible. Order buttons by importance, not by the order they were implemented.

| Variant | Purpose | Typical treatment |
| --- | --- | --- |
| Primary | The main action that completes the page or dialog task | Solid brand background, high-contrast label and no competing primary nearby |
| Secondary | An important alternative or supporting action | Neutral or brand-tinted surface with a visible border |
| Tertiary | A lower-emphasis action that still needs button behavior | Minimal surface, usually text with a restrained hover treatment |
| Ghost | An action that belongs in a dense toolbar or low-emphasis region | Transparent background and no permanent border |
| Danger | Deletes, removes, revokes or otherwise causes destructive change | Destructive color with clear wording and confirmation when irreversible |
| Success | Confirms a completed or positive action when success color adds meaning | Success color used sparingly; never rely on color alone |
| Link | Navigates to another location or resource | Text link styling; use an anchor, not a button |
| Icon-only | A compact action represented clearly by a single icon | Square hit area, accessible name and tooltip when the meaning is not obvious |
| Split | Separates a primary action from related menu choices | Distinct primary and menu controls with independent keyboard behavior |
| Toggle | Turns a persistent option on or off | Pressed state, clear label and state change communicated without color alone |

Do not use a ghost button where a primary action needs emphasis. Do not use a button for navigation when an anchor is the correct semantic element.

## Variant hierarchy

Use a stable visual hierarchy across the system:

```text
Primary  >  Secondary  >  Tertiary  >  Ghost
Danger   >  neutral alternative when the action is destructive
```

Keep destructive actions visually distinct, but do not make every warning red. A danger button should describe the consequence in its label, such as `Delete project`, not just `Confirm`.

## Anti-slop decision test

Start with the action's consequence, not its visual variant. If an action navigates, use a link; if it changes a persistent setting, use a toggle or select; if it only labels a result, use text. Give one action the strongest treatment because it is the next best step, not because the screen needs a colorful object. More than one primary button is a product-flow signal: simplify the decision or split the task before styling both equally.

Avoid “button soup”: pills for every link, outlined controls beside filled controls, icon-plus-label on every action, and hover animations that make static controls look alive. A button should be identifiable by semantics, label, placement and consistent control grammar. Do not use gradients, glass or shadows to compensate for weak wording.

## Sizes and dimensions

Use the existing size scale when the project has one. Otherwise, start with these practical defaults and tune them to the surrounding typography.

| Size | Height | Horizontal padding | Label size | Typical use |
| --- | ---: | ---: | ---: | --- |
| Small | `32px` | `12px` | `14px` | Dense tables, compact toolbars and inline actions |
| Medium | `40px` | `16px` | `14px` or `16px` | Default form, page and dialog actions |
| Large | `48px` | `20px` | `16px` | Prominent landing-page or mobile actions |

Treat these as component dimensions, not a reason to shrink the hit area. Keep the interactive target at least `44px` where touch access matters, even if the visible control is smaller.

Use a consistent `line-height`, and let horizontal padding expand for longer labels. Avoid fixed widths unless the buttons are intentionally equal-width controls.

## Padding, spacing and alignment

- Center the label and icon optically, not only mathematically.
- Use `8px` as a reliable starting gap between an icon and its label.
- Use `8px` or `12px` between adjacent buttons depending on density. Use more space between unrelated action groups.
- Keep button groups aligned to a common baseline or edge.
- Put the primary action on the side that matches the product's established convention. In dialogs, keep the action order predictable and verify RTL behavior.
- For full-width mobile actions, stack buttons with a consistent vertical gap rather than compressing labels.

## Borders, radius and surfaces

Do not use a full pill radius by default. Match the radius to the product's surface language and use a smaller radius for compact controls than for a large panel. A landing-page CTA may be expressive, but it must still share geometry with inputs, menus and other controls.

Give state changes a stable base box. Keep border width, padding, label width and icon position constant across default, hover, focus-visible and pressed states. Transition color, background, shadow, transform or opacity instead of swapping an instantaneous border or shape.

Use the same radius family as inputs, menus and cards. A button should look like part of the same control system.

```css
.button {
  min-height: 40px;
  padding-inline: 16px;
  border: 1px solid transparent;
  border-radius: 8px;
  font: inherit;
  font-weight: 600;
  line-height: 1.25;
}

.button--primary {
  color: var(--button-primary-foreground);
  background: var(--button-primary-background);
  border-color: var(--button-primary-border, transparent);
}

.button--secondary {
  color: var(--button-secondary-foreground);
  background: var(--button-secondary-background);
  border-color: var(--button-secondary-border);
}

.button--ghost {
  color: var(--button-ghost-foreground);
  background: transparent;
  border-color: transparent;
}
```

Avoid using a border only on hover if it changes the button's size and shifts nearby content. Reserve shadows for hierarchy or elevation, not as a substitute for contrast.

## Icons in buttons

Use an icon only when it reinforces the label or is independently recognizable. Keep the icon and label in one flex row. If no icon library exists, create a small inline SVG for common actions such as arrows, chevrons, plus, check, close, search, menu or external link. Do not use Unicode symbols or decorative dots as substitutes; follow [icons.md](icons.md) for the custom SVG pattern.

```css
.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.button > svg {
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  color: currentColor;
}
```

Use leading icons for creation, navigation and add actions. Use trailing icons for external links, downloads and menus. Match icon stroke weight to the button label and read [icons.md](icons.md) for SVG, state and RTL rules.

Do not add a decorative icon when it competes with the label. Do not use an icon-only button without an accessible name.

## States

Every interactive button should have intentional styles for:

- Default
- Hover, for pointer devices
- Focus-visible, with a clear focus indicator
- Pressed or active, when the action has a persistent state
- Disabled, when the action is unavailable
- Loading, when the action is in progress
- Success or error feedback, when the result needs confirmation

Keep the button's width stable during loading. Replace the label with a spinner only when the action is obvious and the context remains clear; otherwise keep the label and add a progress indicator.

```css
.button:focus-visible {
  outline: 3px solid var(--focus-ring);
  outline-offset: 2px;
}

.button:disabled,
.button[aria-disabled="true"] {
  cursor: not-allowed;
  opacity: 0.55;
}

.button[aria-busy="true"] {
  cursor: progress;
}
```

Do not communicate disabled state through opacity alone if it makes the label unreadable. Do not remove focus outlines without providing an equally visible replacement.

Hover is feedback, not a required visual transformation. Keep layout stable, make focus visible without a mouse, and ensure disabled controls remain readable enough to understand why an action is unavailable. Loading should preserve the action's meaning and width; do not replace a useful label with an unexplained spinner.

Do not make buttons look like generated decoration: do not combine a gradient fill, glow shadow, excessive radius, floating icon and lift animation in one control. Choose one primary visual cue and one state cue.

## Danger buttons and confirmation

Use a danger variant for destructive actions. If the action is irreversible, require a confirmation step or provide a clear undo path. Keep the cancel action available and visually secondary.

```html
<button class="button button--danger" type="button" aria-describedby="delete-help">
  Delete project
</button>
<p id="delete-help">This permanently removes the project and its data.</p>
```

Avoid vague labels such as `OK`, `Yes` or `Confirm` when the consequence matters.

## Icon-only buttons

Give every icon-only button an accessible name. Use a square control with equal dimensions and enough touch area.

```html
<button class="button button--icon" type="button" aria-label="Close dialog">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" />
  </svg>
</button>
```

```css
.button--icon {
  width: 40px;
  min-height: 40px;
  padding: 0;
}
```

Do not expose duplicate text to screen readers when a visible label already provides the accessible name. Use `aria-hidden="true"` on decorative SVGs.

## Good and bad examples

Good. The hierarchy, semantics, spacing and state hooks are explicit.

```html
<div class="actions">
  <a class="button button--secondary" href="/settings">Cancel</a>
  <button class="button button--primary" type="submit">Save changes</button>
</div>
```

```css
.actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}
```

Bad. Two competing primary actions, a navigation action implemented as a button and inconsistent padding make the decision unclear.

```html
<button style="padding: 3px 41px; background: blue">Save</button>
<button style="padding: 14px 7px; background: blue">Cancel</button>
<button type="button" onclick="location.href='/settings'">Settings</button>
```

