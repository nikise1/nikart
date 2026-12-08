import { describe, expect, it } from "vitest";
import { NAV_TIMING } from "./nav-timing";
import {
  BURGER_FADE_COLORS,
  burgerBars,
  burgerEndColor,
  burgerForms,
  burgerReveal,
  drawNavFern,
  navFernLoop,
  navFernOpenEase,
  navFernSpine,
} from "./nav-fern";

function bounds(progress: number): { maxX: number; maxY: number; minX: number; minY: number } {
  const loop = navFernLoop(progress);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const pt of loop) {
    minX = Math.min(minX, pt.x);
    minY = Math.min(minY, pt.y);
    maxX = Math.max(maxX, pt.x);
    maxY = Math.max(maxY, pt.y);
  }
  return { minX, minY, maxX, maxY };
}

function chord(progress: number, from: number, to: number): number {
  const spine = navFernSpine(progress);
  const a = spine[Math.round((spine.length - 1) * from)];
  const b = spine[Math.round((spine.length - 1) * to)];
  if (!a || !b) return 0;
  return Math.hypot(a.x - b.x, a.y - b.y);
}

describe("navFernLoop", () => {
  it("starts as a corner spiral and ends as the long stem", () => {
    const closed = bounds(0);
    const open = bounds(1);

    expect(closed.maxX).toBeGreaterThan(45);
    expect(closed.maxX).toBeLessThan(110);
    expect(closed.maxY).toBeGreaterThan(40);
    expect(closed.maxY).toBeLessThan(72);
    expect(closed.minX).toBeGreaterThan(-12);
    expect(closed.minY).toBeGreaterThan(-12);

    expect(open.maxY).toBeGreaterThan(250);
    expect(open.maxX).toBeGreaterThan(100);
    expect(open.maxX).toBeLessThan(130);
  });

  it("rounds the free end past the flat tip", () => {
    const open = bounds(1);
    expect(open.maxY).toBeGreaterThan(256);

    for (const progress of [0.2, 0.55, 0.85]) {
      const spine = navFernSpine(progress);
      const tip = spine[spine.length - 1];
      const before = spine[spine.length - 4];
      if (!tip || !before) throw new Error("missing tip");
      const heading = Math.atan2(tip.y - before.y, tip.x - before.x);
      const tx = Math.cos(heading);
      const ty = Math.sin(heading);
      const tipReach = tip.x * tx + tip.y * ty;
      const near = navFernLoop(progress).filter(
        (point) => Math.hypot(point.x - tip.x, point.y - tip.y) < 8,
      );
      const reach = Math.max(...near.map((point) => point.x * tx + point.y * ty));
      expect(reach).toBeGreaterThan(tipReach + 1);
    }
  });

  it("meets the coil on a continuous tangent", () => {
    const turnAt = (spine: { x: number; y: number }[], index: number): number => {
      const before = spine[index - 1];
      const at = spine[index];
      const after = spine[index + 1];
      if (!before || !at || !after) throw new Error("missing join sample");
      const incoming = Math.atan2(at.y - before.y, at.x - before.x);
      const outgoing = Math.atan2(after.y - at.y, after.x - at.x);
      let turn = ((outgoing - incoming) * 180) / Math.PI;
      while (turn > 180) turn -= 360;
      while (turn < -180) turn += 360;
      return turn;
    };

    for (const progress of [0.2, 0.4, 0.65]) {
      const spine = navFernSpine(progress);
      const join = Math.round((spine.length - 1) * progress);
      const at = turnAt(spine, join);
      expect(Math.abs(at - turnAt(spine, join - 3))).toBeLessThan(8);
      expect(Math.abs(turnAt(spine, join + 3) - at)).toBeLessThan(20);
    }
  });

  it("unwraps downward and stays inside the canvas", () => {
    const ys = [0, 0.25, 0.5, 0.75, 1].map((progress) => bounds(progress).maxY);
    for (let index = 1; index < ys.length; index += 1) {
      expect(ys[index]).toBeGreaterThan((ys[index - 1] ?? 0) + 20);
    }
    for (const progress of [0.2, 0.45, 0.7, 1]) {
      const box = bounds(progress);
      expect(box.minX).toBeGreaterThanOrEqual(-1);
      expect(box.minY).toBeGreaterThanOrEqual(-1);
      expect(box.maxX).toBeLessThan(130);
      expect(box.maxY).toBeLessThan(262);
    }
  });

  it("lays unwrapped length on the open stem and keeps the coil rigid", () => {
    const open = navFernSpine(1);
    const mid = navFernSpine(0.55);
    const coiled = navFernSpine(0);
    const laid = Math.round((open.length - 1) * 0.4);

    expect(mid[0]?.x).toBeCloseTo(10, 0);
    expect(mid[0]?.y).toBeCloseTo(0, 0);
    expect(coiled[0]?.x).toBeCloseTo(10, 0);
    expect(mid[laid]?.x).toBeCloseTo(open[laid]?.x ?? 0, 0);
    expect(mid[laid]?.y).toBeCloseTo(open[laid]?.y ?? 0, 0);

    const closedChord = chord(0, 0.55, 0.9);
    const midChord = chord(0.4, 0.55, 0.9);
    expect(midChord).toBeCloseTo(closedChord, 0);
    expect(closedChord).toBeGreaterThan(4);
  });
});

describe("burgerReveal", () => {
  it("grows the bars only just before the curl stops", () => {
    expect(burgerReveal(0)).toBe(1);
    expect(burgerReveal(0.04)).toBeGreaterThan(0);
    expect(burgerReveal(0.04)).toBeLessThan(1);
    expect(burgerReveal(0.08)).toBe(0);
    expect(burgerReveal(0.3)).toBe(0);
    expect(burgerReveal(1)).toBe(0);
  });
});

describe("navFernOpenEase", () => {
  const fern = NAV_TIMING.fern;
  /** power1.out from 1 to 0 is progress = (1 - t)^2, so the bar window is the slow tail. */
  const growSeconds = fern * Math.sqrt(0.08);

  function progressAt(from: number, time: number): number {
    const span = 1 - from;
    return from + span * navFernOpenEase(from, fern)(time);
  }

  it("collapses the bars evenly in half the time the close spends growing them", () => {
    const split = growSeconds / 2 / fern;
    expect(progressAt(0, 0)).toBe(0);
    expect(progressAt(0, split)).toBeCloseTo(0.08, 5);
    expect(burgerReveal(progressAt(0, split))).toBe(0);
    expect(burgerReveal(progressAt(0, split / 2))).toBeCloseTo(0.5, 5);
    expect(progressAt(0, 1)).toBeCloseTo(1, 5);

    const early = burgerReveal(progressAt(0, split * 0.2));
    const later = burgerReveal(progressAt(0, split * 0.8));
    expect(early).toBeCloseTo(0.8, 5);
    expect(later).toBeCloseTo(0.2, 5);
    expect(burgerForms(early)[0]?.w).toBeGreaterThan(burgerForms(later)[0]?.w ?? 0);
  });

  it("only reverses the bars that are still showing", () => {
    const from = 0.04;
    const reveal = burgerReveal(from);
    const split = ((growSeconds / 2) * reveal) / (fern * (1 - from));
    expect(progressAt(from, 0)).toBeCloseTo(from, 5);
    expect(progressAt(from, split)).toBeCloseTo(0.08, 5);
    expect(burgerReveal(progressAt(from, split / 2))).toBeCloseTo(reveal / 2, 5);
    expect(progressAt(from, 1)).toBeCloseTo(1, 5);
    expect(split).toBeLessThan(growSeconds / 2 / fern);
  });

  it("eases the stem out once the bars are already gone", () => {
    const ease = navFernOpenEase(0.4, fern);
    const powerOut = (time: number): number => 1 - (1 - time) ** 2;
    expect(ease(0)).toBeCloseTo(0, 5);
    expect(ease(0.35)).toBeCloseTo(powerOut(0.35), 5);
    expect(ease(1)).toBeCloseTo(1, 5);
  });
});

function centerOf(bar: { x: number; y: number; w: number; h: number }): { x: number; y: number } {
  return { x: bar.x + bar.w / 2, y: bar.y + bar.h / 2 };
}

describe("burgerForms", () => {
  it("starts as one dot at the centre and grows into the three bars", () => {
    const dot = burgerForms(0.16);
    expect(dot).toHaveLength(3);
    const first = dot[0];
    if (!first) throw new Error("missing dot");
    expect(first.w).toBeGreaterThan(1);
    expect(first.w).toBeLessThan(10);
    expect(first.h).toBeCloseTo(first.w, 5);
    expect(first.radius).toBeCloseTo(first.h / 2, 5);
    const origin = centerOf(first);
    for (const shape of dot) {
      const center = centerOf(shape);
      expect(center.x).toBeCloseTo(origin.x, 5);
      expect(center.y).toBeCloseTo(origin.y, 5);
    }

    const grown = burgerForms(1);
    const finals = burgerBars();
    expect(grown).toEqual(finals);
    const top = grown[0];
    const bottom = grown[2];
    if (!top || !bottom) throw new Error("missing bars");
    expect(Math.hypot(centerOf(top).y - centerOf(bottom).y)).toBeGreaterThan(10);
  });
});

/** Centre of the outer turn, from headings on the constant-radius arc. */
function outerTurnCenter(): { x: number; y: number } {
  const spine = navFernSpine(0);
  const radius = 1 / 0.055;
  const centers: { x: number; y: number }[] = [];
  for (let index = 4; index < spine.length - 4; index += 1) {
    const prev = spine[index - 1];
    const next = spine[index + 1];
    const point = spine[index];
    if (!prev || !next || !point) continue;
    const heading = Math.atan2(next.y - prev.y, next.x - prev.x);
    centers.push({
      x: point.x + Math.sin(heading) * radius,
      y: point.y - Math.cos(heading) * radius,
    });
  }
  let best: { x: number; y: number; spread: number } | undefined;
  for (let index = 0; index < centers.length - 16; index += 1) {
    const sample = centers.slice(index, index + 16);
    const x = sample.reduce((sum, center) => sum + center.x, 0) / sample.length;
    const y = sample.reduce((sum, center) => sum + center.y, 0) / sample.length;
    const spread =
      sample.reduce((sum, center) => sum + (center.x - x) ** 2 + (center.y - y) ** 2, 0) /
      sample.length;
    if (!best || spread < best.spread) best = { x, y, spread };
  }
  if (!best) throw new Error("missing outer turn");
  return best;
}

describe("burgerBars", () => {
  it("curves the ends and fades from the light leaf into the state colour", () => {
    const bars = burgerBars();
    expect(bars).toHaveLength(3);
    for (const bar of bars) {
      expect(bar.radius).toBeGreaterThan(0);
      expect(bar.radius).toBeLessThan(bar.h / 2);
    }
    expect(BURGER_FADE_COLORS.from).not.toBe(BURGER_FADE_COLORS.rest);
    expect(BURGER_FADE_COLORS.from).not.toBe(BURGER_FADE_COLORS.hover);
    expect(BURGER_FADE_COLORS.rest).not.toBe(BURGER_FADE_COLORS.hover);
  });

  it("sits on the centre of the closed circle, not the wound tip", () => {
    const bars = burgerBars();
    const top = bars[0];
    const bottom = bars[2];
    if (!top || !bottom) throw new Error("missing bars");
    const center = {
      x: top.x + top.w / 2,
      y: (top.y + bottom.y + bottom.h) / 2,
    };
    const head = outerTurnCenter();
    const tip = navFernSpine(0).at(-1);
    if (!tip) throw new Error("missing tip");

    expect(Math.hypot(center.x - head.x, center.y - head.y)).toBeLessThan(1.25);
    expect(Math.hypot(tip.x - head.x, tip.y - head.y)).toBeGreaterThan(2);
  });

  it("paints a two-stop gradient into slightly rounded ends", () => {
    const rounds: number[] = [];
    const stops: string[] = [];
    const ctx = new Proxy({} as CanvasRenderingContext2D, {
      get(_target, prop) {
        if (prop === "createLinearGradient") {
          return () => ({
            addColorStop(_offset: number, color: string) {
              stops.push(color);
            },
          });
        }
        return (...args: unknown[]) => {
          if (prop === "roundRect") rounds.push(Number(args[4]));
        };
      },
      set() {
        return true;
      },
    });
    const canvas = {
      width: 130,
      height: 260,
      dataset: {},
      getContext: () => ctx,
    } as unknown as HTMLCanvasElement;

    drawNavFern(canvas, 0);
    expect(rounds).toEqual([1.5, 1.5, 1.5]);
    expect(stops).toEqual([
      BURGER_FADE_COLORS.from,
      BURGER_FADE_COLORS.rest,
      BURGER_FADE_COLORS.from,
      BURGER_FADE_COLORS.rest,
      BURGER_FADE_COLORS.from,
      BURGER_FADE_COLORS.rest,
    ]);

    stops.length = 0;
    drawNavFern(canvas, 0, { hovered: true });
    expect(stops.filter((color) => color === BURGER_FADE_COLORS.hover)).toHaveLength(3);

    stops.length = 0;
    drawNavFern(canvas, 0, { hover: 0.5 });
    const midway = burgerEndColor(0.5);
    expect(midway).not.toBe(BURGER_FADE_COLORS.rest);
    expect(midway).not.toBe(BURGER_FADE_COLORS.hover);
    expect(stops.filter((color) => color === midway)).toHaveLength(3);
  });
});
