/**
 * Pictures bloom from the right edge. Labels then wipe open from that
 * picture, the same hard mask as a nav label growing out of its stump.
 * The label sits to the left of the picture and is right-aligned, so the
 * clip opens from the right and the picture stays put.
 */
export const THUMB_BLOOM = {
  stagger: 0.1,
  /** Lets the route slide finish before the first bud opens. */
  enterLead: 0.2,
  flower: 0.5,
  text: 0.9,
  ease: "back.out(1.7)",
  textEase: "power1.out",
  /**
   * Opacity only, the same length and ease as the thumbnail tween before the bloom.
   * That tween was `duration: 0.333` and `quad.in`.
   */
  fadeOut: 0.333,
  fadeEase: "quad.in",
  /**
   * Fold as soon as the row begins to leave. The label sits in the middle
   * of the row, so a later cutoff hides the wipe above the page.
   */
  exitRatio: 0.88,
  /** First observer callbacks of a freshly mounted list. Later ones scrolled in. */
  cascadeGraceMs: 450,
} as const;

/**
 * Small and transparent, pinned to the right edge of its slot.
 * The entrance fades it in and grows it to full size from that edge.
 */
export const THUMB_BUD = {
  x: 0,
  y: 6,
  scale: 0.12,
  rotation: 10,
  opacity: 0,
  transformOrigin: "100% 50%",
} as const;

export const THUMB_OPEN = {
  x: 0,
  y: 0,
  scale: 1,
  rotation: 0,
  opacity: 1,
  transformOrigin: "100% 50%",
} as const;

/**
 * `inset(top right bottom left)`. Hidden closes the left edge over the label.
 * The left inset is a percent in both states so GSAP can wipe it; a unitless
 * 0 makes the mask jump to the end.
 */
export const THUMB_TEXT_CLIP_HIDDEN = "inset(0 0% 0 100%)";
export const THUMB_TEXT_CLIP_SHOWN = "inset(0 0% 0 0%)";

export interface ThumbMotion {
  delay: number;
  flower: number;
  text: number;
  textDelay: number;
}

export interface ThumbExitMotion {
  opacity: number;
  duration: number;
}

export const THUMB_EXIT_EVENT = "nikart:thumb-exit";
export const THUMB_EXITING_ATTR = "data-thumb-exiting";

/** First paint, before hydration runs the tweens. Keep the numbers in `THUMB_BUD`. */
export function thumbEntranceCss(): string {
  return [
    "@media (prefers-reduced-motion: no-preference){",
    '[data-thumb="picture"]{',
    `opacity:${THUMB_BUD.opacity};`,
    `transform-origin:${THUMB_BUD.transformOrigin};`,
    `transform:translate(${THUMB_BUD.x}px,${THUMB_BUD.y}px) scale(${THUMB_BUD.scale}) rotate(${THUMB_BUD.rotation}deg);`,
    "}",
    '[data-thumb="label"]{',
    `clip-path:${THUMB_TEXT_CLIP_HIDDEN};`,
    "}",
    "}",
  ].join("");
}

export function enteredLate(mountedAt: number, now: number): boolean {
  return now - mountedAt > THUMB_BLOOM.cascadeGraceMs;
}

/** `enteredLate` ripples in small clusters so a fast scroll still opens in sequence. */
export function thumbMotion(index: number, late: boolean, reduceMotion = false): ThumbMotion {
  if (reduceMotion) {
    return { delay: 0, flower: 0, text: 0, textDelay: 0 };
  }
  const delay = late
    ? (index % 4) * THUMB_BLOOM.stagger
    : THUMB_BLOOM.enterLead + index * THUMB_BLOOM.stagger;
  return {
    delay,
    flower: THUMB_BLOOM.flower,
    text: THUMB_BLOOM.text,
    textDelay: delay + THUMB_BLOOM.flower,
  };
}

/** The row fades out. Reduced motion skips it. */
export function thumbExit(reduceMotion = false): ThumbExitMotion {
  if (reduceMotion) {
    return { opacity: 1, duration: 0 };
  }
  return {
    opacity: 0,
    duration: THUMB_BLOOM.fadeOut,
  };
}
