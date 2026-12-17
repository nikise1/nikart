import type { MouseEvent, ReactNode } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { DataNode } from "@/lib/data/schema";
import {
  THUMB_BLOOM,
  THUMB_BUD,
  THUMB_EXITING_ATTR,
  THUMB_OPEN,
  THUMB_TEXT_CLIP_HIDDEN,
  THUMB_TEXT_CLIP_SHOWN,
  thumbExit,
  thumbMotion,
} from "./thumbnail-bloom";
import { ThumbnailItem } from "./thumbnail-item";

const routerPush = vi.hoisted(() => vi.fn());
const gsapFromTo = vi.hoisted(() => vi.fn());
const gsapTo = vi.hoisted(() => vi.fn());
const gsapSet = vi.hoisted(() => vi.fn());
const gsapKill = vi.hoisted(() => vi.fn());
const observers = vi.hoisted(() => [] as MockObserver[]);
let reduceMotion = false;
let offsetParent: Element | null = document.body;
let observeInView = true;

class MockObserver {
  callback: IntersectionObserverCallback;
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    observers.push(this);
  }
  observe = (target: Element): void => {
    if (!observeInView) return;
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

vi.mock("@/navigation", () => ({
  useRouter: () => ({ push: routerPush }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    onClick,
  }: {
    href: string;
    children: ReactNode;
    onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  }) => (
    <a href={href} onClick={onClick}>
      {children}
    </a>
  ),
}));

const item: DataNode = {
  id: "spark",
  type: "vid",
  title: { en: "Spark", es: "Chispa" },
};

function report(intersectionRatio: number) {
  const target = document.querySelector("[data-component='ThumbnailItem']");
  observers[0]?.callback(
    [
      {
        isIntersecting: intersectionRatio > 0,
        intersectionRatio,
        target,
      } as unknown as IntersectionObserverEntry,
    ],
    observers[0] as never,
  );
}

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
    observeInView = true;
    observers.length = 0;
    gsapFromTo.mockClear();
    gsapTo.mockClear();
    gsapSet.mockClear();
    gsapKill.mockClear();
    routerPush.mockClear();
    document.documentElement.removeAttribute(THUMB_EXITING_ATTR);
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

  it("fades the row when less than a quarter of it is in view", () => {
    renderItem();
    gsapTo.mockClear();

    report(THUMB_BLOOM.viewRatio - 0.01);

    const motion = thumbExit();
    const row = document.querySelector("[data-component='ThumbnailItem']");
    expect(gsapTo).toHaveBeenCalledWith(
      row,
      expect.objectContaining({
        opacity: 0,
        duration: motion.duration,
        ease: THUMB_BLOOM.fadeEase,
      }),
    );
    const tween = gsapTo.mock.calls.find((call) => call[1]?.opacity === 0)?.[1];
    expect(tween).not.toHaveProperty("y");
    expect(tween).not.toHaveProperty("rotation");
    expect(motion.duration).toBe(0.333);
  });

  it("waits for a quarter of the row before it blooms", () => {
    observeInView = false;
    renderItem();

    report(0.2);
    expect(gsapFromTo).not.toHaveBeenCalled();

    report(THUMB_BLOOM.viewRatio);
    expect(gsapFromTo).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ ...THUMB_BUD }),
      expect.objectContaining({ ...THUMB_OPEN }),
    );
  });

  it("blooms again once a quarter of a folded row is back in view", () => {
    renderItem();
    report(0.2);
    gsapFromTo.mockClear();

    report(0.6);

    expect(gsapFromTo).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ ...THUMB_BUD }),
      expect.objectContaining({ ...THUMB_OPEN }),
    );
  });

  it("fades on click, then opens the thumbnail", () => {
    renderItem();
    gsapTo.mockClear();

    fireEvent.click(screen.getByRole("link", { name: /Spark/ }));

    const fade = gsapTo.mock.calls.find((call) => call[1]?.opacity === 0);
    expect(fade?.[1]).toMatchObject({
      opacity: 0,
      duration: THUMB_BLOOM.fadeOut,
      ease: THUMB_BLOOM.fadeEase,
    });
    expect(fade?.[1]).not.toHaveProperty("y");
    expect(fade?.[1]).not.toHaveProperty("rotation");
    fade?.[1].onComplete();
    expect(routerPush).toHaveBeenCalledWith("/art/install/spark", {
      transitionTypes: ["nav-forward"],
    });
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
