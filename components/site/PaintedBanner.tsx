/* Painted banner template (19 Dec 2026). The blog banner's flat 2D style made reusable:
   dark forest panel, a drawing on each side, centred text. Only the motif changes per page.
   Motifs: area (map + pin), seo (search + rankings), ads (bars + clicks), web (browser), apps (phone). */
import type { ReactNode } from "react";

export type BannerMotif = "area" | "seo" | "ads" | "web" | "apps";

export const BANNER = { bg: "#143c1f", deep: "#1d5029", mid: "#2e7d3c", line: "#2b6b38", lime: "#a6e22e", ink: "#f4f7ee", soft: "#d3dfc3" };
const c = BANNER;

/** Blog topic → motif. */
export function motifForTopic(topic: string): BannerMotif {
  const t = topic.toLowerCase();
  if (t.includes("app")) return "apps";
  if (t === "service business") return "area";
  if (t === "analytics" || t === "conversions") return "ads";
  if (t.includes("local")) return "area";
  if (t.includes("ads") || t.includes("advert") || t.includes("market")) return "ads";
  if (t.includes("web") || t.includes("development")) return "web";
  return "seo";
}

/** One line under a blog topic's banner. */
export function topicLine(topic: string): string {
  const t = topic.toLowerCase();
  if (t === "analytics") return "Trace the customer journey from the first visit to a confirmed booking.";
  if (t === "conversions") return "How customers choose a quote, book a job and come back.";
  if (t === "service business") return "Practical ways to organise visits, explain the work and earn repeat bookings.";
  if (t.includes("econom")) return "How the economy and new technology change the way local businesses win work.";
  return {
    area: "Getting found on Google Maps in the towns you cover.",
    seo: "How customers find you on Google, and how to rank for the searches that bring jobs.",
    ads: "Google Ads that turn into booked work, not just clicks.",
    web: "Websites that load fast, rank and turn visitors into enquiries.",
    apps: "Apps and dashboards that save your team hours every week.",
  }[motifForTopic(topic)];
}

/* Left side: its own drawing per motif (19 Dec: the shared hills made every banner look the same).
   Drawn on 400×360, anchored bottom-right, with the key shapes in the lower half so the phone strip shows them. */
function house(x: number, w: number, h: number, fill: string, key: string) {
  const top = 300 - h;
  return (
    <g key={key}>
      <path d={`M${x - 8} ${top}L${x + w / 2} ${top - w * 0.45}L${x + w + 8} ${top}Z`} fill={fill === c.lime ? c.lime : c.line} />
      <rect x={x} y={top} width={w} height={h} fill={fill} />
      <rect x={x + w / 2 - 10} y={300 - 30} width="20" height="30" rx="3" fill={c.bg} />
      <rect x={x + 10} y={top + 12} width="14" height="14" rx="3" fill={c.bg} />
      <rect x={x + w - 24} y={top + 12} width="14" height="14" rx="3" fill={c.bg} />
    </g>
  );
}

function LeftMotif({ motif }: { motif: BannerMotif }) {
  switch (motif) {
    case "area": // a street of houses, one of them yours
      return (
        <g>
          <path d="M0 60H400M0 120H400M80 0V120M160 0V120M240 0V120M320 0V120" stroke={c.line} fill="none" />
          {house(22, 70, 64, c.mid, "a")}
          {house(116, 84, 96, c.mid, "b")}
          {house(222, 80, 80, c.lime, "c")}
          {house(322, 64, 58, c.mid, "d")}
          <rect y="300" width="400" height="60" fill={c.deep} />
          <path d="M0 330H400" stroke={c.line} strokeWidth="4" strokeDasharray="22 16" />
        </g>
      );
    case "seo": // climbing the rankings, top step in lime
      return (
        <g>
          <path d="M0 60H400M0 120H400" stroke={c.line} fill="none" />
          {[[24, 60], [112, 100], [200, 140], [288, 180]].map(([x, h], i) => (
            <rect key={x} x={x} y={360 - h} width="80" height={h + 12} rx="12" fill={i === 3 ? c.lime : i === 2 ? c.mid : c.deep} />
          ))}
          <circle cx="74" cy="214" r="26" fill="none" stroke={c.mid} strokeWidth="9" />
          <path d="m93 233 18 18" stroke={c.mid} strokeWidth="10" strokeLinecap="round" />
          <circle cx="74" cy="214" r="7" fill={c.lime} />
        </g>
      );
    case "ads": // where the budget goes: a donut with the lime share
      return (
        <g>
          <path d="M0 60H400M80 0V60M160 0V60M240 0V60M320 0V60" stroke={c.line} fill="none" />
          <circle cx="220" cy="250" r="72" fill="none" stroke={c.deep} strokeWidth="40" />
          <circle cx="220" cy="250" r="72" fill="none" stroke={c.mid} strokeWidth="40" strokeDasharray="258 452" transform="rotate(-90 220 250)" />
          <circle cx="220" cy="250" r="72" fill="none" stroke={c.lime} strokeWidth="40" strokeDasharray="117 452" strokeDashoffset="-265" transform="rotate(-90 220 250)" />
          <rect x="196" y="239" width="48" height="10" rx="5" fill={c.lime} />
          <rect x="204" y="257" width="32" height="8" rx="4" fill={c.mid} />
          <circle cx="40" cy="340" r="7" fill={c.lime} /><rect x="54" y="336" width="50" height="8" rx="4" fill={c.mid} />
        </g>
      );
    case "web": // a site map: home, pages, one page that converts
      return (
        <g>
          <path d="M0 60H400M0 120H400M100 0V60M200 0V60M300 0V60" stroke={c.line} fill="none" />
          <path d="M200 194V208M80 208H320M80 208V222M200 208V222M320 208V222M200 258V277M150 277H250M150 277V296M250 277V296" stroke={c.line} strokeWidth="4" fill="none" strokeLinecap="round" />
          <rect x="140" y="158" width="120" height="36" rx="10" fill={c.mid} /><rect x="160" y="172" width="60" height="8" rx="4" fill={c.bg} />
          {[[30, c.deep], [150, c.lime], [270, c.deep]].map(([x, f]) => (
            <g key={x as number}><rect x={x as number} y="222" width="100" height="36" rx="10" fill={f as string} /><rect x={(x as number) + 18} y="236" width="50" height="8" rx="4" fill={f === c.lime ? c.bg : c.mid} /></g>
          ))}
          {[110, 210].map((x) => <rect key={x} x={x} y="296" width="80" height="32" rx="10" fill={c.deep} />)}
        </g>
      );
    case "apps": // a home screen of app tiles, one with a new alert
      return (
        <g>
          <path d="M0 60H400M100 0V60M200 0V60M300 0V60" stroke={c.line} fill="none" />
          {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((k) => {
            const x = 24 + k * 94, y = 160 + r * 66, lime = r === 1 && k === 2;
            return <rect key={`${r}${k}`} x={x} y={y} width="70" height="54" rx="16" fill={lime ? c.lime : (r + k) % 2 ? c.mid : c.deep} />;
          }))}
          <circle cx="282" cy="226" r="12" fill={c.bg} stroke={c.lime} strokeWidth="4" />
          <path d="M224 246h30M224 258h20" stroke={c.bg} strokeWidth="6" strokeLinecap="round" />
        </g>
      );
  }
}

export function BannerArtLeft({ motif, className = "", width, height }: { motif: BannerMotif; className?: string; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 400 360" preserveAspectRatio="xMaxYMax slice" className={className} width={width} height={height} aria-hidden="true">
      {/* called as a function so the share-image renderer gets plain SVG */}
      {LeftMotif({ motif })}
      <path d="M400 0V360" stroke={c.line} />
    </svg>
  );
}

/* Right side: the motif. Drawn on a 420×360 box, anchored top-left. */
function Motif({ motif }: { motif: BannerMotif }) {
  switch (motif) {
    case "area":
      return (
        <g>
          <path d="M20 70H420M20 160H420M20 250H420M90 0V360M210 0V360M330 0V360" stroke={c.line} strokeWidth="3" />
          <path d="M20 300C110 290 140 200 230 196S360 120 420 90" stroke={c.mid} strokeWidth="16" fill="none" strokeLinecap="round" />
          <circle cx="250" cy="170" r="92" fill="none" stroke={c.mid} strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
          <circle cx="250" cy="170" r="48" fill={c.deep} />
          <path d="M250 196s-34-28-34-54a34 34 0 0 1 68 0c0 26-34 54-34 54Z" fill={c.lime} /><circle cx="250" cy="142" r="12" fill={c.bg} />
          <path d="M110 112s-18-15-18-29a18 18 0 0 1 36 0c0 14-18 29-18 29Z" fill={c.mid} /><circle cx="110" cy="83" r="6" fill={c.bg} />
          <path d="M370 280s-18-15-18-29a18 18 0 0 1 36 0c0 14-18 29-18 29Z" fill={c.mid} /><circle cx="370" cy="251" r="6" fill={c.bg} />
        </g>
      );
    case "seo":
      return (
        <g>
          <rect x="40" y="46" width="400" height="56" rx="28" fill={c.deep} />
          <circle cx="74" cy="72" r="9" fill="none" stroke={c.lime} strokeWidth="2.5" /><path d="m81 79 7 7" stroke={c.lime} strokeWidth="2.5" strokeLinecap="round" />
          <rect x="104" y="68" width="120" height="9" rx="4.5" fill={c.mid} />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(40 ${140 + i * 70})`}>
              <rect width="380" height="52" rx="12" fill={i === 0 ? c.deep : "none"} stroke={i === 0 ? c.lime : c.line} strokeWidth="2.5" />
              <circle cx="28" cy="26" r="9" fill={i === 0 ? c.lime : c.mid} />
              <rect x="56" y="16" width={i === 0 ? 180 : 150 - i * 20} height="8" rx="4" fill={i === 0 ? c.lime : c.mid} />
              <rect x="56" y="30" width={i === 0 ? 240 : 200} height="6" rx="3" fill={c.line} />
            </g>
          ))}
        </g>
      );
    case "ads":
      return (
        <g>
          {[[38, 96], [82, 178], [126, 132], [170, 222]].map(([x, h]) => <g key={x}><rect x={x} y="-12" width="16" height="262" rx="8" fill={c.deep} /><rect x={x} y={250 - h} width="16" height={h} rx="8" fill={x === 170 ? c.lime : c.mid} /></g>)}
          <path d="M240 250C290 240 300 170 350 160S410 90 440 70" stroke={c.mid} strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="350" cy="160" r="9" fill={c.bg} stroke={c.lime} strokeWidth="4" />
          <path d="M300 60l10 40 10-12 14 14 8-8-14-14 12-10z" fill={c.lime} />
          <path d="M240 294H420" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "web":
      return (
        <g>
          <rect x="40" y="40" width="400" height="270" rx="16" fill={c.deep} />
          <path d="M40 80H440" stroke={c.line} strokeWidth="3" />
          {[64, 84, 104].map((x) => <circle key={x} cx={x} cy="60" r="6" fill={c.mid} />)}
          <rect x="130" y="53" width="180" height="14" rx="7" fill={c.bg} />
          <rect x="70" y="110" width="160" height="12" rx="6" fill={c.lime} />
          <rect x="70" y="134" width="210" height="8" rx="4" fill={c.mid} />
          <rect x="70" y="150" width="180" height="8" rx="4" fill={c.mid} />
          <rect x="70" y="178" width="90" height="28" rx="8" fill={c.lime} />
          <rect x="300" y="106" width="110" height="110" rx="12" fill={c.mid} />
          <path d="M300 190l30-28 24 20 22-16 34 30v8a12 12 0 0 1-12 12h-86a12 12 0 0 1-12-12z" fill={c.line} />
          <path d="M70 246H410M70 272H330" stroke={c.line} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "apps":
      return (
        <g>
          <rect x="120" y="20" width="170" height="320" rx="28" fill={c.deep} stroke={c.line} strokeWidth="3" />
          <rect x="176" y="36" width="58" height="8" rx="4" fill={c.line} />
          <rect x="142" y="66" width="126" height="70" rx="12" fill={c.mid} />
          <path d="M152 124c20 0 26-30 46-30s22 18 40 10 20-24 26-26" stroke={c.lime} strokeWidth="4" fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(142 ${152 + i * 46})`}>
              <rect width="126" height="36" rx="10" fill={c.bg} />
              <circle cx="18" cy="18" r="8" fill={i === 0 ? c.lime : c.mid} />
              <rect x="34" y="14" width={70 - i * 10} height="8" rx="4" fill={c.mid} />
            </g>
          ))}
          <rect x="316" y="90" width="90" height="56" rx="14" fill={c.deep} />
          <circle cx="340" cy="118" r="10" fill={c.lime} /><rect x="358" y="113" width="34" height="9" rx="4.5" fill={c.mid} />
          <rect x="316" y="166" width="70" height="44" rx="14" fill={c.deep} />
          <rect x="332" y="183" width="38" height="9" rx="4.5" fill={c.mid} />
        </g>
      );
  }
}

export function BannerArtRight({ motif, className = "", width, height }: { motif: BannerMotif; className?: string; width?: number; height?: number }) {
  return (
    <svg viewBox="0 0 420 360" preserveAspectRatio="xMinYMin meet" className={className} width={width} height={height} aria-hidden="true">
      {/* called as a function so the share-image renderer gets plain SVG */}
      {Motif({ motif })}
    </svg>
  );
}

/* Phones (19 Dec, owner): no card, edge to edge, text on the left. From md up: rounded card, centred. */
/** The banner. `as="h1"` on a page top, `as="h2"`/`"h3"` when it sits lower (a CTA band, a topic header). */
export function PaintedBanner({ motif, title, lead, actions, eyebrow, as: Heading = "h1", compact = false }: {
  motif: BannerMotif;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  eyebrow?: ReactNode;
  as?: "h1" | "h2" | "h3";
  compact?: boolean;
}) {
  return (
    <header className="relative -mx-5 overflow-hidden bg-[#143c1f] text-[#f4f7ee] md:mx-0 md:rounded-[20px]">
      <BannerArtLeft motif={motif} className="absolute bottom-0 left-0 h-[170px] w-full md:h-full md:w-[27%]" />
      <BannerArtRight motif={motif} className="absolute right-0 top-0 hidden h-full w-[27%] md:block" />
      <div className={`relative mx-auto flex max-w-[560px] flex-col items-start px-5 pb-[190px] text-left md:items-center md:text-center md:max-w-[44%] md:justify-center md:px-0 lg:max-w-[460px] ${compact ? "pt-8 sm:pt-10 md:min-h-[280px] md:py-10" : "pt-9 sm:pt-12 md:min-h-[360px] md:py-12"}`}>
        {eyebrow && <p className="mb-3 text-[14px] leading-[1.4] text-[#a6e22e]">{eyebrow}</p>}
        <Heading className={`leading-[1.08] text-[#f4f7ee] [text-wrap:balance] ${compact ? "text-[28px] sm:text-[30px] lg:text-[36px]" : "text-[32px] sm:text-[36px] lg:text-[46px]"}`}>{title}</Heading>
        {lead && <p className="mt-4 max-w-[25em] text-[16px] leading-[1.5] sm:text-[17px] text-[#d3dfc3] [text-wrap:balance]">{lead}</p>}
        {actions && <div className="mt-6 flex w-full flex-wrap gap-2 sm:mt-7 sm:w-auto sm:gap-3 md:justify-center">{actions}</div>}
      </div>
    </header>
  );
}

/** Buttons inside the banner. On phones they share one row (19 Dec: stacked buttons made the banner too tall). */
export const bannerButton = "inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#a6e22e] px-3 text-[15px] sm:flex-none sm:px-6 sm:text-[16px] font-medium text-[#0b1f10] no-underline transition-colors hover:bg-[#b9ec52] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4f7ee]";
export const bannerButtonGhost = "inline-flex min-h-12 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-[#1d5029] px-3 text-[15px] sm:flex-none sm:px-6 sm:text-[16px] font-medium text-[#f4f7ee] no-underline transition-colors hover:bg-[#2e7d3c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4f7ee]";
