import { ArrowRight } from "@/components/glyphs";

/** Naqsha's four-point spark, used before eyebrows and as list ticks. */
export function Spark({ className = "", size = 14 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className={className}>
      <path d="M8 0c.5 3.9 2.1 6.4 8 8-5.9 1.6-7.5 4.1-8 8-.5-3.9-2.1-6.4-8-8 5.9-1.6 7.5-4.1 8-8Z" fill="currentColor" />
    </svg>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="gi-eyebrow">
      <Spark className="text-[#111827]" size={13} />
      {children}
    </p>
  );
}

export function SectionHead({ id, eyebrow, title, intro, className = "" }: { id: string; eyebrow: string; title: string; intro?: string; className?: string }) {
  return (
    <div className={`reveal max-w-3xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 text-[24px] md:text-[30px]">
        {title}
      </h2>
      {intro ? <p className="gi-lead mt-4">{intro}</p> : null}
    </div>
  );
}

export function SparkList({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-[15px] leading-snug">
          <Spark className="mt-[3px] shrink-0 text-[#111827]" size={12} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PrimaryButton({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`gi-btn gi-btn-primary ${className}`}>
      <span>{children}</span>
      <span className="gi-chip">
        <ArrowRight size={36} variant="Linear" color="#111827" />
      </span>
    </a>
  );
}
