/**
 * The closed curl and the open stem are the same ribbon.
 * Closed, it matches the original corner button: a short tail from the
 * corner into one round head, with the rest of the ribbon wound inside
 * that head. Opening pays arc length out along the real stem and leaves
 * the remainder as that coil, joined on the same tangent.
 * At rest the open stem is the legacy bezier, including its tip hook.
 */

interface Pt {
  x: number;
  y: number;
}

interface Edge {
  total: number;
  at: (distance: number) => Pt;
}

interface StemSample {
  s: number;
  x: number;
  y: number;
  heading: number;
  lt: number;
  ln: number;
  rt: number;
  rn: number;
}

interface SpiralSample {
  s: number;
  x: number;
  y: number;
  heading: number;
}

const STEM_X = 110;
const STEM_Y = 258;
const STEM_TOP = 20;
const HOOK = 3.5;

/**
 * Closed crozier, matched to the original 90×60 button.
 * Curvature stays near the stem's through the tail, rises into one
 * round head, holds that turn, then tightens. The radius falls slower
 * than the ribbon is wide, so each turn overlaps the last and the tip
 * winds inside itself, closing the eye. Negative winds it into the corner.
 */
const CROZIER_K0 = 0.003;
const CROZIER_BEND = 0.1;
const CROZIER_LOOP = 0.24;
const CROZIER_K = 0.055;
const CROZIER_HOLD = 0.7;
/** How much radius (px) each inner turn gives up. Kept under the ribbon width. */
const CROZIER_DROP = 7;
const WIND = -1;
/** No extra twist: the crozier already sits in the corner. */
const SEAT = 0;
/** Length over which a resting twist would ease in. */
const SEAT_BLEND = 42;

const STEM_STEPS = 480;
const SPIRAL_STEPS = 700;
const RIBBON_SAMPLES = 220;

/** The dot appears only in this last slice of the close, and is gone once the curl moves on. */
const BURGER_GROW = 0.08;
/**
 * Opening runs that morph backwards this many times faster than the close
 * spends growing it. The close eases out, so the grow sits on the slow tail.
 */
const BURGER_REVERSE_RATE = 2;
/** Diameter of the circle the bars separate from. */
const BURGER_DOT = 8;
const BAR_W = 24;
const BAR_H = 4;
const BAR_GAP = 3;
/** Short of a semicircle, so the ends curve and the middle of each end stays flat. */
const BAR_END = 1.5;

const STEM_COLOR = "#4F3E2D";
/** Leaf highlight. Each bar fades from this into the resting green or the hover brown. */
const BURGER_LIGHT = "#D6D59D";
const BURGER_REST = "#94B864";
const BURGER_HOVER = "#A8682B";

export interface NavFernDrawOptions {
  /** Snaps the rollover. A number in `hover` fades between the two colours instead. */
  hovered?: boolean;
  /** 0 is the resting green, 1 is the hover brown. */
  hover?: number;
}

export interface BurgerHover {
  mix: number;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smoothstep(value: number): number {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

function cubic(p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt {
  const mt = 1 - t;
  const a = mt * mt * mt;
  const b = 3 * mt * mt * t;
  const c = 3 * mt * t * t;
  const d = t * t * t;
  return {
    x: a * p0.x + b * p1.x + c * p2.x + d * p3.x,
    y: a * p0.y + b * p1.y + c * p2.y + d * p3.y,
  };
}

function sampleEdge(pointAt: (t: number) => Pt): Edge {
  const raw: Pt[] = [];
  for (let index = 0; index <= STEM_STEPS; index += 1) raw.push(pointAt(index / STEM_STEPS));
  const lengths = [0];
  for (let index = 1; index < raw.length; index += 1) {
    const prev = raw[index - 1];
    const current = raw[index];
    if (!prev || !current) break;
    lengths.push((lengths[index - 1] ?? 0) + Math.hypot(current.x - prev.x, current.y - prev.y));
  }
  const total = lengths[lengths.length - 1] ?? 0;
  return {
    total,
    at(distance: number): Pt {
      const d = Math.max(0, Math.min(total, distance));
      let index = 1;
      while (index < lengths.length - 1 && (lengths[index] ?? 0) < d) index += 1;
      const start = lengths[index - 1] ?? 0;
      const end = lengths[index] ?? start;
      const span = end - start || 1;
      const t = Math.min(1, Math.max(0, (d - start) / span));
      const a = raw[index - 1];
      const b = raw[index];
      if (!a || !b) return { x: 0, y: 0 };
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    },
  };
}

function buildStem(): { samples: StemSample[]; length: number } {
  const left0 = { x: 0, y: 0 };
  const left1 = { x: 60, y: 83 };
  const left2 = { x: 82, y: 167 };
  const left3 = { x: STEM_X - HOOK, y: STEM_Y - HOOK };
  const right0 = { x: STEM_TOP, y: 0 };
  const right1 = { x: 70, y: 83 };
  const right2 = { x: 92, y: 167 };
  const right3 = { x: STEM_X + HOOK, y: STEM_Y - HOOK };
  const leftEdge = sampleEdge((t) => cubic(left0, left1, left2, left3, t));
  const rightEdge = sampleEdge((t) => cubic(right0, right1, right2, right3, t));

  const count = 360;
  const mids: { x: number; y: number; left: Pt; right: Pt }[] = [];
  for (let index = 0; index <= count; index += 1) {
    const fraction = index / count;
    const left = leftEdge.at(leftEdge.total * fraction);
    const right = rightEdge.at(rightEdge.total * fraction);
    mids.push({
      x: (left.x + right.x) / 2,
      y: (left.y + right.y) / 2,
      left,
      right,
    });
  }

  const centerLengths = [0];
  for (let index = 1; index < mids.length; index += 1) {
    const prev = mids[index - 1];
    const current = mids[index];
    if (!prev || !current) break;
    centerLengths.push(
      (centerLengths[index - 1] ?? 0) + Math.hypot(current.x - prev.x, current.y - prev.y),
    );
  }
  const length = centerLengths[centerLengths.length - 1] ?? 0;

  const samples: StemSample[] = [];
  let heading = 0;
  for (let index = 0; index <= count; index += 1) {
    const current = mids[index];
    const prev = mids[Math.max(0, index - 1)];
    const next = mids[Math.min(count, index + 1)];
    if (!current || !prev || !next) continue;
    let angle = Math.atan2(next.y - prev.y, next.x - prev.x);
    if (index > 0) {
      while (angle - heading > Math.PI) angle -= Math.PI * 2;
      while (angle - heading < -Math.PI) angle += Math.PI * 2;
    }
    heading = angle;
    const tx = Math.cos(heading);
    const ty = Math.sin(heading);
    const nx = -ty;
    const ny = tx;
    const offset = (point: Pt): { t: number; n: number } => ({
      t: (point.x - current.x) * tx + (point.y - current.y) * ty,
      n: (point.x - current.x) * nx + (point.y - current.y) * ny,
    });
    const left = offset(current.left);
    const right = offset(current.right);
    samples.push({
      s: centerLengths[index] ?? 0,
      x: current.x,
      y: current.y,
      heading,
      lt: left.t,
      ln: left.n,
      rt: right.t,
      rn: right.n,
    });
  }
  return { samples, length };
}

function buildSpiral(stem: StemSample[], length: number): SpiralSample[] {
  const raw: SpiralSample[] = [];
  const ds = length / SPIRAL_STEPS;
  let x = 0;
  let y = 0;
  let heading = 0;
  for (let index = 0; index <= SPIRAL_STEPS; index += 1) {
    raw.push({ x, y, heading, s: index * ds });
    if (index === SPIRAL_STEPS) break;
    const along = index / SPIRAL_STEPS;
    heading += WIND * crozierCurvature(along, length) * ds;
    x += Math.cos(heading) * ds;
    y += Math.sin(heading) * ds;
  }

  const origin = raw[0];
  const stemOrigin = stem[0];
  if (!origin || !stemOrigin) return raw;
  const originX = origin.x;
  const originY = origin.y;
  const rot = stemOrigin.heading - origin.heading;
  const cos = Math.cos(rot);
  const sin = Math.sin(rot);
  for (const sample of raw) {
    const dx = sample.x - originX;
    const dy = sample.y - originY;
    sample.x = stemOrigin.x + dx * cos - dy * sin;
    sample.y = stemOrigin.y + dx * sin + dy * cos;
    sample.heading += rot;
  }
  return raw;
}

function lerpPair<T extends { s: number; x: number; y: number; heading: number }>(
  samples: readonly T[],
  distance: number,
): { a: T; b: T; t: number } {
  const first = samples[0];
  if (!first) {
    const empty = { s: 0, x: 0, y: 0, heading: 0 } as T;
    return { a: empty, b: empty, t: 0 };
  }
  let low = 0;
  let high = samples.length - 1;
  while (low < high - 1) {
    const mid = (low + high) >> 1;
    const sample = samples[mid];
    if (sample && sample.s < distance) low = mid;
    else high = mid;
  }
  const a = samples[low] ?? first;
  const b = samples[high] ?? a;
  const span = b.s - a.s || 1;
  return { a, b, t: clamp01((distance - a.s) / span) };
}

function stemAt(distance: number): StemSample {
  const { a, b, t } = lerpPair(STEM.samples, distance);
  return {
    s: distance,
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    heading: a.heading + (b.heading - a.heading) * t,
    lt: a.lt + (b.lt - a.lt) * t,
    ln: a.ln + (b.ln - a.ln) * t,
    rt: a.rt + (b.rt - a.rt) * t,
    rn: a.rn + (b.rn - a.rn) * t,
  };
}

/** Curvature of the closed crozier at this fraction of the ribbon. */
function crozierCurvature(along: number, length: number): number {
  if (along < CROZIER_BEND) return CROZIER_K0;
  if (along < CROZIER_LOOP) {
    const t = (along - CROZIER_BEND) / (CROZIER_LOOP - CROZIER_BEND);
    return CROZIER_K0 + (CROZIER_K - CROZIER_K0) * smoothstep(t);
  }
  const t = (along - CROZIER_LOOP) / (1 - CROZIER_LOOP);
  const turn = (2 * Math.PI) / CROZIER_K / length;
  if (t < turn * CROZIER_HOLD) return CROZIER_K;
  const holdEnd = CROZIER_LOOP + (1 - CROZIER_LOOP) * turn * CROZIER_HOLD;
  const traveled = Math.max(0, along - holdEnd) * length;
  const perRadian = CROZIER_DROP / (2 * Math.PI);
  const denom = 1 - 2 * perRadian * CROZIER_K * CROZIER_K * traveled;
  // Floor keeps the tip radius inside the ribbon, so the eye stays shut.
  return CROZIER_K / Math.sqrt(Math.max(denom, 0.02));
}

function spiralAt(distance: number): SpiralSample {
  const { a, b, t } = lerpPair(SPIRAL, distance);
  return {
    s: distance,
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    heading: a.heading + (b.heading - a.heading) * t,
  };
}

const STEM = buildStem();
const SPIRAL = buildSpiral(STEM.samples, STEM.length);

function seatAngle(progress: number): number {
  const remain = 1 - clamp01(progress);
  return SEAT * remain * remain;
}

interface CurvePoint {
  s: number;
  x: number;
  y: number;
  heading: number;
}

/** Spiral curvature at arc length, from the stored headings. */
function spiralCurvature(distance: number): number {
  const before = spiralAt(Math.max(0, distance - 1));
  const after = spiralAt(Math.min(STEM.length, distance + 1));
  let turn = after.heading - before.heading;
  while (turn > Math.PI) turn -= Math.PI * 2;
  while (turn < -Math.PI) turn += Math.PI * 2;
  return turn / Math.max(0.001, after.s - before.s);
}

/**
 * One centerline for this progress. Up to the peel point it is the stem.
 * Past that, it follows the spiral. The resting twist is added at a
 * steady rate over SEAT_BLEND, so the tangent never jumps and the
 * thick edge does not bow past the curl and spring back.
 */
function centerline(progress: number): CurvePoint[] {
  const length = STEM.length;
  const u = clamp01(progress) * length;
  const seat = seatAngle(progress);
  const blend = Math.min(SEAT_BLEND, Math.max(1, length - u));
  const ds = 2;
  const points: CurvePoint[] = [];
  const root = stemAt(0);
  let x = root.x;
  let y = root.y;
  let heading = root.heading;
  let s = 0;
  points.push({ s, x, y, heading });
  while (s < length - 1e-6) {
    const next = Math.min(length, s + ds);
    if (next <= u + 1e-6) {
      const stem = stemAt(next);
      x = stem.x;
      y = stem.y;
      heading = stem.heading;
    } else {
      let from = s;
      if (s < u) {
        const stemU = stemAt(u);
        x = stemU.x;
        y = stemU.y;
        heading = stemU.heading;
        from = u;
      }
      const advance = next - from;
      const sample = Math.min(length, from + advance / 2);
      const alongBlend = (sample - u) / blend;
      const seatCurvature = alongBlend > 0 && alongBlend < 1 ? seat / blend : 0;
      const curvature = spiralCurvature(sample) + seatCurvature;
      const midHeading = heading + (curvature * advance) / 2;
      x += Math.cos(midHeading) * advance;
      y += Math.sin(midHeading) * advance;
      heading += curvature * advance;
    }
    s = next;
    points.push({ s, x, y, heading });
  }
  return points;
}

let cachedProgress = Number.NaN;
let cachedLine: CurvePoint[] = [];

function lineFor(progress: number): CurvePoint[] {
  if (progress !== cachedProgress) {
    cachedProgress = progress;
    cachedLine = centerline(progress);
  }
  return cachedLine;
}

interface Placed {
  x: number;
  y: number;
  heading: number;
  stem: StemSample;
}

function place(progress: number, distance: number): Placed {
  const along = Math.min(Math.max(0, distance), STEM.length);
  const stem = stemAt(along);
  const line = lineFor(progress);
  const { a, b, t } = lerpPair(line, along);
  let turn = b.heading - a.heading;
  while (turn > Math.PI) turn -= Math.PI * 2;
  while (turn < -Math.PI) turn += Math.PI * 2;
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t + headDrop(along / STEM.length, progress),
    heading: a.heading + turn * t,
    stem,
  };
}

function ribbon(progress: number): { left: Pt[]; right: Pt[] } {
  const left: Pt[] = [];
  const right: Pt[] = [];
  for (let index = 0; index <= RIBBON_SAMPLES; index += 1) {
    const placed = place(progress, (STEM.length * index) / RIBBON_SAMPLES);
    const tx = Math.cos(placed.heading);
    const ty = Math.sin(placed.heading);
    const nx = -ty;
    const ny = tx;
    const { stem } = placed;
    left.push({
      x: placed.x + tx * stem.lt + nx * stem.ln,
      y: placed.y + ty * stem.lt + ny * stem.ln,
    });
    right.push({
      x: placed.x + tx * stem.rt + nx * stem.rn,
      y: placed.y + ty * stem.rt + ny * stem.rn,
    });
  }
  return { left, right };
}

/** Centerline of the unwrapping stem. Index 0 stays on the stem root. */
export function navFernSpine(progress: number): Pt[] {
  const spine: Pt[] = [];
  for (let index = 0; index <= RIBBON_SAMPLES; index += 1) {
    const placed = place(progress, (STEM.length * index) / RIBBON_SAMPLES);
    spine.push({ x: placed.x, y: placed.y });
  }
  return spine;
}

/**
 * The open stem ends in a quadratic hook past the flat tip.
 * Same curve, in the tip's own frame, so the free end stays rounded while it moves.
 */
function tipHook(left: Pt, right: Pt, heading: number): Pt[] {
  const width = Math.hypot(right.x - left.x, right.y - left.y);
  if (width < 0.5) return [];
  const tx = Math.cos(heading);
  const ty = Math.sin(heading);
  const cx = (left.x + right.x) / 2 + tx * width;
  const cy = (left.y + right.y) / 2 + ty * width;
  const steps = 8;
  const points: Pt[] = [];
  for (let index = 1; index < steps; index += 1) {
    const t = index / steps;
    const u = 1 - t;
    points.push({
      x: u * u * left.x + 2 * u * t * cx + t * t * right.x,
      y: u * u * left.y + 2 * u * t * cy + t * t * right.y,
    });
  }
  return points;
}

/** Ribbon outline. Progress 0 is the coiled stem; 1 is the open stem, including its tip hook. */
export function navFernLoop(progress: number): Pt[] {
  const { left, right } = ribbon(progress);
  const leftEnd = left[left.length - 1];
  const rightEnd = right[right.length - 1];
  const tip = place(progress, STEM.length);
  right.reverse();
  if (!leftEnd || !rightEnd) return [...left, ...right];
  return [...left, ...tipHook(leftEnd, rightEnd, tip.heading), ...right];
}

function boundsOf(progress: number): { maxX: number; maxY: number } {
  let maxX = 0;
  let maxY = 0;
  for (const point of navFernLoop(progress)) {
    if (point.x > maxX) maxX = point.x;
    if (point.y > maxY) maxY = point.y;
  }
  return { maxX, maxY };
}

/** How far the closed head sits below the tail. The tail stays on the page top. */
const CLOSED_DROP = 4;

/**
 * Vertical shift of the closed head. Zero along the tail, so that stroke
 * stays on the top of the page, and full once the ribbon has curled into
 * the round head. It eases away as soon as the ribbon starts to open.
 */
function headDrop(along: number, progress: number): number {
  if (progress >= 0.28) return 0;
  const rest = 1 - smoothstep(progress / 0.28);
  const settled = smoothstep((along - 0.05) / 0.16);
  return CLOSED_DROP * rest * settled;
}

const CLOSED_BOUNDS = boundsOf(0);

/** Clickable area of the closed spiral, from the top-left of the nav. */
export const NAV_FERN_HIT = {
  width: Math.ceil(CLOSED_BOUNDS.maxX + 4),
  height: Math.ceil(CLOSED_BOUNDS.maxY + 6),
} as const;

function circumcenter(a: Pt, b: Pt, c: Pt): Pt {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  if (d === 0) return { x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3 };
  return {
    x:
      ((a.x * a.x + a.y * a.y) * (b.y - c.y) +
        (b.x * b.x + b.y * b.y) * (c.y - a.y) +
        (c.x * c.x + c.y * c.y) * (a.y - b.y)) /
      d,
    y:
      ((a.x * a.x + a.y * a.y) * (c.x - b.x) +
        (b.x * b.x + b.y * b.y) * (a.x - c.x) +
        (c.x * c.x + c.y * c.y) * (b.x - a.x)) /
      d,
  };
}

/**
 * Centre of the closed head. The tip winds inside that circle, so it is
 * not the centre the bars should sit on.
 */
function closedHeadCenter(): Pt {
  const spine = navFernSpine(0);
  const length = STEM.length;
  const turn = (2 * Math.PI) / CROZIER_K / length;
  const start = CROZIER_LOOP;
  const end = CROZIER_LOOP + (1 - CROZIER_LOOP) * turn * CROZIER_HOLD;
  const at = (along: number): Pt => {
    const index = Math.round(along * RIBBON_SAMPLES);
    return spine[Math.min(spine.length - 1, Math.max(0, index))] ?? { x: 0, y: 0 };
  };
  const span = end - start;
  return circumcenter(at(start + span * 0.2), at(start + span * 0.5), at(start + span * 0.8));
}

const HEAD_CENTER = closedHeadCenter();

export interface BurgerBar {
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
}

/** Three bars centred on the closed head, with slightly curved ends. */
export function burgerBars(): readonly BurgerBar[] {
  const total = BAR_H * 3 + BAR_GAP * 2;
  const cx = Math.round(HEAD_CENTER.x);
  const cy = Math.round(HEAD_CENTER.y);
  return [0, 1, 2].map((index) => ({
    x: cx - BAR_W / 2,
    y: cy - total / 2 + index * (BAR_H + BAR_GAP),
    w: BAR_W,
    h: BAR_H,
    radius: BAR_END,
  }));
}

/** Gradient along each bar: light leaf into the resting green, or the hover brown. */
export const BURGER_FADE_COLORS = {
  from: BURGER_LIGHT,
  rest: BURGER_REST,
  hover: BURGER_HOVER,
} as const;

/** 0 before the dot appears, 1 when the three bars have finished growing. */
export function burgerReveal(progress: number): number {
  return 1 - smoothstep(progress / BURGER_GROW);
}

function power1Out(time: number): number {
  const t = clamp01(time);
  return 1 - (1 - t) ** 2;
}

/** Inverse of `smoothstep`. 0 and 1 stay put. */
function inverseSmoothstep(amount: number): number {
  const y = clamp01(amount);
  if (y === 0 || y === 1) return y;
  return 0.5 - Math.sin(Math.asin(1 - 2 * y) / 3);
}

/**
 * Ease for the opening fern, from `from` up to fully open.
 * The bars run back through the same shapes, evenly, in half the time the
 * close spends growing them, and the head stays shut until that morph ends.
 * The stem then eases out over the time that is left.
 * The tween that uses this ease must last `fernSeconds * (1 - from)`.
 */
export function navFernOpenEase(from: number, fernSeconds: number): (time: number) => number {
  const start = clamp01(from);
  const span = 1 - start;
  if (span <= 1e-6) return () => 1;

  // power1.out from 1 to 0 is progress = (1 - t)^2, so the grow is the slow tail.
  const growSeconds = fernSeconds * Math.sqrt(BURGER_GROW);
  const startReveal = 1 - smoothstep(start / BURGER_GROW);
  const reverseSeconds =
    startReveal <= 0 || fernSeconds <= 0 ? 0 : (growSeconds / BURGER_REVERSE_RATE) * startReveal;
  const totalSeconds = fernSeconds * span;
  const split = totalSeconds > 0 ? Math.min(0.85, reverseSeconds / totalSeconds) : 0;
  if (split <= 1e-6) return power1Out;

  return (time: number) => {
    const t = clamp01(time);
    const progress =
      t <= split
        ? BURGER_GROW * inverseSmoothstep(1 - startReveal * (1 - t / split))
        : BURGER_GROW + (1 - BURGER_GROW) * power1Out((t - split) / (1 - split));
    return (progress - start) / span;
  };
}

/**
 * The bars grow out of one circle at the centre. Early on, all three
 * shapes are that circle; they then separate and stretch into the bars.
 */
export function burgerForms(reveal: number): readonly BurgerBar[] {
  const finals = burgerBars();
  const middle = finals[1];
  if (!middle) return [];
  const u = clamp01(reveal);
  const appear = smoothstep(Math.min(1, u / 0.38));
  const split = smoothstep(clamp01((u - 0.28) / 0.72));
  const diameter = BURGER_DOT * appear;
  const cx = middle.x + middle.w / 2;
  const cy = middle.y + middle.h / 2;
  return finals.map((bar) => {
    const w = diameter + (bar.w - diameter) * split;
    const h = diameter + (bar.h - diameter) * split;
    const yCenter = cy + (bar.y + bar.h / 2 - cy) * split;
    const radius = h / 2 + (bar.radius - h / 2) * split;
    return { x: cx - w / 2, y: yCenter - h / 2, w, h, radius };
  });
}

function mixHex(from: string, to: string, amount: number): string {
  const start = Number.parseInt(from.slice(1), 16);
  const end = Number.parseInt(to.slice(1), 16);
  const t = clamp01(amount);
  const channel = (shift: number): number => {
    const fromChannel = (start >> shift) & 255;
    const toChannel = (end >> shift) & 255;
    return Math.round(fromChannel + (toChannel - fromChannel) * t);
  };
  const mixed = (channel(16) << 16) | (channel(8) << 8) | channel(0);
  return `#${mixed.toString(16).padStart(6, "0").toUpperCase()}`;
}

/** End colour of each bar. 0 is resting green, 1 is the hover brown. */
export function burgerEndColor(hover: number): string {
  return mixHex(BURGER_REST, BURGER_HOVER, hover);
}

function burgerHoverOf(canvas: HTMLCanvasElement): BurgerHover {
  const node = canvas as HTMLCanvasElement & { burgerHover?: BurgerHover };
  if (!node.burgerHover) node.burgerHover = { mix: 0 };
  return node.burgerHover;
}

function resolveHover(canvas: HTMLCanvasElement, options?: NavFernDrawOptions): number {
  const state = burgerHoverOf(canvas);
  if (options?.hover !== undefined) state.mix = clamp01(options.hover);
  else if (options?.hovered !== undefined) state.mix = options.hovered ? 1 : 0;
  return state.mix;
}

function drawExactStem(ctx: CanvasRenderingContext2D): void {
  ctx.beginPath();
  ctx.moveTo(STEM_TOP, 0);
  ctx.bezierCurveTo(70, 83, 92, 167, STEM_X + HOOK, STEM_Y - HOOK);
  ctx.quadraticCurveTo(STEM_X, STEM_Y + HOOK, STEM_X - HOOK, STEM_Y - HOOK);
  ctx.bezierCurveTo(82, 167, 60, 83, 0, 0);
  ctx.closePath();
  ctx.fillStyle = STEM_COLOR;
  ctx.strokeStyle = STEM_COLOR;
  ctx.lineWidth = 1;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.fill();
  ctx.stroke();
}

function drawLoop(ctx: CanvasRenderingContext2D, loop: readonly Pt[]): void {
  const first = loop[0];
  if (!first) return;
  ctx.beginPath();
  ctx.moveTo(first.x, first.y);
  for (let index = 1; index < loop.length; index += 1) {
    const point = loop[index];
    if (point) ctx.lineTo(point.x, point.y);
  }
  ctx.closePath();
  ctx.fillStyle = STEM_COLOR;
  ctx.strokeStyle = STEM_COLOR;
  ctx.lineWidth = 1;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.fill();
  ctx.stroke();
}

function drawBurger(ctx: CanvasRenderingContext2D, hover: number, reveal: number): void {
  ctx.save();
  const to = burgerEndColor(hover);
  for (const bar of burgerForms(reveal)) {
    if (bar.w < 0.5 || bar.h < 0.5) continue;
    const gradient = ctx.createLinearGradient(bar.x, bar.y, bar.x + bar.w, bar.y);
    gradient.addColorStop(0, BURGER_FADE_COLORS.from);
    gradient.addColorStop(1, to);
    ctx.beginPath();
    ctx.roundRect(bar.x, bar.y, bar.w, bar.h, Math.min(bar.radius, bar.w / 2, bar.h / 2));
    ctx.fillStyle = gradient;
    ctx.fill();
  }
  ctx.restore();
}

/** Redraw the ribbon. Progress 0 is the spiral; 1 is the legacy stem. */
export function drawNavFern(
  canvas: HTMLCanvasElement,
  progress: number,
  options?: NavFernDrawOptions,
): void {
  const p = clamp01(progress);
  canvas.dataset.fernProgress = String(p);
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (p >= 1) {
    drawExactStem(ctx);
    return;
  }

  drawLoop(ctx, navFernLoop(p));
  const reveal = burgerReveal(p);
  if (reveal > 0) drawBurger(ctx, resolveHover(canvas, options), reveal);
}

/** Resting spiral only. Ignores hover once the ribbon has started to unwrap. */
export function paintNavFernHover(canvas: HTMLCanvasElement, hover: number): void {
  const progress = Number(canvas.dataset.fernProgress ?? "0");
  if (!Number.isFinite(progress) || progress > 0.02) return;
  drawNavFern(canvas, 0, { hover });
}

/** Rollover mix for this canvas, so a new hover fade continues from the current colour. */
export function burgerHoverState(canvas: HTMLCanvasElement): BurgerHover {
  return burgerHoverOf(canvas);
}
