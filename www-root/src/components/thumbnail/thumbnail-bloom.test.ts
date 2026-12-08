import { describe, expect, it } from "vitest";
import {
  THUMB_BLOOM,
  THUMB_BUD,
  THUMB_TEXT_CLIP_HIDDEN,
  THUMB_TEXT_CLIP_SHOWN,
  enteredLate,
  thumbEntranceCss,
  thumbExit,
  thumbMotion,
} from "./thumbnail-bloom";

describe("thumbMotion", () => {
  it("staggers the opening cascade and wipes the label after the picture", () => {
    const first = thumbMotion(0, false);
    const third = thumbMotion(2, false);

    expect(third.delay - first.delay).toBeCloseTo(THUMB_BLOOM.stagger * 2);
    expect(first.textDelay).toBeCloseTo(first.delay + first.flower);
    expect(first.text).toBe(THUMB_BLOOM.text);
    expect(first.flower).toBe(THUMB_BLOOM.flower);
  });

  it("ripples a cluster that scrolls into view later", () => {
    expect(thumbMotion(0, true).delay).toBe(0);
    expect(thumbMotion(1, true).delay).toBe(THUMB_BLOOM.stagger);
    expect(thumbMotion(4, true).delay).toBe(0);
    expect(thumbMotion(5, true).textDelay).toBe(THUMB_BLOOM.stagger + THUMB_BLOOM.flower);
  });

  it("skips the motion when the viewer prefers reduced motion", () => {
    expect(thumbMotion(3, false, true)).toEqual({
      delay: 0,
      flower: 0,
      text: 0,
      textDelay: 0,
    });
  });
});

describe("thumbExit", () => {
  it("drops the row a little and fades it faster than the bloom", () => {
    const exit = thumbExit();

    expect(exit.y).toBe(THUMB_BLOOM.fall);
    expect(exit.y).toBeGreaterThan(0);
    expect(exit.rotation).toBe(THUMB_BLOOM.fallTilt);
    expect(exit.opacity).toBe(0);
    expect(exit.duration).toBe(THUMB_BLOOM.fadeOut);
    expect(exit.duration).toBeLessThan(THUMB_BLOOM.flower);
  });

  it("skips the motion when the viewer prefers reduced motion", () => {
    expect(thumbExit(true)).toEqual({ y: 0, rotation: 0, opacity: 1, duration: 0 });
  });
});

describe("thumbnail mask", () => {
  it("opens the label from the picture side", () => {
    expect(THUMB_TEXT_CLIP_HIDDEN).toBe("inset(0 0% 0 100%)");
    expect(THUMB_TEXT_CLIP_SHOWN).toBe("inset(0 0% 0 0%)");
  });
});

describe("thumbEntranceCss", () => {
  it("parks the first paint in the bud so the open list does not flash", () => {
    const css = thumbEntranceCss();
    expect(css).toContain("prefers-reduced-motion: no-preference");
    expect(css).toContain(
      `translate(${THUMB_BUD.x}px,${THUMB_BUD.y}px) scale(${THUMB_BUD.scale}) rotate(${THUMB_BUD.rotation}deg)`,
    );
    expect(css).toContain(`opacity:${THUMB_BUD.opacity}`);
    expect(THUMB_BUD.opacity).toBe(0);
    expect(THUMB_BUD.scale).toBeLessThan(1);
    expect(css).toContain(`clip-path:${THUMB_TEXT_CLIP_HIDDEN}`);
  });
});

describe("enteredLate", () => {
  it("keeps the first frame of a new list on the opening cascade", () => {
    expect(enteredLate(1_000, 1_000 + THUMB_BLOOM.cascadeGraceMs)).toBe(false);
    expect(enteredLate(1_000, 1_001 + THUMB_BLOOM.cascadeGraceMs)).toBe(true);
  });
});
