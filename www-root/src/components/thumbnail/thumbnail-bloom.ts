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
  /** Half the entrance. The label shuts, then the picture folds. */
  flowerOut: 0.25,
  textOut: 0.45,
  ease: "back.out(1.7)",
  easeOut: "back.in(1.7)",
  textEase: "power1.out",
  textEaseOut: "power1.in",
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
  scale: 0.24,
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
  text: number;
  flowerDelay: number;
  flower: number;
}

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

/**
 * Reverse of `thumbMotion`: the label shuts, then the picture returns to the bud.
 * A label that never opened is skipped so the picture can fold at once.
 */
export function thumbExit(labelOpen: boolean, reduceMotion = false): ThumbExitMotion {
  if (reduceMotion) {
    return { text: 0, flowerDelay: 0, flower: 0 };
  }
  if (!labelOpen) {
    return { text: 0, flowerDelay: 0, flower: THUMB_BLOOM.flowerOut };
  }
  return {
    text: THUMB_BLOOM.textOut,
    flowerDelay: THUMB_BLOOM.textOut,
    flower: THUMB_BLOOM.flowerOut,
  };
}
