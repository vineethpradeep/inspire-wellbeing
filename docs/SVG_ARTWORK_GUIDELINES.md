# SVG artwork guidelines

## What exists

| Asset | Type | Used in | Motion |
|---|---|---|---|
| `components/artwork/BotanicalArtwork` | Inline line drawing | Desktop menu feature card; home Future Generations section (from 992px) | Draws once |
| `components/artwork/SoundRings` | Inline concentric rings | Home process section | Breathes once |
| `components/ui/MenuIcon` | CSS bars | Phone menu button | Bars to cross |
| `components/ui/Icon` | Inline icons, 24px grid, 1.4 stroke | Everywhere | Rotates in menus |
| `public/assets/images/*.svg` | Illustrations (14, 5 in use) | Where no photograph is used | Moved by their containers |

All were made for this project. None comes from the template or an artwork library.

## Shapes and masks
The Auravell template uses **no SVG clip paths or masks** on the pages inspected. Its image
shapes are CSS: 8px and 16px corners, a capsule (500px radius), circles and one corner pattern
(`8px 8px 8px 148px`) on a blog author picture; timetable pictures wipe in with
`clip-path: inset()`. This project uses `MediaFrame`
(`shape="soft" | "rounded" | "capsule" | "circle"`) and the same wipe. Do not add masks the
design does not have.

## Rules
- Colour with `currentColor` and set the colour from a token on the parent.
- Decorative artwork: `aria-hidden="true"`, `focusable="false"`, no pointer events, never
  behind small text at a strength that lowers contrast.
- Meaningful artwork: provide alternative text where it is used.
- Use sparingly: at most one moving artwork in view.
- Animate only through `components/artwork/Artwork.module.css`, which respects reduced motion.
- Give any `id` (gradient, clip path, mask) a unique value, for example with `useId`.
- One drawing style: thin rounded strokes for line work, flat shapes for illustrations.

## Adding third-party SVG
1. Check the individual licence permits commercial use; record it in
   [ASSET_ATTRIBUTION](ASSET_ATTRIBUTION.md) before use.
2. Remove `<script>`, `on…` attributes, `foreignObject`, embedded rasters and external
   `href` or CSS `url()` references. Read the file; do not trust an optimiser to do this.
3. Optimise with SVGO, keeping `viewBox` and any referenced IDs.
4. Prefer loading it as an image. Inline it only after review.

Check on 29 November 2026: the files in `public/assets/images/` contain no scripts, event
handlers, external links, `foreignObject` or embedded images.
