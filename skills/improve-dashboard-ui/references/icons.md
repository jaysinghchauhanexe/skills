# Icons in dashboards

Icons orient; they never decorate a number that already says the thing, and never impersonate a
brand.

- **UI glyphs** (nav, buttons, KPI chips, search, overflow): one line set, stroke style, in
  `currentColor`. Sizes by role: 16px in buttons and search fields, 18px in nav items and KPI
  chips, 14px inside badges and deltas. Fixed square boxes (`flex:none`), centred by flex — the
  same even-spacing contract as buttons; an icon never carries margins.
- **Brand and file icons** (integrations, payment methods, document types): the real mark in its
  own colours, fetched as a local SVG by `scripts/icons.mjs` (sets and licences are recorded in
  `assets/icons/index.json`). Never draw a look-alike, never set a letter in a circle where a real
  mark exists, never tint a colour logo to mono unless the set itself is mono.
- **People:** real photos or initials (`im-avatar`); never stock faces, never a generic person
  glyph beside a real name.
- **Never:** emoji as iconography, decorative dots/circles as bullets, hatched or textured fills
  behind glyphs, or an icon whose meaning the adjacent word doesn't already give. If removing the
  icon loses nothing, remove it — most KPI chips survive that test only because they anchor the
  row's scan pattern, and they stay `aria-hidden`.

Fetch new marks with `node scripts/icons.mjs fetch <set>:<name> --out assets/icons` from the
skill's scripts folder; the page reads the written files and nothing fetches at runtime.
