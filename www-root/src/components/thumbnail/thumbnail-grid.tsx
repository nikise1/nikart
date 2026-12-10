"use client";

import { thumbMenuItems } from "@/lib/data/content";
import { useTouchDevice } from "@/lib/touch-device";
import { thumbEntranceCss } from "./thumbnail-bloom";
import { ThumbnailItem } from "./thumbnail-item";
import type { MenuItem, Locale } from "@/lib/data/schema";

interface ThumbnailGridProps {
  menu: MenuItem;
  locale: Locale;
  basePath: string;
}

export function ThumbnailGrid({ menu, locale, basePath }: ThumbnailGridProps) {
  const touchDevice = useTouchDevice();
  const items = thumbMenuItems(menu.menu, touchDevice);

  return (
    <div className="overflow-x-clip">
      <style>{thumbEntranceCss()}</style>
      <ul
        data-component="ThumbnailGrid"
        className="my-10 mr-4 ml-auto flex w-max flex-col gap-10 p-0"
      >
        {items.map((item, index) => (
          <ThumbnailItem
            key={item.id}
            item={item}
            locale={locale}
            href={`/${locale}/${basePath}/${item.id}`}
            index={index}
          />
        ))}
      </ul>
    </div>
  );
}
