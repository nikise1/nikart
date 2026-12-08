"use client";

import type { MouseEvent as ReactMouseEvent } from "react";
import { useRef } from "react";
import Link from "next/link";
import { useRouter } from "@/navigation";
import { gsap, useGSAP } from "@/lib/gsap";
import { imgUrl } from "@/lib/assets";
import { localize } from "@/lib/data/content";
import type { DataNode, Locale } from "@/lib/data/schema";
import {
  THUMB_BLOOM,
  THUMB_BUD,
  THUMB_FALLING_ATTR,
  THUMB_FALL_EVENT,
  THUMB_OPEN,
  THUMB_TEXT_CLIP_HIDDEN,
  THUMB_TEXT_CLIP_SHOWN,
  enteredLate,
  thumbExit,
  thumbMotion,
} from "./thumbnail-bloom";

interface ThumbnailItemProps {
  readonly item: DataNode;
  readonly locale: Locale;
  readonly href: string;
  readonly index: number;
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ThumbnailItem({ item, locale, href, index }: ThumbnailItemProps) {
  const ref = useRef<HTMLLIElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const openRef = useRef(false);
  const labelLiveRef = useRef(false);
  const lastRatioRef = useRef(-1);
  const router = useRouter();
  const title = localize(item.title, locale);

  const stop = () => {
    if (ref.current) gsap.killTweensOf(ref.current);
    if (imgRef.current) gsap.killTweensOf(imgRef.current);
    if (labelRef.current) gsap.killTweensOf(labelRef.current);
  };

  const resetRow = () => {
    if (ref.current) gsap.set(ref.current, { x: 0, y: 0, rotation: 0, opacity: 1 });
  };

  const setBud = () => {
    stop();
    resetRow();
    if (imgRef.current) gsap.set(imgRef.current, { ...THUMB_BUD });
    if (labelRef.current) gsap.set(labelRef.current, { clipPath: THUMB_TEXT_CLIP_HIDDEN });
  };

  const setOpen = () => {
    stop();
    resetRow();
    if (imgRef.current) gsap.set(imgRef.current, { ...THUMB_OPEN });
    if (labelRef.current) gsap.set(labelRef.current, { clipPath: THUMB_TEXT_CLIP_SHOWN });
  };

  const playBloom = (late: boolean) => {
    const img = imgRef.current;
    const label = labelRef.current;
    if (!img || !label) return;

    const motion = thumbMotion(index, late, prefersReducedMotion());
    labelLiveRef.current = false;
    if (motion.flower === 0) {
      setOpen();
      labelLiveRef.current = true;
      return;
    }

    stop();
    resetRow();
    gsap.fromTo(
      img,
      { ...THUMB_BUD },
      {
        ...THUMB_OPEN,
        duration: motion.flower,
        delay: motion.delay,
        ease: THUMB_BLOOM.ease,
        overwrite: true,
      },
    );
    gsap.fromTo(
      label,
      { clipPath: THUMB_TEXT_CLIP_HIDDEN },
      {
        clipPath: THUMB_TEXT_CLIP_SHOWN,
        duration: motion.text,
        delay: motion.textDelay,
        ease: THUMB_BLOOM.textEase,
        overwrite: true,
        onStart: () => {
          labelLiveRef.current = true;
        },
      },
    );
  };

  const playFall = (onComplete?: () => void) => {
    const row = ref.current;
    const motion = thumbExit(prefersReducedMotion());
    labelLiveRef.current = false;
    if (!row || motion.duration === 0) {
      onComplete?.();
      return;
    }

    openRef.current = false;
    stop();
    gsap.to(row, {
      y: motion.y,
      rotation: motion.rotation,
      opacity: motion.opacity,
      duration: motion.duration,
      ease: THUMB_BLOOM.fallEase,
      transformOrigin: "100% 0%",
      overwrite: true,
      ...(onComplete ? { onComplete } : {}),
    });
  };

  const handleClick = (event: ReactMouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    if (prefersReducedMotion()) return;
    event.preventDefault();
    if (document.documentElement.hasAttribute(THUMB_FALLING_ATTR)) return;
    document.documentElement.setAttribute(THUMB_FALLING_ATTR, "");
    window.dispatchEvent(new CustomEvent(THUMB_FALL_EVENT, { detail: { href } }));
  };

  useGSAP(
    () => {
      const itemEl = ref.current;
      if (prefersReducedMotion()) {
        setOpen();
        return;
      }

      const mountedAt = performance.now();
      setBud();
      if (!itemEl) return;

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          // A hidden ancestor (nav open) reports the row as gone. Leave it so unhide does not replay.
          if (itemEl.offsetParent === null) return;

          const ratio =
            typeof entry.intersectionRatio === "number"
              ? entry.intersectionRatio
              : entry.isIntersecting
                ? 1
                : 0;
          const previous = lastRatioRef.current;
          lastRatioRef.current = ratio;
          const falling = previous >= 0 && ratio < previous;

          if (entry.isIntersecting && !openRef.current && !falling) {
            openRef.current = true;
            playBloom(enteredLate(mountedAt, performance.now()));
            return;
          }

          const left = !entry.isIntersecting || (falling && ratio <= THUMB_BLOOM.exitRatio);
          if (openRef.current && left) {
            playFall();
          }
        },
        { threshold: [0.01, THUMB_BLOOM.exitRatio] },
      );

      const onFall = (event: Event) => {
        const detail = (event as CustomEvent<{ href?: string }>).detail;
        const path = href.startsWith(`/${locale}/`) ? href.slice(locale.length + 1) : href;
        playFall(
          detail?.href === href
            ? () => {
                router.push(path, { transitionTypes: ["nav-forward"] });
              }
            : undefined,
        );
      };

      observer.observe(itemEl);
      window.addEventListener(THUMB_FALL_EVENT, onFall);

      return () => {
        observer.disconnect();
        window.removeEventListener(THUMB_FALL_EVENT, onFall);
        document.documentElement.removeAttribute(THUMB_FALLING_ATTR);
        openRef.current = false;
        labelLiveRef.current = false;
      };
    },
    { scope: ref, dependencies: [item.id, index] },
  );

  return (
    <li ref={ref} data-component="ThumbnailItem" className="group relative h-[100px] list-none">
      <Link
        href={href}
        className="flex h-full items-center"
        transitionTypes={["nav-forward"]}
        onClick={handleClick}
      >
        <span className="flex w-[150px] shrink-0 items-center justify-end pr-2.5">
          <span
            ref={labelRef}
            data-thumb="label"
            className="w-max max-w-full text-right text-sm text-[#1C6B00] transition-[color,text-shadow] duration-300 group-hover:text-[#4F3E2D] group-hover:[text-shadow:0_0_2px_#cc813a]"
          >
            {title}
          </span>
        </span>
        <div
          ref={imgRef}
          data-thumb="picture"
          className="relative h-[90px] w-[120px] shrink-0 overflow-hidden rounded border border-[rgba(28,107,0,0.5)] transition-[border-color,box-shadow] duration-300 group-hover:border-[#A8682B] group-hover:shadow-[0_0_3px_#A8682B]"
        >
          {/* oxlint-disable-next-line nextjs/no-img-element */}
          <img
            src={imgUrl(item.id)}
            alt={title}
            width={120}
            height={90}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>
    </li>
  );
}
