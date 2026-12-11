# Design-token migration plan

## Authority decision

`src/pages/Home.jsx` and `src/lib/ribbonMath.js` define the original Three.js scroll experience. `src/styles/vante.css` names itself “Vante Scroll Portfolio Hero + Unified Inner Portfolio System” and has an explicit “Inner Pages Vante Alignment” section. The route markup imports that stylesheet globally after the reconstruction and modern-pass layers. This makes the existing Vante stage and its current final computed palette/type the visual authority for shared website chrome and inner routes. The EPK remains a separately designed print artifact; its fixed A4 geometry and embedded font/palette are intentional exceptions.

## Baseline

Before any style edits, capture screenshots at 1440×900 and 390×844 for the home ribbon and all six website routes. Capture the home ribbon at its opening and settled-grid states. Use identical viewport, browser, reduced-motion preference, route, and scroll state after migration. The current branch is `work/asset-intake-and-audit`, HEAD `a718161d8795f2f6c28e57f7737622b6648d4506`.

## Planned migration sequence

1. Inventory all CSS custom-property declarations and references, literal color values, breakpoints, motion declarations, responsive and reduced-motion rules. Map route components and shared controls to their styles and token references.
2. Establish one canonical source for foundational site tokens in `tokens.css`, using the actual final computed values on the unchanged branch. Preserve Vante palette/type and the currently effective layout values. Keep component-local properties and motion-library-specific parameters where they serve distinct purposes.
3. Remove only duplicate foundational root declarations after their final values exist in the canonical source. Do not change component selectors, dimensions, hover behavior, ribbon math, route markup, or EPK print rules in this pass.
4. Extend Guardian to reject duplicate foundational root declarations outside `tokens.css`, unknown/unapproved literal colors in application CSS, and missing reduced-motion coverage for registered animated behaviors. Record current literal exceptions explicitly rather than weakening detection.
5. Run unit/build, Guardian, motion, responsive, and ribbon-state checks. Compare before/after screenshots at matched conditions. If any shared style or ribbon rendering changes unexpectedly, revert that part before completing.

## Non-goals

No replacement design system, dashboard redesign, production authentication, audience storage, Spotify synchronization, production publishing, EPK redesign, merge, or deployment. Do not remove unused/component-local tokens until references and owning behavior are verified. Keep unresolved exceptions documented.
