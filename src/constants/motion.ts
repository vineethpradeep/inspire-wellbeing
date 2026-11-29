/**
 * JavaScript-side motion settings. Durations, distances and easing live in
 * src/styles/tokens/tokens.css, which is the single source of truth for CSS motion.
 */
export const MOTION = {
  /** Reveals start when an element's top passes 90% of the viewport. */
  revealThreshold: 0,
  revealRootMargin: '0px 0px -10% 0px',
  /** Scroll-linked values reach their target in about a second (template "scrub: 1"). */
  scrubTimeConstantMs: 220,
  /** Reveals reverse on upward scroll only from this width, as in the template. */
  desktopQuery: '(min-width: 992px)',
  /** Delay between staggered siblings, in milliseconds. */
  staggerStepMs: 200,
  staggerMaxMs: 1000,
  /** Scroll distance after which the header becomes a full-width bar, in pixels. */
  headerSolidAfterPx: 8,
  /** Grace period before a hovered menu closes, so the pointer can reach it. */
  menuCloseDelayMs: 220,
  carouselScrollRatio: 0.85,
  /** How long a closing menu stays mounted; matches --duration-base. */
  menuExitMs: 300,
} as const;
