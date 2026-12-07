# Bento and editorial grids

Use this reference when a page needs a composed, contemporary layout rather than a uniform card grid.

## Rules

- Do define one hero cell, one supporting proof cell and one or more secondary cells before writing CSS.
- Do give each cell one job: show a product state, explain a capability, prove an outcome, expose data or provide an action.
- Do vary cell size only when content importance or interaction priority justifies it.
- Do align the grid to the page's main container and keep a consistent gutter system.
- Do let the focal cell carry the strongest contrast, media scale or motion.
- Do use one shared surface family with controlled variations in tone, border, radius and depth.
- Do use one quiet default border token for the grid and one stronger token only for hover, focus-visible or selected states.
- Do transition border color, opacity, surface color and shadow together when a tile changes state; do not flash between unrelated outlines.
- Do make the grid collapse into a reading order that remains understandable without spatial placement.
- Do make the smallest tile useful at its actual mobile width; do not shrink a desktop tile until its copy becomes unreadable.
- Do use overlapping or offset elements only when the overlap communicates a relationship or creates a clear focal composition.
- Do inspect the grid at desktop, tablet and phone widths; change the composition at breakpoints instead of only reducing dimensions.

## Do not

- Do not create a grid of equal cards when the content has unequal importance.
- Do not exceed the number of cells the content can support; remove cells before shrinking them.
- Do not fill empty cells with fake statistics, logos, badges or decorative shapes.
- Do not give every cell its own color, gradient, radius, shadow and animation.
- Do not use bright full-opacity borders as the default treatment for every cell.
- Do not make the grid the only hierarchy; the page still needs a clear heading, focal point and primary action.
- Do not let an image, phone, chart or fake UI become a tiny thumbnail inside a large empty tile.
- Do not use CSS masonry or absolute positioning if it breaks keyboard order, responsive reading order or content height.

## Minimum composition check

Before keeping the grid, identify the hero cell, the next cell users should inspect, the primary action and the mobile order. If any answer is unclear, simplify the grid.
