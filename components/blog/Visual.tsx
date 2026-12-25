/** Our own drawn visuals, used where the source page is only text. Illustrations: no real business data. */
import type { ReactNode } from "react";

const GREEN = "#2e7d3c", LIME = "#a6e22e", SAGE = "#e6ecdc", INK = "#0b1f10", AMBER = "#e9a23b", RED = "#d9534f";
const card = "rounded-xl bg-[#ffffff] p-3 sm:p-4";
const Bar = ({ w, c = SAGE, h = 8 }: { w: string; c?: string; h?: number }) => <span className="block rounded-full" style={{ width: w, height: h, background: c }} />;
const Chip = ({ children, off }: { children: ReactNode; off?: boolean }) => (
  <span className={"rounded-full px-3 py-1.5 text-[12.5px] sm:text-[14px] " + (off ? "bg-[#f4f6ef] text-[#7a8074] line-through" : "bg-[#e6ecdc] text-[#0b1f10]")}>{children}</span>
);
const Stars = () => (
  <span className="flex gap-0.5" aria-hidden="true">
    {[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 20 20" width="15" height="15"><path fill={AMBER} d="m10 1.8 2.4 5.1 5.4.7-4 3.8 1 5.5-4.8-2.7-4.8 2.7 1-5.5-4-3.8 5.4-.7z" /></svg>)}
  </span>
);
const Pin = ({ x, y, c = RED }: { x: number; y: number; c?: string }) => (
  <g transform={`translate(${x} ${y})`}><path d="M0 0C-7-9-11-13-11-19a11 11 0 0 1 22 0c0 6-4 10-11 19Z" fill={c} /><circle cy="-19" r="4" fill="#ffffff" /></g>
);
const Map = () => (
  <svg viewBox="0 0 320 120" className="block w-full rounded-lg" aria-hidden="true">
    <rect width="320" height="120" fill="#f0f2ec" />
    <path d="M0 34h320M0 82h320M60 0v120M150 0v120M245 0v120" stroke="#ffffff" strokeWidth="9" />
    <rect x="164" y="42" width="66" height="32" rx="4" fill="#d5e8d0" /><path d="M0 105 320 18" stroke="#f6d56b" strokeWidth="7" />
    <Pin x={112} y={72} /><Pin x={214} y={44} c={GREEN} /><Pin x={278} y={92} c={GREEN} />
  </svg>
);
const Gauge = ({ label, good, name }: { label: string; good: string; name: string }) => (
  <div className={card + " text-center"}>
    <svg viewBox="0 0 120 70" className="mx-auto w-full max-w-[150px]" fill="none" strokeWidth="11">
      <path d="M10 62a50 50 0 0 1 26-44" stroke={GREEN} /><path d="M40 16a50 50 0 0 1 40 0" stroke={AMBER} /><path d="M84 18a50 50 0 0 1 26 44" stroke={RED} />
      <path d="M60 62 32 36" stroke={INK} strokeWidth="3" strokeLinecap="round" /><circle cx="60" cy="62" r="5" fill={INK} />
    </svg>
    <p className="mt-1 text-[15px] font-medium text-[#0b1f10] sm:text-[19px]">{good}</p>
    <p className="text-[11.5px] text-[#4b5246] sm:text-[13px]"><span className="font-medium">{label}</span> · {name}</p>
  </div>
);
const Arrow = () => <span aria-hidden="true" className="self-center text-[20px] text-[#2e7d3c] max-sm:rotate-90">→</span>;
const Page = ({ accent = SAGE }: { accent?: string }) => (
  <span className="flex w-full flex-col gap-1.5 rounded-lg border border-[#e3e7dc] bg-[#ffffff] p-2">
    <Bar w="70%" c={INK} h={5} /><span className="block h-8 rounded" style={{ background: accent }} /><Bar w="100%" h={4} /><Bar w="85%" h={4} />
  </span>
);
const Photo = ({ tone = "#cfe3c4" }: { tone?: string }) => (
  <svg viewBox="0 0 100 70" className="block w-full rounded-lg" aria-hidden="true">
    <rect width="100" height="70" fill={tone} /><circle cx="76" cy="17" r="8" fill={LIME} /><path d="m0 70 32-36 22 24 14-14 32 26Z" fill={GREEN} />
  </svg>
);

const VISUALS: Record<string, { title: string; body: ReactNode }> = {
  "google-business-profile": { title: "What a customer sees on a Business Profile", body: (
    <div className={card + " mx-auto max-w-[440px]"}>
      <Map />
      <div className="mt-3 grid grid-cols-3 gap-2"><Photo /><Photo tone="#dbe7f0" /><Photo tone="#efe6d2" /></div>
      <p className="mt-3 text-[17px] font-medium text-[#0b1f10]">Your business name</p>
      <div className="mt-1 flex items-center gap-2 text-[13px] text-[#4b5246]"><Stars /> Reviews · Category · Open now</div>
      <div className="mt-3 flex flex-wrap gap-2"><Chip>Call</Chip><Chip>Directions</Chip><Chip>Website</Chip></div>
    </div>) },
  "google-core-web-vitals": { title: "The three Core Web Vitals and their good targets", body: (
    <div className="grid gap-2 sm:grid-cols-3"><Gauge label="LCP" name="loading" good="2.5s or less" /><Gauge label="INP" name="response" good="200ms or less" /><Gauge label="CLS" name="stability" good="0.1 or less" /></div>) },
  "google-helpful-content": { title: "A page written for people", body: (
    <div className="grid items-center gap-3 sm:grid-cols-[200px_1fr]">
      <Page accent="#cfe3c4" />
      <div className="flex flex-col gap-2">{["Original information", "Answers the question fully", "Written from experience", "Worth bookmarking"].map((t) => (
        <span key={t} className="flex items-center gap-3 rounded-full bg-[#ffffff] px-3 py-2 text-[14px] text-[#0b1f10]"><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#a6e22e] text-[12px]">✓</span>{t}</span>))}</div>
    </div>) },
  "google-doorways": { title: "Doorway pages against real location pages", body: (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className={card}><p className="mb-2 text-[14px] font-medium" style={{ color: RED }}>✕ Same page, new town name</p><div className="grid grid-cols-3 gap-2"><Page /><Page /><Page /></div></div>
      <div className={card}><p className="mb-2 text-[14px] font-medium" style={{ color: GREEN }}>✓ Each page has its own proof</p><div className="grid grid-cols-3 gap-2"><Page accent="#cfe3c4" /><Page accent="#dbe7f0" /><Page accent="#efe6d2" /></div></div>
    </div>) },
  "google-ai-features": { title: "An AI answer built from pages it can read", body: (
    <div className={card + " mx-auto max-w-[520px]"}>
      <p className="rounded-full border border-[#e3e7dc] px-4 py-2 text-[14px] text-[#0b1f10]">Who can fit wardrobes near me?</p>
      <div className="mt-3 flex flex-col gap-2 rounded-xl bg-[#f4f6ef] p-3"><p className="text-[12.5px] font-medium text-[#2e7d3c]">AI answer</p><Bar w="96%" c="#cbd5bd" /><Bar w="88%" c="#cbd5bd" /><Bar w="62%" c="#cbd5bd" /></div>
      <div className="mt-3 grid grid-cols-3 gap-2"><Page /><Page accent="#cfe3c4" /><Page /></div>
    </div>) },
  "google-rich-results": { title: "A search result with structured data", body: (
    <div className={card + " mx-auto flex max-w-[520px] gap-3"}>
      <div className="flex-1"><p className="text-[12px] text-[#4b5246]">yourbusiness.co.uk › service</p><p className="mt-1 text-[17px] text-[#1a0dab]">Fitted wardrobes in your area</p>
        <div className="mt-1 flex items-center gap-2 text-[12.5px] text-[#4b5246]"><Stars /> Reviews</div><div className="mt-2 flex flex-col gap-1.5"><Bar w="100%" /><Bar w="75%" /></div></div>
      <div className="w-24 shrink-0 sm:w-28"><Photo /></div>
    </div>) },
  "google-ads-negative": { title: "Negative keywords filter searches before they cost money", body: (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2"><Chip>movers near me</Chip><Chip off>moving jobs</Chip><Chip>office movers</Chip><Chip off>free boxes</Chip><Chip off>DIY moving</Chip></div>
      <svg viewBox="0 0 200 80" className="w-44" aria-hidden="true"><path d="M5 5h190l-70 45v27h-50V50Z" fill={GREEN} /><path d="M40 20h120" stroke={LIME} strokeWidth="5" strokeLinecap="round" /></svg>
      <div className="flex flex-wrap justify-center gap-2"><Chip>movers near me</Chip><Chip>office movers</Chip></div>
    </div>) },
  "google-search-console": { title: "Clicks and impressions over time", body: (
    <div className={card}>
      <div className="flex gap-4 text-[13px] text-[#4b5246]"><span className="flex items-center gap-2"><Bar w="16px" c={GREEN} />Clicks</span><span className="flex items-center gap-2"><Bar w="16px" c="#8fb8e8" />Impressions</span></div>
      <svg viewBox="0 0 320 120" className="mt-3 block w-full" fill="none" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
        <path d="M0 30h320M0 70h320M0 110h320" stroke="#eef0e9" strokeWidth="1" />
        <path d="M2 88C30 80 45 92 70 74s45-8 70-24 50-4 75-22 60-8 100-20" stroke="#8fb8e8" />
        <path d="M2 108c28-2 45-12 68-10s45-20 70-18 50-26 75-22 60-30 103-36" stroke={GREEN} />
      </svg>
    </div>) },
  "pagespeed-insights": { title: "A speed report scores four areas", body: (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{["Performance", "Accessibility", "Best practices", "SEO"].map((t) => (
      <div key={t} className={card + " text-center"}><svg viewBox="0 0 40 40" className="mx-auto w-20" fill="none" strokeWidth="4"><circle cx="20" cy="20" r="16" stroke={SAGE} /><circle cx="20" cy="20" r="16" stroke={GREEN} strokeLinecap="round" strokeDasharray="92 101" transform="rotate(-90 20 20)" /><path d="m14 20 4 4 8-8" stroke={GREEN} strokeWidth="2.5" /></svg><p className="mt-2 text-[13px] text-[#0b1f10]">{t}</p></div>))}</div>) },
  "web-dev-icons": { title: "SVG stays sharp at every size", body: (
    <div className={card + " flex items-end justify-center gap-6 sm:gap-10"}>{[24, 48, 96].map((s) => (
      <div key={s} className="flex flex-col items-center gap-2"><svg viewBox="0 0 24 24" width={s} height={s} fill="none" stroke={GREEN} strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round"><path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19v-8.500Z" /><path d="M9.5 20.500v-6h5v6" /></svg><span className="text-[12.5px] text-[#4b5246]">{s}px</span></div>))}</div>) },
  "nextjs-images": { title: "One picture, sized for each screen", body: (
    <div className="flex items-end justify-center gap-3">{([["Desktop", "w-[46%] max-w-[300px]"], ["Tablet", "w-[28%] max-w-[180px]"], ["Phone", "w-[17%] max-w-[104px]"]] as const).map(([t, w]) => (
      <div key={t} className={w + " text-center"}><div className="rounded-xl bg-[#0b1f10] p-1.5"><Photo /></div><p className="mt-2 text-[12.5px] text-[#4b5246]">{t}</p></div>))}</div>) },
  "google-webp": { title: "WebP files are lighter than JPEG (Google: 25–34% smaller)", body: (
    <div className={card + " flex flex-col gap-3"}>{([["JPEG", "100%", "#9aa592"], ["WebP", "70%", GREEN]] as const).map(([t, w, c]) => (
      <div key={t} className="flex items-center gap-3 text-[14px] text-[#0b1f10]"><span className="w-12">{t}</span><span className="flex-1"><Bar w={w} c={c} h={26} /></span></div>))}</div>) },
  "google-image-seo": { title: "A file name and alt text that describe the photo", body: (
    <div className={card + " mx-auto max-w-[420px]"}><Photo /><p className="mt-3 text-[13px] text-[#4b5246]">File name</p><p className="text-[14px] text-[#0b1f10]">fitted-sliding-wardrobe.webp</p><p className="mt-2 text-[13px] text-[#4b5246]">Alt text</p><p className="text-[14px] text-[#0b1f10]">Sliding wardrobe fitted across a bedroom wall</p></div>) },
};

const flow = (title: string, steps: [string, ReactNode][]) => ({ title, body: (
  <div className="flex flex-col items-stretch gap-2 sm:flex-row">{steps.map(([t, art], i) => (
    <div key={t} className="contents">{i > 0 && <Arrow />}<div className={card + " flex flex-1 flex-col justify-between gap-3 text-center"}><div className="mx-auto w-full max-w-[140px]">{art}</div><p className="text-[13.5px] text-[#0b1f10]">{t}</p></div></div>))}</div>) });
const Grid = () => <div className="grid grid-cols-3 gap-1">{["#cfe3c4", "#dbe7f0", "#efe6d2", "#efe6d2", "#cfe3c4", "#dbe7f0"].map((c, i) => <Photo key={i} tone={c} />)}</div>;
const Folder = () => <svg viewBox="0 0 100 70" className="w-full" aria-hidden="true"><path d="M6 10h30l8 9h50v45H6Z" fill={GREEN} /><path d="M6 27h88v37H6Z" fill={LIME} /></svg>;
const Term = () => <div className="rounded-lg bg-[#0b1f10] p-3"><div className="flex flex-col gap-2"><Bar w="80%" c={LIME} h={5} /><Bar w="55%" c="#5d6b5f" h={5} /><Bar w="68%" c="#5d6b5f" h={5} /></div></div>;

VISUALS["instaloader"] = flow("From a public profile to a local folder", [["Public profile", <Grid key="g" />], ["Instaloader", <Term key="t" />], ["Your folder", <Folder key="f" />]]);
VISUALS["python-windows"] = flow("Set up once on Windows", [["Install Python", <Folder key="f" />], ["Check the version", <Term key="t" />], ["Install Instaloader", <Term key="u" />]]);
VISUALS["instaloader-cli"] = flow("Reels download with one option", [["Profile reels", <Grid key="g" />], ["Add --reels", <Term key="t" />], ["Video files", <Folder key="f" />]]);
VISUALS["google-antigravity"] = flow("An AI agent handles the repeat steps", [["Read files", <Folder key="f" />], ["Run scripts", <Term key="t" />], ["Update pages", <Page key="p" accent="#cfe3c4" />]]);

export const hasVisual = (id: string) => id in VISUALS;

export function Visual({ id }: { id: string }) {
  const v = VISUALS[id];
  return (
    <figure className="surface my-10 rounded-2xl p-3 sm:p-4">
      <div role="img" aria-label={v.title}>{v.body}</div>
      <figcaption className="px-1 pt-3 text-[13.5px] leading-relaxed text-[#4b5246]">{v.title}. Illustration by Jadeed Solutions.</figcaption>
    </figure>
  );
}
