"use client";
/* One generated HD icon set for navigation and service/industry labels. */
import type { NavIcon } from "@/lib/global-nav";

export function NavGlyph({ name, size = 18 }: { name: NavIcon; size?: number }) {
  return (
    <img
      src={`/icons/nav/${name}.webp`}
      alt=""
      width={size}
      height={size}
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      style={{ width: size, height: size, objectFit: "contain", display: "block" }}
    />
  );
}
