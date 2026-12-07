"use client";

import type { MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { NAV_FERN_HIT, burgerHoverState, paintNavFernHover } from "@/lib/nav-fern";

interface NavButtonProps {
  readonly onNavigateHome: () => void;
}

const HOVER_FADE = 0.3;

function hoverFadeDuration(): number {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;
  return HOVER_FADE;
}

function paintHover(event: MouseEvent<HTMLButtonElement>, hovered: boolean): void {
  const canvas = event.currentTarget.parentElement?.querySelector<HTMLCanvasElement>(
    '[data-component="NavCanvas"]',
  );
  if (!canvas) return;
  const hover = burgerHoverState(canvas);
  gsap.to(hover, {
    mix: hovered ? 1 : 0,
    duration: hoverFadeDuration(),
    ease: "power1.out",
    overwrite: true,
    onUpdate: () => {
      paintNavFernHover(canvas, hover.mix);
    },
  });
}

/** Hit target for the closed spiral. The spiral itself is drawn on the nav canvas. */
export function NavButton({ onNavigateHome }: NavButtonProps) {
  return (
    <button
      onClick={onNavigateHome}
      onMouseEnter={(event) => paintHover(event, true)}
      onMouseLeave={(event) => paintHover(event, false)}
      data-component="NavButton"
      className="absolute top-0 left-0 z-10 cursor-pointer border-none bg-transparent indent-[-2000px]"
      style={{ display: "none", width: NAV_FERN_HIT.width, height: NAV_FERN_HIT.height }}
      aria-label="Back to main menu"
    >
      Menu
    </button>
  );
}
