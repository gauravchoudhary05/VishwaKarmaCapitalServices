"use client";

import Image from "next/image";
import { useState } from "react";
import type { PartnerItem } from "@/data/content";

interface PartnerLogoTileProps {
  readonly item: PartnerItem;
  readonly darkContext?: boolean;
}

export function PartnerLogoTile({
  item,
  darkContext = false,
}: PartnerLogoTileProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      className={`group flex h-full flex-col items-center justify-between rounded-lg bg-surface p-4 text-center transition-all duration-200 hover:-translate-y-0.5 ${
        darkContext
          ? "border border-white/15 hover:shadow-[0_12px_28px_-6px_rgba(0,0,0,0.45)]"
          : "border border-hairline hover:border-navy/30 hover:shadow-[0_10px_26px_-8px_rgba(15,35,66,0.14)]"
      }`}
    >
      <div className="flex h-12 w-full items-center justify-center px-1">
        {item.logoSrc && !imageError ? (
          <Image
            src={item.logoSrc}
            alt={item.name}
            width={140}
            height={36}
            loading="eager"
            onError={() => setImageError(true)}
            className="max-h-9 w-auto max-w-[128px] object-contain opacity-100 grayscale-0 transition-all duration-200 [@media(hover:hover)]:grayscale [@media(hover:hover)]:opacity-80 [@media(hover:hover)]:hover:grayscale-0 [@media(hover:hover)]:hover:opacity-100 [@media(hover:hover)]:group-hover:grayscale-0 [@media(hover:hover)]:group-hover:opacity-100 sm:max-w-[144px]"
          />
        ) : (
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-brass/50 bg-navy font-serif text-xs font-semibold tracking-wide text-alabaster">
            {item.monogram}
          </span>
        )}
      </div>

      <span className="mt-2.5 text-xs leading-snug font-medium text-navy">
        {item.name}
      </span>
    </div>
  );
}
