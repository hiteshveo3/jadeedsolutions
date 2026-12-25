import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/system/Icon";
import { cn } from "@/lib/utils";

/* Building blocks shared by every dashboard and portal screen. */

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="jd-head">
      <div>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="do">{actions}</div> : null}
    </div>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="jd-back">
      <Icon name="chevronRight" size={16} className="rotate-180" />
      {children}
    </Link>
  );
}

export function Panel({ title, action, children, className, padded = true }: { title?: string; action?: ReactNode; children: ReactNode; className?: string; padded?: boolean }) {
  return (
    <section className={cn("jd-card", className)} aria-label={title}>
      {title ? (
        <div className="jd-h2 px-4 pt-3.5 lg:px-6 lg:pt-4">
          <h2>{title}</h2>
          {action}
        </div>
      ) : null}
      <div className={padded ? cn("px-4 pb-4 lg:px-6 lg:pb-5", title ? "pt-2" : "pt-4 lg:pt-5") : undefined}>{children}</div>
    </section>
  );
}

export function EmptyState({ icon, title, body, children }: { icon: IconName; title: string; body: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center px-4 py-12 text-center">
      <span className="jd-tile !h-14 !w-14 !rounded-[18px]"><Icon name={icon} size={26} /></span>
      <h2 className="mt-4 text-[18px]">{title}</h2>
      <p className="jd-note mt-1 max-w-sm">{body}</p>
      {children ? <div className="mt-5">{children}</div> : null}
    </div>
  );
}

export function Note({ children, icon = "info", className }: { children: ReactNode; icon?: IconName; className?: string }) {
  return (
    <div className={cn("jd-say flex items-start gap-2.5", className)}>
      <Icon name={icon} size={18} className="mt-0.5 text-[#2e7d3c]" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** A small quiet label above a group of rows. */
export function Label({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-[14px] text-[#5a6156]", className)}>{children}</p>;
}

/* ------------------------------ the ring ------------------------------ */

export type RingPart = { label: string; value: number; color: string };

/** Four steps of one green, dark to light: enough apart to tell, never a second accent. */
export const RING = ["#143c1f", "#2e7d3c", "#7db36c", "#b5d09f"] as const;

/** One total drawn as a ring, each part an arc. The numbers are always in the legend beside it. */
export function Ring({ parts, value, label, small = false }: { parts: RingPart[]; value: ReactNode; label: string; small?: boolean }) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  const r = 44;
  const round = 2 * Math.PI * r;
  const live = parts.filter((part) => part.value > 0);
  const gap = live.length > 1 ? 9 : 0;
  let from = 0;
  return (
    <div className={cn("jd-ring", small && "s")}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#eef2e8" strokeWidth="7" />
        {live.map((part) => {
          const length = (part.value / total) * round;
          const at = from;
          from += length;
          return <circle key={part.label} data-arc cx="50" cy="50" r={r} fill="none" stroke={part.color} strokeWidth="7" strokeLinecap={gap ? "round" : "butt"} strokeDasharray={`${Math.max(0.5, length - gap)} ${round}`} strokeDashoffset={-(at + gap / 2)} />;
        })}
      </svg>
      <div>
        <strong data-long={typeof value === "string" && value.length > 5 ? "" : undefined}>{value}</strong>
        <small>{label}</small>
      </div>
    </div>
  );
}
