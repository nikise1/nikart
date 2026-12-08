"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { NAV_TIMING, itemsCloseDuration } from "@/lib/nav-timing";
import { killNavTweens, navFernTween } from "@/lib/nav-animations";
import { drawNavFern, navFernOpenEase } from "@/lib/nav-fern";
import { useNavStore } from "@/store/nav-store";
import type { NavPhase } from "@/store/nav-types";
import type { DataNode } from "@/lib/data/schema";

const CURVE_MOD_X = 148;
const EXTRA_WIDTH = 20;
/** First unfurl begins smaller, and fully off the top-left of the page. */
const INTRO_SCALE = 0.64;
const INTRO_X = -68;
const INTRO_Y = -46;

interface UseNavAnimatorOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  phase: NavPhase;
  numItems: number;
  items: DataNode[];
  /** Whether the back button should be clickable once the curl has furled. */
  revealButton: boolean;
}

function fernDuration(portion: number): number {
  const reduce =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return 0;
  return NAV_TIMING.fern * Math.max(0, Math.min(1, portion));
}

function placeFern(canvas: HTMLCanvasElement, intro: boolean): void {
  gsap.set(canvas, {
    left: 0,
    top: 0,
    x: intro ? INTRO_X : 0,
    y: intro ? INTRO_Y : 0,
    scale: intro ? INTRO_SCALE : 1,
    transformOrigin: "0 0",
  });
}

function setCurlButton(button: HTMLButtonElement, visible: boolean): void {
  gsap.set(button, { left: 0, top: 0 });
  if (visible) {
    button.dataset.busy = "0";
    button.style.display = "block";
    button.style.pointerEvents = "auto";
    return;
  }
  button.style.display = "none";
  button.style.pointerEvents = "none";
}

/**
 * Central nav animation orchestrator — mirrors legacy nav-view.js doAni().
 * The fern is one canvas ribbon the whole time: a crozier at rest, the stem when open.
 */
export function useNavAnimator({
  containerRef,
  phase,
  numItems,
  items,
  revealButton,
}: UseNavAnimatorOptions): void {
  const widthCache = useRef<Map<string, number>>(new Map());
  const fernProgress = useRef(0);

  useGSAP(
    () => {
      // Default phase is closed. Startup sets the real phase in the same commit;
      // drawing here would paint the resting spiral before that phase is applied.
      if (!useNavStore.getState().navReady) return;

      const scope = containerRef.current;
      if (!scope) return;

      killNavTweens(scope);

      const canvas = scope.querySelector<HTMLCanvasElement>('[data-component="NavCanvas"]');
      const button = scope.querySelector<HTMLButtonElement>('[data-component="NavButton"]');
      const itemsContainer = scope.querySelector<HTMLUListElement>('[data-component="NavItems"]');
      const itemEls = scope.querySelectorAll<HTMLLIElement>(".nav-item");

      if (!canvas || !button || !itemsContainer) return;

      const { onItemsOutComplete, onCanvasCloseComplete, onOpenComplete } = useNavStore.getState();
      const hovered = (): boolean => button.matches(":hover");

      const intro = useNavStore.getState().introOpen;
      placeFern(canvas, intro && phase !== "opening");

      if (phase === "opening") {
        gsap.set(itemsContainer, { display: "block" });
        setCurlButton(button, false);

        const from = fernProgress.current;
        const introStart = intro && from < 0.05;
        const duration = fernDuration(1 - from);
        const stem = navFernTween(canvas, from);
        gsap.fromTo(
          stem,
          { progress: from },
          {
            progress: 1,
            duration,
            ease: navFernOpenEase(from, NAV_TIMING.fern),
            onUpdate: () => {
              fernProgress.current = stem.progress;
              drawNavFern(canvas, stem.progress, { hovered: hovered() });
            },
            onComplete: () => {
              fernProgress.current = 1;
              drawNavFern(canvas, 1);
              placeFern(canvas, false);
              useNavStore.setState({ introOpen: false });
            },
          },
        );
        if (introStart && duration > 0) {
          gsap.fromTo(
            canvas,
            { scale: INTRO_SCALE, x: INTRO_X, y: INTRO_Y },
            { scale: 1, x: 0, y: 0, duration: duration * 0.55, ease: "power2.out" },
          );
        }

        itemEls.forEach((el, i) => {
          const itemId = items[i]?.id ?? String(i);
          const delay = duration + i * NAV_TIMING.staggerIn;

          gsap.set(el, { autoAlpha: 0, width: 0 });

          gsap.delayedCall(delay, () => {
            if (useNavStore.getState().navPhase !== "opening") return;

            if (!widthCache.current.has(itemId)) {
              gsap.set(el, { width: "auto", autoAlpha: 0 });
              const measured = el.offsetWidth + EXTRA_WIDTH;
              widthCache.current.set(itemId, measured);
              gsap.set(el, { width: 0, autoAlpha: 0 });
            }

            const fraction = (i + 1) / numItems;
            const marginLeft = (Math.sqrt(fraction * 2) / 2) * CURVE_MOD_X;
            const targetWidth = widthCache.current.get(itemId) ?? 0;

            gsap.set(el, { marginLeft });
            gsap.fromTo(
              el,
              { width: 0, autoAlpha: 1 },
              { width: targetWidth, autoAlpha: 1, duration: NAV_TIMING.itemIn },
            );
          });
        });

        const lastDelay = duration + (numItems - 1) * NAV_TIMING.staggerIn;
        gsap.delayedCall(lastDelay + NAV_TIMING.itemIn, () => {
          if (useNavStore.getState().navPhase === "opening") {
            onOpenComplete();
          }
        });
      } else if (phase === "closing-items") {
        // Stem stays fully drawn while the labels collapse. It coils on the next phase.
        const totalOut = itemsCloseDuration(numItems);
        gsap.delayedCall(totalOut, () => {
          if (useNavStore.getState().navPhase === "closing-items") {
            gsap.set(itemsContainer, { display: "none" });
            onItemsOutComplete();
          }
        });

        itemEls.forEach((el, i) => {
          const delay = (numItems - 1 - i) * NAV_TIMING.staggerOut;
          gsap.delayedCall(delay, () => {
            if (useNavStore.getState().navPhase !== "closing-items") return;
            gsap.to(el, { width: 0, duration: NAV_TIMING.itemOut });
          });
        });
      } else if (phase === "closing-canvas") {
        const from = fernProgress.current;
        const finish = (): void => {
          fernProgress.current = 0;
          drawNavFern(canvas, 0, { hovered: hovered() });
          setCurlButton(button, revealButton);
          onCanvasCloseComplete();
        };

        if (from < 0.001) {
          finish();
          return;
        }

        setCurlButton(button, false);
        const stem = navFernTween(canvas, from);
        gsap.to(stem, {
          progress: 0,
          duration: fernDuration(from),
          ease: "power1.out",
          onUpdate: () => {
            fernProgress.current = stem.progress;
            drawNavFern(canvas, stem.progress, { hovered: hovered() });
          },
          onComplete: finish,
        });
      } else if (phase === "closed") {
        fernProgress.current = 0;
        gsap.set(itemsContainer, { display: "none" });
        drawNavFern(canvas, 0, { hovered: hovered() });
        setCurlButton(button, revealButton);
      } else if (phase === "open") {
        fernProgress.current = 1;
        drawNavFern(canvas, 1);
        gsap.set(itemsContainer, { display: "block" });
        setCurlButton(button, false);
      }
    },
    { scope: containerRef, dependencies: [phase, numItems, items, revealButton] },
  );
}
