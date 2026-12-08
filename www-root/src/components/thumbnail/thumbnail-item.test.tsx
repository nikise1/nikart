import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DataNode } from "@/lib/data/schema";
import {
  THUMB_BLOOM,
  THUMB_BUD,
  THUMB_OPEN,
  THUMB_TEXT_CLIP_HIDDEN,
  THUMB_TEXT_CLIP_SHOWN,
  thumbExit,
  thumbMotion,
} from "./thumbnail-bloom";
import { ThumbnailItem } from "./thumbnail-item";

const gsapFromTo = vi.hoisted(() => vi.fn());
const gsapTo = vi.hoisted(() => vi.fn());
const gsapSet = vi.hoisted(() => vi.fn());
const gsapKill = vi.hoisted(() => vi.fn());
const observers = vi.hoisted(() => [] as MockObserver[]);
let reduceMotion = false;
let offsetParent: Element | null = document.body;

class MockObserver {
  callback: IntersectionObserverCallback;
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    observers.push(this);
  }
  observe = (target: Element): void => {
    this.callback(
      [{ isIntersecting: true, target } as unknown as IntersectionObserverEntry],
      this as never,
    );
  };
  unobserve = (): void => {};
  disconnect = (): void => {};
  takeRecords = (): IntersectionObserverEntry[] => [];
  root = null;
  rootMargin = "";
  thresholds = [0.01];
}

vi.mock("@/lib/gsap", async () => {
  const React = await vi.importActual<typeof import("react")>("react");
  return {
    gsap: {
      fromTo: gsapFromTo,
      to: gsapTo,
      set: gsapSet,
      killTweensOf: gsapKill,
    },
    useGSAP: (callback: () => void, config?: { dependencies?: unknown[] }) => {
      /* oxlint-disable react/exhaustive-deps -- test mock of useGSAP */
      React.useLayoutEffect(() => {
        callback();
      }, config?.dependencies);
      /* oxlint-enable react/exhaustive-deps */
    },
  };
});

vi.mock("next/link", () => ({
  default: ({ href, children }: { href: string; children: ReactNode }) => (
    <a href={href}>{children}</a>
  ),
}));

const item: DataNode = {
  id: "spark",
  type: "vid",
  title: { en: "Spark", es: "Chispa" },
};

function renderItem(index = 2) {
  return render(
    <ThumbnailItem item={item} locale="en" href="/en/art/install/spark" index={index} />,
  );
}

describe("ThumbnailItem", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  beforeEach(() => {
    reduceMotion = false;
    offsetParent = document.body;
    observers.length = 0;
    gsapFromTo.mockClear();
    gsapTo.mockClear();
    gsapSet.mockClear();
    gsapKill.mockClear();
    vi.stubGlobal("IntersectionObserver", MockObserver as unknown as typeof IntersectionObserver);
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: reduceMotion && query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    Object.defineProperty(HTMLElement.prototype, "offsetParent", {
      configurable: true,
      get() {
        return offsetParent;
      },
    });
  });

  it("blooms the picture from the right edge, then wipes the label from the picture", () => {
    renderItem(2);

    const motion = thumbMotion(2, false);
    const picture = gsapFromTo.mock.calls.find((call) => call[1]?.scale === THUMB_BUD.scale);
    const label = gsapFromTo.mock.calls.find(
      (call) => call[1]?.clipPath === THUMB_TEXT_CLIP_HIDDEN,
    );

    expect(picture?.[1]).toEqual(THUMB_BUD);
    expect(picture?.[2]).toMatchObject({
      ...THUMB_OPEN,
      duration: motion.flower,
      delay: motion.delay,
      ease: THUMB_BLOOM.ease,
    });
    expect(label?.[2]).toMatchObject({
      clipPath: THUMB_TEXT_CLIP_SHOWN,
      duration: motion.text,
      delay: motion.textDelay,
      ease: THUMB_BLOOM.textEase,
    });
    expect(motion.textDelay).toBeGreaterThanOrEqual(motion.delay + motion.flower);
    expect(screen.getByRole("link", { name: /Spark/ })).toHaveAttribute(
      "href",
      "/en/art/install/spark",
    );
  });

  it("uses the short ripple when the row scrolls in after the opening cascade", () => {
    let now = 5_000;
    vi.spyOn(performance, "now").mockImplementation(() => now);
    renderItem(5);
    gsapFromTo.mockClear();

    now = 5_000 + THUMB_BLOOM.cascadeGraceMs + 50;
    const itemEl = document.querySelector("[data-component='ThumbnailItem']");
    observers[0]?.callback(
      [{ isIntersecting: false, target: itemEl } as unknown as IntersectionObserverEntry],
      observers[0] as never,
    );
    observers[0]?.callback(
      [{ isIntersecting: true, target: itemEl } as unknown as IntersectionObserverEntry],
      observers[0] as never,
    );

    const motion = thumbMotion(5, true);
    const picture = gsapFromTo.mock.calls.find((call) => call[1]?.scale === THUMB_BUD.scale);
    expect(picture?.[2]).toMatchObject({ delay: motion.delay });
    expect(motion.delay).toBe(THUMB_BLOOM.stagger);
  });

  it("shows the settled row when motion is reduced", () => {
    reduceMotion = true;
    renderItem();

    expect(gsapFromTo).not.toHaveBeenCalled();
    expect(gsapSet).toHaveBeenCalledWith(expect.anything(), THUMB_OPEN);
    expect(gsapSet).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ clipPath: THUMB_TEXT_CLIP_SHOWN }),
    );
  });

  it("shuts the label, then folds the picture, both faster than the bloom", () => {
    renderItem();
    const labelIn = gsapFromTo.mock.calls.find(
      (call) => call[1]?.clipPath === THUMB_TEXT_CLIP_HIDDEN,
    );
    labelIn?.[2].onStart();
    gsapTo.mockClear();
    gsapSet.mockClear();

    const itemEl = document.querySelector("[data-component='ThumbnailItem']");
    observers[0]?.callback(
      [
        {
          isIntersecting: true,
          intersectionRatio: THUMB_BLOOM.exitRatio,
          target: itemEl,
        } as unknown as IntersectionObserverEntry,
      ],
      observers[0] as never,
    );

    const motion = thumbExit(true);
    const picture = gsapTo.mock.calls.find((call) => call[1]?.scale === THUMB_BUD.scale);
    const label = gsapTo.mock.calls.find((call) => call[1]?.clipPath === THUMB_TEXT_CLIP_HIDDEN);

    expect(label?.[1]).toMatchObject({
      clipPath: THUMB_TEXT_CLIP_HIDDEN,
      duration: motion.text,
      ease: THUMB_BLOOM.textEaseOut,
    });
    expect(picture?.[1]).toMatchObject({
      ...THUMB_BUD,
      duration: motion.flower,
      delay: motion.flowerDelay,
      ease: THUMB_BLOOM.easeOut,
    });
    expect(motion.flowerDelay).toBe(motion.text);
    expect(motion.flower).toBeLessThan(THUMB_BLOOM.flower);
    expect(motion.text).toBeLessThan(THUMB_BLOOM.text);
    expect(gsapSet).not.toHaveBeenCalledWith(expect.anything(), THUMB_BUD);
  });

  it("folds the picture at once when the label has not opened yet", () => {
    renderItem();
    gsapTo.mockClear();
    gsapSet.mockClear();

    const itemEl = document.querySelector("[data-component='ThumbnailItem']");
    observers[0]?.callback(
      [{ isIntersecting: false, target: itemEl } as unknown as IntersectionObserverEntry],
      observers[0] as never,
    );

    const picture = gsapTo.mock.calls.find((call) => call[1]?.scale === THUMB_BUD.scale);
    expect(picture?.[1]).toMatchObject({ delay: 0, duration: THUMB_BLOOM.flowerOut });
    expect(gsapSet).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ clipPath: THUMB_TEXT_CLIP_HIDDEN }),
    );
  });

  it("does not replay when a hidden ancestor reports the row as out of view", () => {
    renderItem();
    gsapSet.mockClear();
    offsetParent = null;

    observers[0]?.callback(
      [{ isIntersecting: false, target: document.body } as unknown as IntersectionObserverEntry],
      observers[0] as never,
    );

    expect(gsapSet).not.toHaveBeenCalled();
    expect(gsapTo).not.toHaveBeenCalled();
  });
});
