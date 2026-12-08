"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap, useGSAP } from "@/lib/gsap";
import { imgUrl } from "@/lib/assets";
import { localize } from "@/lib/data/content";
import type { DataNode, Locale } from "@/lib/data/schema";
import {
  THUMB_BLOOM,
  THUMB_BUD,
  THUMB_OPEN,
  THUMB_TEXT_CLIP_HIDDEN,
  THUMB_TEXT_CLIP_SHOWN,
  enteredLate,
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
  const isInViewRef = useRef(false);
  const title = localize(item.title, locale);

  const stop = () => {
    if (imgRef.current) gsap.killTweensOf(imgRef.current);
    if (labelRef.current) gsap.killTweensOf(labelRef.current);
  };

  const setBud = () => {
    stop();
    if (imgRef.current) gsap.set(imgRef.current, { ...THUMB_BUD });
    if (labelRef.current) gsap.set(labelRef.current, { clipPath: THUMB_TEXT_CLIP_HIDDEN });
  };

  const setOpen = () => {
    stop();
    if (imgRef.current) gsap.set(imgRef.current, { ...THUMB_OPEN });
    if (labelRef.current) gsap.set(labelRef.current, { clipPath: THUMB_TEXT_CLIP_SHOWN });
  };

  const playBloom = (late: boolean) => {
    const img = imgRef.current;
    const label = labelRef.current;
    if (!img || !label) return;

    const motion = thumbMotion(index, late, prefersReducedMotion());
    if (motion.flower === 0) {
      setOpen();
      return;
    }

    stop();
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
        ease: "power1.out",
        overwrite: true,
      },
    );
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

          if (entry.isIntersecting) {
            if (isInViewRef.current) return;
            isInViewRef.current = true;
            playBloom(enteredLate(mountedAt, performance.now()));
            return;
          }

          // Skip reset when a hidden ancestor (e.g. nav open) clips the item — avoids replay on unhide.
          if (itemEl.offsetParent === null) return;

          isInViewRef.current = false;
          setBud();
        },
        { threshold: 0.01 },
      );

      observer.observe(itemEl);

      return () => {
        observer.disconnect();
        isInViewRef.current = false;
      };
    },
    { scope: ref, dependencies: [item.id, index] },
  );

  return (
    <li ref={ref} data-component="ThumbnailItem" className="group relative h-[100px] list-none">
      <Link href={href} className="flex h-full items-center" transitionTypes={["nav-forward"]}>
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
