/* Shared pieces for the AFS-layout homepage preview (19 Dec 2026).
   Spacing copied from the reference: container px-4 / sm:px-6 / lg:px-8, sections mt-14 lg:mt-20,
   header row mb-8 with the link on the right. Colours are the Jadeed editorial system. */
import { ArrowRight } from "@/components/glyphs";
import type { ReactNode } from "react";

export const wrap = "mx-auto w-full max-w-[1272px] px-4 sm:px-6 lg:px-8";
export const section = "mt-10 lg:mt-20";
export const kicker = "mb-2 text-[14px] font-medium text-[#2e7d3c]";
export const pillPrimary =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#a6e22e] px-6 text-[16px] font-medium text-[#0b1f10] no-underline transition-colors duration-200 hover:bg-[#98d420]";
export const pillOutline =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#c9d0c2] bg-[#fff] px-6 text-[16px] font-medium text-[#0b1f10] no-underline transition-colors duration-200 hover:border-[#0b1f10]";

export const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

export function SectionHead({
  id,
  eyebrow,
  title,
  accent,
  intro,
  link,
}: {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  intro?: string;
  link?: { href: string; label: string; external?: boolean };
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-1 sm:mb-8 sm:gap-4">
      <div className="max-w-[38rem]">
        <p className={kicker}>{eyebrow}</p>
        <h2 id={id} className="text-[30px] leading-[1.15] sm:text-[36px] lg:text-[40px]">
          {title} <span className="text-[#2e7d3c]">{accent}</span>
        </h2>
        {intro && <p className="mt-2 text-[17px] leading-[1.6] text-[#4a544a]">{intro}</p>}
      </div>
      {link && <TextLink {...link} />}
    </div>
  );
}

export function TextLink({ href, label, external, className = "" }: { href: string; label: string; external?: boolean; className?: string }) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#2e7d3c] underline decoration-[1.5px] underline-offset-4 hover:text-[#1f5a2c] ${className}`}
    >
      {label}
      <ArrowRight size={18} {...ic} className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}

/* Rating stars are the one place a filled shape is allowed (DESIGN-SYSTEM.md, icons). */
export function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" role="img" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M12 3.2l2.7 5.5 6 .9-4.35 4.25 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z"
            fill={i < Math.round(value) ? "#2e7d3c" : "none"}
            stroke="#2e7d3c"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex min-h-8 items-center rounded-full border border-[#e3e7dc] bg-[#fff] px-3 text-[13px] text-[#1f3a24]">{children}</span>;
}
