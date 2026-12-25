import Link from "next/link";
import type { ReactNode } from "react";
import { HugeiconsIcon, ArrowRightIcon, CheckIcon, type IconSvgElement } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { EditorialImage } from "@/components/site/EditorialImage";

/**
 * Shared building blocks for every page outside the homepage.
 * Editorial system (owner, 8 Dec 2026; master reference: the "Beyond Google" article):
 * white page, forest ink, sage for quiet surfaces, lime #a6e22e on primary buttons only,
 * 10px buttons, 14px cards with a fine line, Iconsax Linear, Satoshi 400 headings.
 */

export type Tone = "cream" | "white" | "green" | "deep" | "mint";

const toneClasses: Record<Tone, string> = {
  cream: "text-white",
  white: "text-white",
  mint: "text-white",
  green: "bg-glow text-white",
  deep: "bg-glow text-white",
};

export const isDark = (_tone: Tone) => true;
export const lineClass = (_tone: Tone) => "border-[#e3e7dc]";
export const mutedClass = (_tone: Tone) => "text-[#4a544a]";
const accentText = (_tone: Tone) => "text-[#0b1f10]";

export const NOISE_TEXTURE = "none";

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/** Small four-point spark used in labels (idea 004 A). */
export function Spark({ className = "" }: { className?: string }) {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 1.5c.7 5.6 3.4 9 10.5 10.5C15.4 13.5 12.7 16.9 12 22.5 11.3 16.9 8.6 13.5 1.5 12 8.6 10.5 11.3 7.1 12 1.5Z" fill="currentColor" />
    </svg>
  );
}

/** Small arrow that sits after a link or button label (editorial system: no circle, no spin). */
export function CircleArrow({ size = "md" }: { dark?: boolean; size?: "sm" | "md" }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 items-center">
      <HugeiconsIcon icon={ArrowRightIcon} size={size === "sm" ? 16 : 18} />
    </span>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

export type Crumb = { label: string; href?: string };

export function PageHero({
  eyebrow,
  title,
  lead,
  actions,
  breadcrumbs,
  aside,
  children,
  compact = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  breadcrumbs?: Crumb[];
  aside?: ReactNode;
  children?: ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-glow text-white">
      <div className={`container relative max-w-[1200px] pt-28 sm:pt-36 ${compact ? "pb-12 sm:pb-16" : "pb-14 sm:pb-20"}`}>
        {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
        <div className={`grid gap-10 ${aside ? "lg:grid-cols-[1.2fr_.8fr] lg:items-start lg:gap-16" : ""}`}>
          <div>
            {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
            <h1 className={`max-w-4xl [text-wrap:balance] ${compact ? "text-[34px] sm:text-[44px] lg:text-[50px]" : "text-[36px] min-[420px]:text-[40px] sm:text-[48px] lg:text-[56px]"}`}>{title}</h1>
            {lead && <p className="mt-5 max-w-2xl text-[17px] leading-7 text-[#4a544a] sm:text-[19px] sm:leading-8">{lead}</p>}
            {actions && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
            {children}
          </div>
          {/* The aside sits beside the headline, not at the bottom (owner, 5 Oct 2026). */}
          {aside && <div className="min-w-0 lg:pt-1">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

/** Breadcrumbs: schema only. The visible trail was removed sitewide on 19 Dec 2026 (owner); Google still reads the BreadcrumbList. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${siteConfig.url}${item.href === "/" ? "" : item.href}` } : {}),
    })),
  };
  return <JsonLd data={schema} />;
}

/** Label/value rows for the hero aside. */
export function FactRows({ title, rows, tone = "green" }: { title?: string; rows: { label: string; value: ReactNode }[]; tone?: Tone }) {
  const line = lineClass(tone);
  return (
    <div className="rounded-[14px] bg-[#f4f6ef] p-5 sm:p-6">
      {title && <p className={`mb-2 font-display text-[16px] ${accentText(tone)}`}>{title}</p>}
      <dl>
        {rows.map((row, index) => (
          <div key={row.label} className={`flex items-baseline justify-between gap-6 py-3 ${index ? `border-t ${line}` : ""}`}>
            <dt className={`text-sm ${mutedClass(tone)}`}>{row.label}</dt>
            <dd className="text-right text-sm font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ───────────────────────── Layout ───────────────────────── */

export function Section({
  tone = "cream",
  id,
  labelledBy,
  narrow = false,
  className = "",
  children,
}: {
  tone?: Tone;
  id?: string;
  labelledBy?: string;
  narrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${toneClasses[tone]} relative scroll-mt-20 py-14 md:py-24 ${className}`}>
      <div className={`container relative ${narrow ? "max-w-[860px]" : "max-w-[1200px]"}`}>{children}</div>
    </section>
  );
}

/** Section label: the article's quiet sage tag (no spark, no capitals). */
export function Eyebrow({ children, className = "" }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <p className={`inline-flex min-h-7 w-fit items-center rounded-[6px] bg-[#e6ecdc] px-[11px] py-1 text-[13px] font-medium leading-5 text-[#1f3a24] ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  id,
  tone = "cream",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div className={`grid gap-5 ${lead ? "lg:grid-cols-[1.2fr_.8fr] lg:items-end lg:gap-10" : ""} ${className}`}>
      <div>
        {eyebrow && <Eyebrow tone={tone}>{eyebrow}</Eyebrow>}
        <h2 id={id} className={`${eyebrow ? "mt-4" : ""} max-w-3xl text-[30px] [text-wrap:balance] sm:text-[40px]`}>{title}</h2>
      </div>
      {lead && <p className={`max-w-xl text-[17px] leading-7 lg:justify-self-end ${mutedClass(tone)}`}>{lead}</p>}
    </div>
  );
}

/* ───────────────────────── Actions ───────────────────────── */

type ButtonVariant = "lime" | "white" | "green" | "outlineLight" | "outlineDark";

const buttonVariants: Record<ButtonVariant, string> = {
  lime: "bg-[#a6e22e] text-[#0b1f10] hover:bg-[#98d420]",
  green: "bg-[#a6e22e] text-[#0b1f10] hover:bg-[#98d420]",
  white: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
  outlineLight: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
  outlineDark: "border border-[#c9d0c2] bg-[#ffffff] text-[#0b1f10] hover:border-[#0b1f10]",
};

const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href);

export function ButtonLink({
  href,
  variant = "lime",
  icon,
  arrow = true,
  className = "",
  children,
}: {
  href: string;
  variant?: ButtonVariant;
  icon?: IconSvgElement;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}) {
  // Editorial buttons: 48px, 10px corners, medium weight, no arrow badge. `arrow` is kept for old call sites.
  void arrow;
  const cls = `group inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] px-6 text-[15px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${buttonVariants[variant]} ${className}`;
  const inner = (
    <>
      {icon && <HugeiconsIcon icon={icon} size={20} />}
      {children}
    </>
  );
  if (isExternal(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return <Link href={href} className={cls}>{inner}</Link>;
}

export function TextLink({ href, children }: { href: string; children: ReactNode; tone?: Tone }) {
  const cls = "group inline-flex items-center gap-1.5 text-[15px] font-medium text-[#0b1f10] underline decoration-[#0b1f10]/30 underline-offset-4 transition-colors hover:text-[#2e7d3c] hover:decoration-current";
  const inner = (
    <>
      {children}
      <CircleArrow size="sm" />
    </>
  );
  return isExternal(href) ? (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{inner}</a>
  ) : (
    <Link href={href} className={cls}>{inner}</Link>
  );
}

/* ───────────────────────── Lists ───────────────────────── */

/** Tick list: lime ticks on dark (idea 002 A). */
export function CheckList({ items, tone = "cream", columns = 1 }: { items: readonly string[]; tone?: Tone; columns?: 1 | 2 }) {
  const line = lineClass(tone);
  return (
    <ul className={`grid border-t ${line} ${columns === 2 ? "sm:grid-cols-2 sm:gap-x-10" : ""}`}>
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 border-b py-4 leading-6 text-white/85 ${line}`}>
          <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e6ecdc] text-[#2e7d3c]">
            <HugeiconsIcon icon={CheckIcon} size={12} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export type FeatureItem = { title: string; text: string; icon?: IconSvgElement; href?: string; linkLabel?: string; eyebrow?: string; /** Editorial illustration name in /illustrations/icons, shown instead of the icon. */ art?: string };

/** Cards: sage on white sections, white on sage ones (.surface), 14px corners, Iconsax Linear in deep green. */
export function FeatureGrid({
  items,
  columns = 3,
  numbered = false,
}: {
  items: FeatureItem[];
  tone?: Tone;
  columns?: 2 | 3 | 4;
  numbered?: boolean;
}) {
  const grid = columns === 4 ? "md:grid-cols-2 lg:grid-cols-4" : columns === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid gap-3 ${grid}`}>
      {items.map((item, index) => {
        const art = item.icon ? undefined : item.art;
        const body = (
          <>
            {(art || item.icon || numbered || item.href) && (
              <div className="mb-6 flex items-start justify-between gap-4">
                {art ? <EditorialImage name={art} size={96} /> : item.icon ? <span className="grid h-14 w-14 place-items-center rounded-[12px] bg-[#e6ecdc] text-[#2e7d3c]"><HugeiconsIcon icon={item.icon} size={28} /></span> : numbered ? <span className="font-display text-[15px] text-[#2e7d3c]">{String(index + 1).padStart(2, "0")}</span> : <span />}
                {item.href && <CircleArrow size="sm" />}
                {!item.href && item.icon && numbered && <span className="font-display text-[15px] text-[#5a6156]">{String(index + 1).padStart(2, "0")}</span>}
              </div>
            )}
            {item.eyebrow && <p className="mb-2 text-[13px] font-medium text-[#2f6a38]">{item.eyebrow}</p>}
            <h3 className="text-[20px]">{item.title}</h3>
            <p className="mt-2 leading-7 text-[#4a544a]">{item.text}</p>
            {item.href && item.linkLabel && <span className="mt-5 text-[15px] font-medium text-[#0b1f10] underline decoration-[#0b1f10]/30 underline-offset-4 group-hover:text-[#2e7d3c]">{item.linkLabel}</span>}
          </>
        );
        const cls = "group flex flex-col rounded-[14px] surface p-6 md:p-7";
        return item.href ? (
          <Link key={item.title} href={item.href} className={`${cls} card-lift`}>{body}</Link>
        ) : (
          <div key={item.title} className={cls}>{body}</div>
        );
      })}
    </div>
  );
}

/** Numbered steps with big lime numbers. */
export function Steps({ steps, tone = "cream" }: { steps: { title: string; text: string }[]; tone?: Tone }) {
  const line = lineClass(tone);
  return (
    <ol className={`border-t ${line}`}>
      {steps.map((step, index) => (
        <li key={step.title} className={`grid gap-3 border-b py-7 sm:grid-cols-[88px_1fr] sm:gap-x-8 md:py-9 lg:grid-cols-[120px_.8fr_1.2fr] ${line}`}>
          <span className="font-display text-[36px] leading-none text-[#2e7d3c] sm:text-[44px]">{String(index + 1).padStart(2, "0")}</span>
          <h3 className="text-[20px] sm:text-[24px]">{step.title.replace(/^\d+\.\s*/, "")}</h3>
          <p className={`leading-7 sm:col-start-2 lg:col-start-auto ${mutedClass(tone)}`}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Numbers band: big lime numbers, no side lines (idea 044 B + owner note). */
export function StatRow({ items, columns }: { items: readonly { value: string; label: string; note?: string }[]; tone?: Tone; columns?: 2 | 3 | 4 }) {
  const count = columns ?? (items.length >= 4 ? 4 : items.length === 3 ? 3 : 2);
  const cols = count === 4 ? "lg:grid-cols-4" : count === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";
  return (
    <dl className={`grid grid-cols-2 gap-x-6 gap-y-8 ${cols} lg:gap-x-10`}>
      {items.map((item) => (
        <div key={item.label} className="flex min-w-0 flex-col break-words">
          <dt className="order-2 mt-2 text-sm leading-5 text-[#4a544a]">{item.label}</dt>
          <dd className="order-1 font-display text-[38px] leading-none text-[#0b1f10] sm:text-[46px]">{item.value}</dd>
          {item.note && <dd className="order-3 mt-1 text-[13px] text-[#5a6156]">{item.note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export type LinkRow = { href: string; label: string; meta?: string; description?: string };

export function LinkRows({ items, tone = "cream", columns = 1 }: { items: LinkRow[]; tone?: Tone; columns?: 1 | 2 | 3 }) {
  const line = lineClass(tone);
  const grid = columns === 3 ? "md:grid-cols-2 lg:grid-cols-3 md:gap-x-10" : columns === 2 ? "md:grid-cols-2 md:gap-x-10" : "";
  return (
    <ul className={`grid border-t ${line} ${grid}`}>
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={`group flex items-center justify-between gap-4 border-b py-4 ${line}`}>
            <span className="min-w-0">
              <span className="font-medium transition-colors group-hover:text-[#2e7d3c]">{item.label}</span>
              {item.meta && <span className="ml-2 text-[13px] text-[#5a6156]">{item.meta}</span>}
              {item.description && <span className={`mt-1 block text-sm leading-6 ${mutedClass(tone)}`}>{item.description}</span>}
            </span>
            <HugeiconsIcon icon={ArrowRightIcon} size={18} className="shrink-0 text-[#5a6156] transition-colors group-hover:text-[#2e7d3c]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The one FAQ style across the site (editorial system, 8 Dec 2026): the article's FAQ —
 *  rows between fine lines, a plain plus that turns into a minus, no cards. */
export function FaqCards({ items, openFirst = true }: { items: readonly { question: string; answer: ReactNode }[]; openFirst?: boolean }) {
  return (
    <div className="faq-list border-t border-[#e3e7dc]">
      {items.map((faq, index) => (
        <details key={faq.question} data-faq className="border-b border-[#e3e7dc]" open={openFirst && index === 0}>
          <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-5 py-[18px] text-left text-[17px] font-medium leading-6 text-[#0b1f10] [&::-webkit-details-marker]:hidden">
            <span className="min-w-0 break-words">{faq.question}</span>
            <span aria-hidden="true" className="pm" />
          </summary>
          <div className="max-w-[760px] pb-5 pr-8 text-[16px] leading-7 text-[#4a544a]">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}

export function FaqList({ items, openFirst = true }: { items: { question: string; answer: string }[]; tone?: Tone; openFirst?: boolean }) {
  return <FaqCards items={items} openFirst={openFirst} />;
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
  };
}

/** Two-column FAQ block used at the bottom of most pages (idea 072 A). */
export function FaqSection({ items, title = "Frequently asked questions", eyebrow = "Clear answers", tone = "cream" }: { items: { question: string; answer: string }[]; title?: string; eyebrow?: string; tone?: Tone }) {
  if (items.length === 0) return null;
  return (
    <Section tone={tone} labelledBy="faq-heading">
      <JsonLd data={faqSchema(items)} />
      <div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          <h2 id="faq-heading" className="mt-4 text-[30px] sm:text-[36px]">{title}</h2>
        </div>
        <FaqList items={items} tone={tone} />
      </div>
    </Section>
  );
}
