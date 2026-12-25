/* 02 Selected work (9 Dec 2026 redesign). One case, told as a product: the live AFS quote system,
   verified Search Console results and a daily chart. Three compositions for review, chosen with
   ?work=a|b|c on the preview URL (default A). No device frames. Every figure below is read from
   the daily export in ./afs-gsc.ts; nothing is estimated. */
import { ArrowRight, ExportSquare } from "@/components/glyphs";
import { afsDaily, AFS_GSC_END, AFS_GSC_START } from "./afs-gsc";
import w from "./work.module.css";

export type WorkConcept = "a" | "b" | "c";

/* ---------- verified numbers, computed from the daily rows ---------- */
const clicks = afsDaily.reduce((n, d) => n + d[0], 0); // 590
const impr = afsDaily.reduce((n, d) => n + d[1], 0); // 169,881
const ctr = ((clicks / impr) * 100).toFixed(2); // 0.35
const split = 41; // 4 Sep to 14 Oct = rows 0..40; 15 Oct to 3 Dec = rows 41..90
const avg = (rows: [number, number][], i: 0 | 1) => rows.reduce((n, d) => n + d[i], 0) / rows.length;
const before = avg(afsDaily.slice(0, split), 0); // 3.6
const after = avg(afsDaily.slice(split), 0); // 8.8
const fmtK = (n: number) => `${Math.round(n / 1000)}K`;

/* ---------- daily clicks chart: thin daily bars, 7-day average line, true zero baseline ---------- */
function ClicksChart({ compact = false, narrow = false }: { compact?: boolean; narrow?: boolean }) {
  // two drawings: 640 wide for desktop, 340 wide for phones so labels stay ~11px on screen
  const W = narrow ? 340 : 640, H = narrow ? 190 : compact ? 168 : 200, L = 24, R = 6, T = 10, B = 24;
  const max = 20; // peak day is 20 clicks (30 Nov); the axis is not stretched or cut
  const n = afsDaily.length;
  const bw = (W - L - R) / n;
  const x = (i: number) => L + i * bw;
  const y = (v: number) => T + (H - T - B) * (1 - v / max);
  const ma = afsDaily.map((_, i) => { const s = afsDaily.slice(Math.max(0, i - 6), i + 1); return s.reduce((a, d) => a + d[0], 0) / s.length; });
  const line = ma.map((v, i) => `${i ? "L" : "M"}${(x(i) + bw / 2).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  // month ticks: index of 1 Oct, 1 Nov, 1 Dec from 4 Sep
  const months: [number, string][] = narrow ? [[27, "Oct"], [58, "Nov"], [88, "Dec"]] : [[0, "4 Sep"], [27, "1 Oct"], [58, "1 Nov"], [88, "1 Dec"]];
  const tid = narrow ? "n" : "w";
  return (
    <figure className={`${w.chart} ${narrow ? w.chartNarrow : w.chartWide}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`afs-chart-t-${tid} afs-chart-d-${tid}`}>
        <title id={`afs-chart-t-${tid}`}>AFS Removals: daily Google clicks, 4 September to 3 December 2026</title>
        <desc id={`afs-chart-d-${tid}`}>{`Average ${before.toFixed(1)} clicks a day from 4 September to 14 October, and ${after.toFixed(1)} a day from 15 October to 3 December. Highest day: 20 clicks on 30 November.`}</desc>
        {[0, 5, 10, 15, 20].map((v) => (
          <g key={v}>
            <line x1={L} x2={W - R} y1={y(v)} y2={y(v)} className={v ? w.grid : w.base} />
            <text x={L - 8} y={y(v) + 4} className={w.tick} textAnchor="end">{v}</text>
          </g>
        ))}
        {afsDaily.map((d, i) => <rect key={i} x={x(i) + 0.6} width={Math.max(1, bw - 1.2)} y={y(d[0])} height={y(0) - y(d[0])} className={w.bar} />)}
        <path d={line} className={w.avg} />
        {months.map(([i, t]) => <text key={t} x={x(i) + bw / 2} y={H - 6} className={w.tick} textAnchor={i === 0 ? "start" : "middle"}>{t}</text>)}
      </svg>
      <figcaption className={w.legend}><span className={w.keyBar} aria-hidden="true" />Clicks per day <span className={w.keyLine} aria-hidden="true" />7-day average</figcaption>
    </figure>
  );
}

function Results({ compact = false, chart = true, row = false }: { compact?: boolean; chart?: boolean; row?: boolean }) {
  return (
    <div className={row ? w.resultsRow : w.results}>
      <div className={w.nums}>
        <dl className={w.big}>
          <div><dt>Google clicks</dt><dd>{clicks}</dd></div>
          <div><dt>Impressions</dt><dd>{fmtK(impr)}</dd></div>
        </dl>
        <p className={w.minor}>Average position 21.1 · CTR {ctr}%</p>
      </div>
      {chart && <div className={w.chartCell}><ClicksChart compact={compact} /><ClicksChart narrow /></div>}
      <div className={w.notes}>
        <p className={w.trend}>Clicks per day rose from {before.toFixed(1)} on average before mid-October to {after.toFixed(1)} after it.</p>
        <p className={w.source}>Google Search Console, web search, {fmtDate(AFS_GSC_START)} to {fmtDate(AFS_GSC_END)}. Search visibility, not bookings or revenue.</p>
      </div>
    </div>
  );
}

const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MON[m - 1]} ${y}`;
}

/* the live AFS quote page, cropped: desktop on wide screens, the phone layout on narrow ones */
function QuoteShot({ size = "lg" }: { size?: "lg" | "sm" }) {
  return (
    <figure className={`${w.shot} ${size === "sm" ? w.shotSm : ""}`}>
      <div className={w.plate}>
        <picture>
          <source media="(max-width: 699px)" srcSet="/case-studies/afs-removals/quote-mobile-dec-2026.webp" width={780} height={1440} />
          <img src="/case-studies/afs-removals/quote-desktop-dec-2026.webp" width={1600} height={1003} loading="lazy" decoding="async"
            alt="AFS Removals quote system: the customer picks the move type, size and extras, and a move ticket on the right fills in as they go." />
        </picture>
      </div>
      <figcaption className={w.cap}>Live quote system, afsremovals.com/quote. Captured 9 Dec 2026.</figcaption>
    </figure>
  );
}

const scope: [string, string][] = [
  ["Website and written-quote system", "Live"],
  ["Continuous SEO and guides", "Ongoing"],
  ["Enquiry and source tracking", "Live"],
  ["Customer app", "In development"],
];

function CaseText({ withScope = true }: { withScope?: boolean }) {
  return (
    <div className={w.text}>
      <p className={w.meta}>AFS Removals · House and office removals · UK</p>
      <h3 id="c-afs">One connected digital system for a UK removals business.</h3>
      <p className={w.body}>From being found on Google to a written quote in a few taps, we built the system and keep improving it.</p>
      {withScope && (
        <ul className={w.scope} aria-label="What we run for AFS Removals">
          {scope.map(([t, st]) => <li key={t}><span>{t}</span><small className={st === "In development" ? w.dev : undefined}>{st}</small></li>)}
        </ul>
      )}
      <a className={w.cta} href="https://www.afsremovals.com/quote" target="_blank" rel="noopener">
        See the live quote system <ExportSquare size={16} variant="Linear" color="currentColor" aria-hidden="true" />
        <span className="sr-only"> (opens afsremovals.com in a new tab)</span>
      </a>
    </div>
  );
}

const more: { name: string; what: string; href: string; ext: boolean }[] = [
  { name: "Al Tareeq Decor", what: "English and Arabic website for made-to-measure interiors, Sharjah", href: "https://altareeqdecor.ae", ext: true },
  { name: "Alpha Movers", what: "Removals website and local SEO across London", href: "/case-studies/alpha-movers", ext: false },
  { name: "Just Shine Cleaning", what: "Bilingual cleaning website with prices shown up front, Abu Dhabi", href: "https://justshinecleaningservices.com", ext: true },
];

function MoreWork() {
  return (
    <div className={w.more}>
      <p className={w.moreH}>More of our work</p>
      <ul>
        {more.map((m) => (
          <li key={m.name}>
            <a href={m.href} {...(m.ext ? { target: "_blank", rel: "noopener" } : {})}>
              <b>{m.name}</b><span>{m.what}</span>
              {m.ext ? <ExportSquare size={16} variant="Linear" color="currentColor" aria-hidden="true" /> : <ArrowRight size={16} variant="Linear" color="currentColor" aria-hidden="true" />}
              {m.ext && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* B: three real screens, three steps of a customer's journey */
function Ecosystem() {
  return (
    <ol className={w.eco} aria-label="Three systems we built, in the order a customer meets them">
      <li className={w.ecoMain}>
        <p className={w.step}><b>01</b> Quote<span>AFS Removals · live website</span></p>
        <QuoteShot />
      </li>
      <li>
        <p className={w.step}><b>02</b> Book<span>Cleaning company · customer app</span></p>
        <figure className={w.app}><div className={w.plate}><img src="/case-studies/apps/cleaning-booking-flow-crop.webp" width={576} height={1056} loading="lazy" decoding="async" alt="Booking app: the customer picks cleaners, hours and materials and sees the total, VAT included." /></div></figure>
      </li>
      <li>
        <p className={w.step}><b>03</b> Manage<span>Same company · admin app</span></p>
        <figure className={w.app}><div className={w.plate}><img src="/case-studies/apps/cleaning-bookings-admin-crop.webp" width={576} height={1056} loading="lazy" decoding="async" alt="Admin app: the team sees each booking with its status and price, and assigns cleaners." /></div></figure>
      </li>
    </ol>
  );
}

export function Work({ concept = "a" }: { concept?: WorkConcept }) {
  return (
    <section id="work" className={w.section} aria-labelledby="h-work" data-concept={concept}>
      <div className={w.container}>
        <header className={w.head}>
          <p className={w.kicker}>Selected work</p>
          <h2 id="h-work">Real projects, with their search data.</h2>
          <p className={w.lead}>Systems we built and still run. Every figure names its source and period, and what it does not measure.</p>
        </header>

        {concept === "a" && (
          <article className={w.a} aria-labelledby="c-afs">
            <div className={w.aTop}><QuoteShot /><CaseText /></div>
            <Results row compact />
          </article>
        )}

        {concept === "b" && (
          <article aria-labelledby="c-afs">
            <Ecosystem />
            <div className={w.bRow}><CaseText withScope={false} /><Results compact /></div>
          </article>
        )}

        {concept === "c" && (
          <article className={w.c} aria-labelledby="c-afs">
            <div className={w.cChart}><Results /></div>
            <div className={w.side}><QuoteShot size="sm" /><CaseText withScope={false} /></div>
          </article>
        )}

        <MoreWork />
      </div>
    </section>
  );
}
