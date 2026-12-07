# Section motion

Use this reference when a section contains several related explanations, steps, features, states or visual details that should unfold as the user scrolls. Scroll-based motion should make the section's structure easier to understand, not turn reading into a performance.

## Choose a scroll relationship

Start with the section's reading problem, then choose one relationship:

| Reading problem | Useful relationship | Typical treatment |
| --- | --- | --- |
| Several items need a clear order | Sequence | Reveal the heading, then the supporting items in reading order |
| Copy and a visual explain each other | Pairing | Keep one side stable while the related detail enters or changes |
| A long explanation needs orientation | Progression | Update a quiet index, divider or active heading as the user moves |
| One concept has multiple layers | Unfolding | Expose the next layer as the previous one becomes understood |
| A dense section needs an overview | Transformation | Let one real product visual change state while nearby copy explains it |

Do not use scroll motion merely because the section has empty space. If the content is already easy to scan, keep the section static or use one small entrance transition.

## Choreograph dense explanatory sections

For sections with multiple explanations, design a readable sequence before choosing animation values:

1. Establish the section title, short premise and first meaningful visual immediately.
2. Group related explanations into two to five steps, panels or beats with explicit order in the markup.
3. Keep the current explanation visually primary; subordinate previous and upcoming items with opacity, scale or surface contrast rather than hiding their existence.
4. Tie each motion to a real scroll threshold or section entry, and let the user move backward and forward without losing context.
5. End with the complete section visible and usable. The final state must not depend on reaching one exact pixel position.

Prefer a sticky visual with changing adjacent copy only when the visual genuinely represents all of the steps. Prefer a normal document flow when each item needs independent reading, selection, linking or keyboard access.

## Define the motion contract

Before implementation, write every effect as:

```text
scroll relationship → property → range/duration → easing → semantic result
```

Good candidates are `opacity`, `transform`, `clip-path` for a nonessential reveal, and a progress or active-state treatment. Keep layout, content order and hit targets stable. Use the existing motion tokens when the product has them; otherwise start with short entrance motion around `180–420ms`, section-scale transitions around `400–700ms`, and an ease-out curve such as `cubic-bezier(0.2, 0, 0, 1)`.

Scroll-linked motion may be continuous, but it should have a small number of meaningful states. Avoid tying every pixel of scroll to a large visual change, especially on touch devices where scroll velocity is unpredictable.

## Awwwards-style energy, without the traps

Borrow the sense of pacing, contrast and reveal from polished editorial sites, not their branding or spectacle. A strong section can use an oversized heading, a deliberate pause, a pinned subject, or a layered transition when each reinforces the product story. Keep the following intact:

- reading order in the DOM;
- visible headings and landmarks;
- keyboard and touch access to every control;
- a way to understand the section without waiting for animation;
- the same container, type, surface and radius grammar as the rest of the page.

Do not use scroll-jacking, full-screen snap traps, long blank pinning, horizontal scrolling without a clear task, cursor-dependent effects, or motion that makes the user wait for essential copy. Do not hide the only explanation inside a transition or use a pinned section to inflate page length.

## Responsive and accessibility requirements

- On narrow screens, prefer normal flow, shorter travel and fewer simultaneous reveals. A sticky visual should become a normal block when pinning would reduce reading space or cause overflow.
- Keep the section useful when JavaScript fails or an observer is unavailable. The resting CSS state must show the content in a sensible order.
- Respect `prefers-reduced-motion: reduce`: remove parallax, pinning, large travel, scrubbed transforms and decorative sequencing; preserve content, active states and a minimal opacity-free state change where needed.
- Check focus, anchor links, back navigation, screen-reader order, touch scrolling and dynamic-height content. Do not change a focused element's position unexpectedly.
- Test slow and fast scroll, reverse scroll, refresh midway through the section, viewport resize and the smallest supported width.

## Review questions

Before keeping a scroll treatment, answer:

1. What relationship does the motion reveal that static layout does not?
2. Can a user skim the whole section without waiting or guessing?
3. Is the current item clear without relying on color or motion alone?
4. Does the effect remain coherent when the user reverses direction or has reduced motion enabled?
5. Is the section shorter, clearer or more memorable because of the motion?

If the answer to the last question is no, remove the effect.
