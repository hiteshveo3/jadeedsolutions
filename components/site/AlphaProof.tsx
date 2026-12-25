import Image from "next/image";
import { ButtonLink, Section, StatRow } from "./ui";

const alphaStats = [
  { value: "986", label: "organic clicks" },
  { value: "215K", label: "Google Search impressions" },
  { value: "15.4", label: "average position" },
  { value: "0.5%", label: "click-through rate" },
];

/** Alpha Movers proof band: Search Console, 7 Sep to 4 Dec 2026 (visibility, not bookings). */
export function AlphaProof({
  tone = "deep",
  title = "986 Google clicks for one removals website in 3 months.",
  note,
}: {
  tone?: "green" | "deep";
  title?: string;
  /* shown on pages about a different trade */
  note?: string;
}) {
  return (
    <Section tone={tone} labelledBy="alpha-proof-heading">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/[0.08] text-sm font-semibold tracking-[.02em] text-[#0b1f10]">AM</span>
            <div className="mr-2">
              <div className="font-semibold leading-5">Alpha Movers</div>
              <div className="text-sm leading-5 text-white/65">Removals · London</div>
            </div>
            <span className="inline-flex rounded-full tint-tag px-3 py-1 text-[11px] font-semibold">Verified case study</span>
          </div>
          <h2 id="alpha-proof-heading" className="mt-7 max-w-xl font-sans text-[32px] font-semibold leading-[1.05] tracking-[-.045em] [text-wrap:balance] sm:text-5xl">{title}</h2>
          {note && <p className="mt-5 max-w-xl font-semibold leading-7 text-[#0b1f10]">{note}</p>}
          <p className="mt-5 max-w-xl leading-7 text-white/75">
            Website, local SEO and service pages built as one system. Google Search Console for 7 September to 4 December 2026 shows 986 clicks and 215K impressions. This measures search visibility, not bookings.
          </p>
          <div className="mt-8">
            <ButtonLink href="/case-studies/alpha-movers" variant="white">View the evidence</ButtonLink>
          </div>
        </div>
        <StatRow items={alphaStats} tone={tone} columns={2} />
      </div>
    </Section>
  );
}
