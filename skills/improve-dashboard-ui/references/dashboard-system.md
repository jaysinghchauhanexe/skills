# Dashboard system

The visual grammar: one tinted ground, pale large-radius cards, one accent family at three
strengths, one spacing scale, one radius family. Tokens live in `assets/dashboard.css` (`--im-*`);
this reference explains the decisions so they survive being ported into another framework.

## Surface ladder

```text
page ground (tinted) → card (white, 24px radius) → inset row / hover (surface-2)
```

- Light theme: ground is a tinted grey carrying the accent hue (`#f2f3f0` under a green accent,
  warm grey under coral, cool grey under blue) — never pure white, or cards have nothing to sit on.
- Cards: white, 1px hairline border at 8% ink, radius 24px (16px for small panels inside a card's
  flow is avoided; nesting is avoided instead). Shadow: none, or `0 1px 2px rgb(20 24 20 / .05)` —
  never border + strong shadow + large radius stacked on one surface.
- Dark theme: ground steps down (`#141613` → `#1e211e` → `#262a26`), same radii, accent lightens.
- Keep card surfaces uniform within the active theme: do not invert a single KPI or summary card
  into a solid black block on a light theme.

## Accent family

Pick one hue and derive three steps; everything coloured comes from them:

| step | use | derivation |
|---|---|---|
| strong | primary button, main chart series, latest bar | the hue at full strength, dark enough for white text (≥4.5:1) |
| tint (~13%) | icon chips, badge fills, progress track | strong mixed 13% into the surface |
| pale (~34%) | comparison bars, secondary series | strong mixed 34% into the surface |

Semantic colours (ok/warn/bad/info) sit beside the accent for status only, always with a word
attached. Charts never introduce a second hue family; a comparison series is the pale step or a
neutral grey (`#d8dcd4`-ish), not another rainbow colour.

## Spacing: one scale, owned by layout

4pt scale: 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40. Three layout tokens carry it:

- `--im-pad` — card padding, identical on all four sides (20px, 24px wide screens, 16px phone).
- `--im-gap` — grid gutter on both axes (16px, 20px wide). Cards never carry margins; the grid's
  `gap` is the only space between them.
- `--im-page-pad` — main column padding, identical on all sides (24–28px).

Every card in a view must share the exact same `--im-pad`, and every row and column in the bento
grid must share the exact same `--im-gap`. Inside a card, stack with one `gap` rhythm (title block,
then content, 16px between groups). If any distance looks off, it is because two different values
were used — fix the token, not the element.

## Controls: even spacing by construction

Buttons fail in dashboards by uneven internal spacing: a manually padded icon, a margin on one
button, a label nudged with line-height. The contract removes every manual decision:

```css
.im-btn {
  display: inline-flex; align-items: center; justify-content: center;
  gap: 8px;                 /* icon-to-label: one token, same in every button */
  height: 40px;             /* sm: 36px — one height per size class */
  padding: 0 18px;          /* symmetric: left padding equals right padding */
  line-height: 1;           /* label optically centred in the fixed height */
}
.im-btn svg { flex: none; width: 16px; height: 16px; }  /* fixed box, display block */
```

Rules that follow from it:

- No margins on buttons, icons or labels — ever. Rows space with the parent's `gap` (8–12px).
- No per-button padding overrides. A button that "needs more room" gets the next size class.
- All buttons in a row (header actions, form footer, card tools) use the same size class, so
  heights match by construction rather than by inspection.
- Icon-only buttons are fixed squares (40px, 36px small) with the glyph centred by flex.
- The same contract applies to badges (26px, padding 0 11px), tabs (30px in a padded track),
  nav items (40px row, icon 18px, gap 12px) and search fields (40px, icon inset 12px, text
  padding-left 36px). One height ladder: 26 badge, 30 tab, 36 small control, 40 control/KPI chip.

Verification is numeric — the gate measures padding parity and centre alignment in the browser.
"Looks centred" is how the uneven-button bug shipped.

## Cards and their heads

- One padding token, one radius, title 15px/600, subtitle 13px muted directly under it.
- Tools live top-right in the head row: segmented tabs, a period select, one icon button.
  Everything else (export, create) belongs in the page header's action row.
- A card's content list rows divide with hairlines; related rows are never individually carded.

## Typography

One sans (the product's, or Inter/system). Page title 24/30 semibold, letter-spacing −0.02em;
card title 15/20 semibold; KPI value 28/32 semibold with tabular figures; labels 13px muted,
500 weight; body 14/20; secondary text 13px muted; axis and table-header text 12.5–13px muted.
Weights used: 400 body, 500 labels/controls, 600 titles/values. Bold (700) has no dashboard role.
Monospace only for genuine identifiers (MLS ids, order numbers) if the product already uses it there.

## Sidebar and navigation

The sidebar sits on the page ground — transparent, no filled rail, no hard vertical border.
Items are 40px rows: 18px icon, 14px label at 12px gap, radius 12px. The current item is one
white pill with a whisper shadow; hover is `surface-2`. Group labels, when needed, are 12.5px
muted text with 16px above them — never a divider with a dot. On a phone the sidebar becomes a
top block with wrapping items; the active pill still marks where you are.
