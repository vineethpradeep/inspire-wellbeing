# Animation guidelines

The motion follows the Auravell template. The template runs GSAP with ScrollTrigger and
Lenis smooth scrolling; this project reproduces the effects with CSS, IntersectionObserver
and one scroll-progress component. No animation library. **Lenis smooth scrolling is not
reproduced**: it would add a dependency and needs approval.

## Central settings
- Durations, distances, blur and easing: `styles/tokens/tokens.css`.
- Script timings: `constants/motion.ts`.
- Shared keyframes and reveal rules: `styles/animations/motion.css`.

| Token | Value |
|---|---|
| `--duration-fast` / `base` / `button` / `menu` | 0.2s / 0.3s / 0.4s / 0.45s |
| `--duration-line` / `nav` / `slide` / `reveal` | 0.5s / 0.6s / 0.65s / 0.8s |
| `--duration-card` / `flip` / `intro` / `guides` | 1s / 1.1s / 1.4s / 2s |
| `--duration-page` / `marquee` / `breathe` | 0.6s / 30s / 4s |
| `--stagger` / `--stagger-guides` | 0.2s / 0.15s |
| `--ease-out` (GSAP power2.out) | `cubic-bezier(0.215, 0.61, 0.355, 1)` |
| `--ease-strong-out` (power3.out) | `cubic-bezier(0.165, 0.84, 0.44, 1)` |
| `--ease-strong-in-out` (power3.inOut) | `cubic-bezier(0.77, 0, 0.175, 1)` |
| `--reveal-distance` / `-short` / `--reveal-blur` | 80px / 50px / 20px |
| `--rise-distance` / `--intro-zoom` / `--hover-zoom` | 200px / 1.2 / 1.15 |

## Patterns

| Effect | Where | Values | Implementation |
|---|---|---|---|
| Hero entrance | Home | Picture 1.2 → 1 (1.4s); guide lines grow (2s, stagger 0.15s); copy rises from blur; card from 200px (1s) | `HeroSection` CSS |
| Hero scroll | Home | Hero stays pinned while the next section slides over it; picture drifts -10% → +10% across the whole page. Not pinned below 768px wide or 40rem tall | `ScrollScene mode="page"` |
| Blur rise | Headings | 80px, 20px blur, 0.8s; reverses on desktop | `Reveal` `up`, `fade` |
| Picture rise | Pictures | 50px, 0.6s, 0.4s delay | `Reveal variant="image"` |
| Card move | Practices; process and benefit columns | 200px, tied to scroll, staggered (desktop); blur reveal on phones | `RiseGroup`, `ScrollScene` `rise`, `enter` |
| Card flip | Services | rotateX -90° → 0, 1.1s, 0.2s stagger | `Reveal variant="flip"` |
| Row zoom and wipe | Schedule | 0.6 → 1, then pictures wipe in | `Reveal variant="zoom"`, `data-wipe` |
| Widening band | Home picture band | Rounded card → full-width capsule | `ScrollScene mode="expand"` |
| Picture slide | Corporate list | Slides in from the direction of travel, 0.65s | `PracticeShowcase` |
| Service panel | Service cards | Panel rises, picture 1.15 (0.65s) | `ServiceCard` CSS |
| Staggered columns | Community | 100px and 68px opposite drift | `ScrollScene mode="enter"` |
| Moving strip | Home | 30s linear, pause on hover and by button | `Marquee` |
| Desktop menu | Header | Wipes down 0.45s, closes 0.3s; row rule grows, arrow turns 45° (0.4s) | `Navigation`, `MegaMenu` |
| Phone menu | Header | Bars become a cross (0.45s), sheet wipes down | `MenuIcon`, `MobileNavigation` |
| Header | All pages | Floating bar widens to full width (0.6s) | `Header` |
| Line drawing | Leaf artwork | Draws once, 2s, when on screen | `BotanicalArtwork` |
| Breathing rings | Process section | One breath, under 5s, when on screen | `SoundRings` |
| Button wipe | All buttons | 0.4s | `Button` |
| Page fade | Route change | 0.6s | `PageTransition` |

## Scroll-linked values
`ScrollScene` writes `--progress` (0 to 1) and eases towards the target with a 220ms time
constant, close to the template's `scrub: 1`. The first value is applied at once. Scrolling
back reverses every linked effect.

| Mode | 0 → 1 |
|---|---|
| `page` | Top → bottom of the page |
| `rise` | Element top from 90% to 60% of the viewport |
| `expand` | Element top from 82% to 27% |
| `enter`, `pin`, `pass` | Entry, pinned travel, full passage |

## Rules
1. A page must be complete and readable with no motion. Elements are hidden before a
   reveal only when scripting is on and reduced motion is not requested.
2. A `ScrollScene` stylesheet must define a static default for `--progress`. Animated
   layout applies only under `[data-animated]`.
3. With reduced motion, scroll scenes do not start, artwork and menus appear without
   movement, background video is not loaded and the moving strip becomes a still list.
4. Anything moving for more than five seconds needs a pause control (WCAG 2.2.2). The
   marquee and any background video have one. Artwork animation therefore plays once and
   ends within five seconds.
5. Animate `transform`, `opacity`, `filter` and `clip-path`; avoid animating layout.
6. Fade artwork on the drawing, not on a `Reveal` wrapper, so reveals keep control of opacity.
7. Never delay access to booking information for an effect.
8. Footage is muted, plays inline, loads only within 200px of the screen and pauses when it
   leaves. The hero also pauses once the page has scrolled past it. Its poster picture shows
   until frames arrive.
