"use client";
/* CTA library: 51 layouts + 20 chart layouts, each in 3 themes. Copy uses approved terms only; sample
   events and figures carry an "Example" label. Use: <CtaCardNumber n={37} href="..." />  (theme defaults to ink).
   Motion: every card animates once when it scrolls into view (data-in), never loops except marquee and week plan. */
import { useCallback, useContext, createContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, Chart, DocumentText, Global, Message, SearchStatus, Sms } from "@/components/glyphs";
import { customIcons, CustomIcon } from "@/components/jadeed-global/custom-icons";
import { NavGlyph } from "@/components/jadeed-global/nav-icons";
import s from "./library.module.css";
import { siteConfig } from "@/lib/site";

export const themes = ["ink", "forest", "sage"] as const;
const photo = "/hero-owner-phone-cutout.webp";

/* ---------- small building blocks ---------- */
export const A = { "data-a": "" } as const;
export const d = (i: number, step = 0.1): CSSProperties => ({ "--d": `${(i * step).toFixed(2)}s` }) as CSSProperties;
export const H = ({ children }: { children: ReactNode }) => <h3>{children}</h3>;
export const P = ({ children }: { children: ReactNode }) => <p className={s.soft}>{children}</p>;
export const Ex = () => <span className={s.ex}>Example</span>;
export const F = ({ children }: { children: ReactNode }) => <div className={s.fill}>{children}</div>;
/* custom tick: rounded square with a drawn check, not the stock circle tick */
export const T = ({ i = 0 }: { i?: number }) => (
  <svg className={s.tick} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={d(i)}>
    <rect width="20" height="20" rx="7" /><path d="M5.6 10.4l2.9 2.9 5.9-6.2" pathLength="1" />
  </svg>
);
export const Cnt = ({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) => (
  <span data-count={to} data-prefix={prefix} data-suffix={suffix}>{prefix}{to.toLocaleString("en-GB")}{suffix}</span>
);
export const List = ({ items }: { items: string[] }) => <ul className={s.list}>{items.map((x, i) => <li key={x} {...A} style={d(i)}><T i={i} />{x}</li>)}</ul>;
export const Rows = ({ rows }: { rows: [string, ReactNode][] }) => <ul className={s.rows}>{rows.map(([a, b], i) => <li key={a} {...A} style={d(i, 0.08)}><span>{a}</span><b>{b}</b></li>)}</ul>;
export function X() { return <span className={s.x} aria-hidden="true">×</span>; }
export const Star = ({ i }: { i: number }) => (
  <svg className={s.star} viewBox="0 0 24 24" width="34" height="34" aria-hidden="true" {...A} style={d(i, 0.12)}>
    <path d="M12 2.6c.5 0 .9.3 1.1.8l1.9 4.2 4.5.5c.5.1 1 .4 1.1.9.1.5 0 1-.4 1.3l-3.3 3 1 4.5c.1.5-.1 1-.5 1.3-.4.3-1 .3-1.4.1L12 17.9l-4 2.3c-.4.2-1 .2-1.4-.1-.4-.3-.6-.8-.5-1.3l1-4.5-3.3-3c-.4-.3-.5-.8-.4-1.3.1-.5.6-.8 1.1-.9l4.5-.5 1.9-4.2c.2-.5.6-.8 1.1-.8z" />
  </svg>
);

type L = { name: string; cta: string; body: ReactNode };

/* ---------- interactive / stateful cards ---------- */
function Chat() {
  return (
    <F>
      <p className={s.dateline}>Today</p>
      <div className={s.msg} {...A} style={d(0)}><p className={s.bubble}>Is there a monthly fee?</p><small>10:42</small></div>
      <div className={s.typing} aria-hidden="true"><i /><i /><i /></div>
      <div className={`${s.msg} ${s.msgMine}`} {...A} style={{ "--d": "1.7s" } as CSSProperties}><p className={`${s.bubble} ${s.mine}`}>Not for selected partners. We share eligible revenue.</p><small>10:43 · Read</small></div>
      <Ex />
    </F>
  );
}
/* 7 posts and 1 video = 8 items (decision register, 8 Dec): Friday carries a post AND the video (brief F17). */
const weekDays: [string, "Post" | "Video", string][] = [
  ["Mon", "Post", "Before and after photo"], ["Tue", "Post", "A tip from the job"], ["Wed", "Post", "A recent project"],
  ["Thu", "Post", "A customer review"], ["Fri", "Video", "A post, plus a short behind-the-scenes video"], ["Sat", "Post", "Your local area"], ["Sun", "Post", "Weekly recap"],
];
function Week() {
  const [i, setI] = useState(4);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    /* one pass through the week, then it rests on Friday (motion brief: no endless loop) */
    let n = 0;
    const t = setInterval(() => { n += 1; setI((x) => (x + 1) % 7); if (n >= 7) { clearInterval(t); setAuto(false); } }, 2200);
    return () => clearInterval(t);
  }, [auto]);
  const [day, kind, idea] = weekDays[i];
  return (
    <F>
      <H>7 posts and 1 video, every week</H><small className={s.lbl}>An example week: the topics change, the count does not.</small>
      <div className={s.wdays} role="group" aria-label="Choose a day">
        {weekDays.map(([n, k], x) => <button key={n} type="button" aria-pressed={x === i} data-v={k === "Video"} onClick={() => { setAuto(false); setI(x); }}>{n[0]}<small>{n}</small></button>)}
      </div>
      <div className={s.wpanel} key={i}>
        <span className={s.wthumb} data-v={kind === "Video"} aria-hidden="true">{kind === "Video" ? <svg viewBox="0 0 24 24" width="26" height="26"><path d="M8 5.5v13l11-6.5z" /></svg> : <svg viewBox="0 0 24 24" width="26" height="26"><rect x="4" y="5" width="16" height="14" rx="3" /><circle cx="9.5" cy="10" r="1.6" /><path d="M5 17l4.5-4.5 3 3 2.5-2.5 4 4" /></svg>}</span>
        <span className={s.wtext}><small>{day} · {kind === "Video" ? "Post and video" : kind}</small><b>{idea}</b></span>
      </div>
      <Ex />
    </F>
  );
}
function Toggle() {
  const [a, setA] = useState(true);
  /* the chosen path travels to the form (brief F16) */
  const send = useContext(Extra);
  useEffect(() => send({ journey: a ? "start" : "grow" }), [send, a]);
  return (
    <F>
      <div className={s.seg2}>
        <i className={s.thumb} style={{ transform: a ? "translateX(0)" : "translateX(100%)" }} />
        <button type="button" aria-pressed={a} onClick={() => setA(true)}>Start</button>
        <button type="button" aria-pressed={!a} onClick={() => setA(false)}>Grow</button>
      </div>
      <div className={s.swap} key={a ? "a" : "b"}>
        <H>{a ? "Turn your skill into a business" : "Turn your business into a system"}</H>
        <P>{a ? "You have the skill. We build the digital side." : "You deliver the service. We connect the rest."}</P>
      </div>
      <div className={s.swap} key={a ? "ia" : "ib"}><div className={s.mid}><span className={s.disc}><CustomIcon name={a ? "start" : "grow"} size={84} /></span></div></div>
    </F>
  );
}
const gbp = (n: number) => "£" + n.toLocaleString("en-GB");
const Amount = createContext<(n: number) => void>(() => {});
/* Choices made inside a card (path, trade, market) that its Apply button carries along. Only fixed keys. */
const Extra = createContext<(p: Record<string, string>) => void>(() => {});
/* The query the page already put on this card's link, so a card can start on the page's own trade. */
const Preset = createContext<URLSearchParams>(new URLSearchParams());
const picks = [2000, 4000, 6000, 8000, 10000, 15000];
/* Slider: filled track, ringed thumb with a live value bubble, quick-pick tray below. */
function RangeField({ v, set }: { v: number; set: (n: number) => void }) {
  const min = 1000, max = 20000, pct = ((v - min) / (max - min)) * 100;
  return (
    <div className={s.rf} style={{ "--p": pct + "%" } as CSSProperties}>
      <div className={s.rfTrack}><output className={s.rfTip}>{gbp(v)}</output><input className={s.range} type="range" min={min} max={max} step={500} value={v} onChange={(e) => set(+e.target.value)} aria-label="Eligible revenue" /></div>
      <div className={s.rfTray} role="group" aria-label="Quick amounts">{picks.map((n) => <button key={n} type="button" aria-pressed={v === n} onClick={() => set(n)}>{gbp(n)}</button>)}</div>
    </div>
  );
}
function Share() {
  const [v, setV] = useState(4000);
  const share = useContext(Amount);
  useEffect(() => share(v), [share, v]);
  return (
    <F>
      <H>Estimate our share from revenue</H><p className={s.figure} style={{ fontSize: 48 }}>{gbp(v)}</p><P>a month, if collected from customers (an example)</P>
      <RangeField v={v} set={setV} />
      <div className={s.sbar}><i style={{ flexGrow: 9 }}>You keep {gbp(Math.round(v * 0.9))}</i><i data-k="us" style={{ flexGrow: 1 }}>{gbp(Math.round(v * 0.1))}</i></div>
      <small className={s.lbl}>Shown at up to 10% (5% for larger businesses). Revenue, not profit.</small>
    </F>
  );
}
const pickTrade: Record<string, string> = { Joinery: "furniture", Removals: "removals", Cleaning: "cleaning", Plumbing: "plumbing", Curtains: "curtains", Interiors: "interior", Beauty: "beauty" };
function Pick() {
  const pre = useContext(Preset);
  const [a, setA] = useState(() => Object.keys(pickTrade).find((k) => pickTrade[k] === pre.get("example")) ?? "Joinery");
  const [b, setB] = useState(() => (pre.get("market") === "UAE" ? "UAE" : "UK"));
  const send = useContext(Extra);
  useEffect(() => send({ example: pickTrade[a] ?? "", market: b === "Other" ? "" : b }), [send, a, b]);
  const Chips = ({ list, v, set }: { list: string[]; v: string; set: (x: string) => void }) => <div className={s.chips}>{list.map((c) => <button key={c} type="button" className={s.chipBtn} aria-pressed={v === c} onClick={() => set(c)}>{c}</button>)}</div>;
  return <F><H>Tell us about your business</H><small className={s.lbl}>Your trade</small><Chips list={Object.keys(pickTrade)} v={a} set={setA} /><small className={s.lbl}>Your market</small><Chips list={["UK", "UAE", "Other"]} v={b} set={setB} /></F>;
}

/* ---------- iPhone and receipt ---------- */
export function Iphone() {
  return (
    <div className={s.iphone} {...A} style={d(0)}>
      <div className={s.ipScreen}>
        <i className={s.island} />
        <div className={s.ipStatus}>
          <b>9:41</b>
          <span aria-hidden="true">
            <svg viewBox="0 0 18 12" width="17" height="11"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
            <svg viewBox="0 0 16 12" width="16" height="12"><path d="M8 2.2c2.3 0 4.4.9 6 2.4l1-1.1A10.1 10.1 0 0 0 8 .7 10.100 10.100 0 0 0 1 3.500l1 1.100a8.600 8.600 0 0 1 6-2.400zm0 3.600c1.300 0 2.500.5 3.400 1.300l1-1.100A7.100 7.100 0 0 0 8 4.300c-1.900 0-3.600.7-4.900 1.800l1 1.100c.9-.8 2.100-1.400 3.900-1.400zm0 3.500c.6 0 1.100.2 1.500.6L8 11.400 6.500 9.900c.4-.4.900-.6 1.500-.6z" /></svg>
            <svg viewBox="0 0 27 12" width="26" height="12"><rect x=".5" y=".5" width="22" height="11" rx="3.500" fill="none" strokeOpacity=".5" /><rect x="2" y="2" width="16" height="8" rx="2" /><path d="M24.500 4v4c.8-.3 1.500-1 1.500-2s-.7-1.700-1.500-2z" opacity=".5" /></svg>
          </span>
        </div>
        <p className={s.ipDate}>Wednesday 9 December</p>
        <p className={s.ipTime}>9:41</p>
        {([["New booking", "House move, Saturday", "now"], ["Quote sent", "Two rooms", "12m"], ["Visit booked", "Saturday, 10:00", "1h"]] as const).map(([t, b, w], i) => (
          <div key={t} className={s.ipNote} {...A} style={d(i + 2, 0.35)}><T /><span><b>{t}</b><em>{b}</em></span><small>{w}</small></div>
        ))}
        <i className={s.ipHome} />
      </div>
    </div>
  );
}
function Receipt({ title, rows, label, total }: { title: string; rows: [string, ReactNode][]; label: string; total: string }) {
  return (
    <F>
      <div className={s.rcpt} {...A}>
        <div className={s.rHead}><img src="/jadeed-favicon.webp" alt="" width="26" height="26" /><span><b>Jadeed Solutions</b><small>{title}</small></span></div>
        <div className={s.rMeta}><span>Period<b>November</b></span><span>Status<b>Draft</b></span></div>
        <Rows rows={rows} />
        <p className={s.total}><span>{label}</span><b>{total}</b></p>
        <i className={s.barcode} aria-hidden="true" />
      </div>
      <Ex />
    </F>
  );
}

/* ---------- chart pieces ---------- */
const CW = 300, CH = 110;
export const pathOf = (ys: number[]) => ys.map((y, i) => `${i ? "L" : "M"}${((i * CW) / (ys.length - 1)).toFixed(1)} ${y}`).join(" ");
export function LineChart({ ys, area = false, labels = ["Week 1", "Week 12"] }: { ys: number[]; area?: boolean; labels?: [string, string] | string[] }) {
  const last = ys[ys.length - 1];
  return (
    <>
      <svg className={s.svg} viewBox={`0 0 ${CW} ${CH + 14}`} role="img" aria-label="Example trend line">
        {[20, 55, 90].map((y) => <line key={y} x1="0" x2={CW} y1={y} y2={y} className={s.grid} />)}
        {area && <path d={`${pathOf(ys)} L${CW} ${CH} L0 ${CH} Z`} className={s.areaFill} {...A} style={d(4)} />}
        <path d={pathOf(ys)} pathLength="1" className={s.stroke} {...A} />
        <circle cx={CW} cy={last} r="5" className={s.dot} {...A} style={d(9)} />
        <text x="0" y={CH + 12} className={s.axis}>{labels[0]}</text><text x={CW} y={CH + 12} textAnchor="end" className={s.axis}>{labels[1]}</text>
      </svg>
    </>
  );
}
const polar = (i: number, v: number, n = 5, cx = 110, cy = 100, R = 72) => `${(cx + R * v * Math.sin((2 * Math.PI * i) / n)).toFixed(1)},${(cy - R * v * Math.cos((2 * Math.PI * i) / n)).toFixed(1)}`;
export const Bars = ({ vals, labels }: { vals: number[]; labels: string[] }) => (
  <div className={s.vbars}>{vals.map((v, i) => <span key={labels[i]}><i {...A} style={{ ...d(i, 0.09), height: v }} data-last={i === vals.length - 1} /><small>{labels[i]}</small></span>)}</div>
);

/* ---------- the layouts ---------- */
export const layouts: L[] = [
  { name: "Checklist", cta: "Apply for a Growth Partnership", body: <F><h3 className={s.hLg}>You do the work. We bring the system.</h3><List items={["Website and SEO", "Social media, every week", "Software in the agreed scope", "A shared dashboard", "Monthly reporting", "A review every quarter"]} /></F> },
  { name: "Big rate", cta: "See if you qualify", body: <F><p className={s.figure}><Cnt to={10} prefix="Up to " suffix="%" /></p><p className={s.lead}>of eligible collected revenue. 5% for larger businesses.</p><div className={s.meters}><div><span>Standard</span><i {...A} style={{ ...d(1), "--w": "100%" } as CSSProperties} /><b>10%</b></div><div><span>Larger business</span><i {...A} style={{ ...d(2), "--w": "50%" } as CSSProperties} /><b>5%</b></div></div></F> },
  { name: "Person", cta: "Apply now", body: <><H>Ready to grow your service business?</H><div className={s.person}><img src={photo} alt="" /><span className={s.chipFloat} {...A} style={d(5)}><T />New enquiry</span></div></> },
  { name: "Product screen", cta: "Get a quote system", body: <F><H>Quotes customers finish in taps</H><div className={s.mock}><div className={s.opts}><span data-on="true">House</span><span>Flat</span><span>Office</span></div><div className={s.opts}><span>Studio</span><span data-on="true" data-late="">2 bed</span><span>3 bed</span></div><div className={s.sum}><small>Your move</small><b>2-bed house</b><div className={s.tags}><em>Packing</em><em>Cleaning</em></div></div></div><P>Based on the AFS Removals quote form.</P></F> },
  { name: "Steps", cta: "Start my application", body: <F><H>Start in three steps</H><ol className={s.big3}>{["Send the short form", "Written review in about 5 working days", "We build the agreed scope"].map((t, i) => <li key={t} {...A} style={d(i, 0.22)}><i>{i + 1}</i><span>{t}</span></li>)}</ol></F> },
  { name: "Question", cta: "Find out how", body: <F><p className={s.huge}>Tired of paying fees before work comes in?</p><ul className={s.pains}>{["Upfront fees", "Monthly retainers", "Unclear reports"].map((c, i) => <li key={c} {...A} style={d(i + 2, 0.18)}><X />{c}</li>)}</ul></F> },
  { name: "Chat", cta: "Ask us yourself", body: <Chat /> },
  { name: "Who does what", cta: "Partner with us", body: <F><H>A clear split of work</H><ul className={s.who}>{([["Website and search", "Jadeed"], ["Social media", "Jadeed"], ["Software and reporting", "Jadeed"], ["Doing the job", "You"], ["Customer care", "You"], ["Quotes and pricing", "You"]] as const).map(([a, b], i) => <li key={a} {...A} style={d(i, 0.09)}><span>{a}</span><em data-you={b === "You"}>{b}</em></li>)}</ul></F> },
  { name: "Icon tiles", cta: "Build my system", body: <F><H>One system, four parts</H><div className={s.tiles}>{([[Global, "Website"], [SearchStatus, "Search"], [Sms, "Enquiries"], [Chart, "Reports"]] as const).map(([I, t], i) => <span key={t} {...A} style={d(i, 0.12)}><b className={s.ico}><I size={26} variant="Linear" color="currentColor" /></b>{t}</span>)}</div></F> },
  { name: "Drawn icon", cta: "Start your business", body: <div className={s.mid}><span className={`${s.disc} ${s.float}`}><CustomIcon name="start" size={96} /></span><H>Have the skill? Build the business.</H></div> },
  { name: "Growth", cta: "Grow my business", body: <F><H>See what brings the work</H><p className={s.barNote} {...A} style={d(7)}>Month 6 <b>best month</b></p><Bars vals={[34, 48, 42, 70, 92, 124]} labels={["M1", "M2", "M3", "M4", "M5", "M6"]} /><Ex /></F> },
  { name: "Timeline", cta: "Set up my journey", body: <F><H>From search to paid job</H><ul className={s.line}>{([["Found on Google", "Mon 09:12"], ["Quote requested", "Mon 09:20"], ["Visit booked", "Tue 14:00"], ["Job paid", "Fri 16:30"]] as const).map(([a, b], i) => <li key={a} {...A} style={d(i, 0.28)}><span>{a}</span><small>{b}</small></li>)}</ul><Ex /></F> },
  { name: "Notifications", cta: "Get set up", body: <F><div className={s.nhead}><b>Notifications</b><em>3 new</em></div><div className={s.notes}>{([["New enquiry", "now"], ["Quote sent", "12m"], ["Booking confirmed", "1h"], ["Review received", "Yesterday"]] as const).map(([a, b], i) => <span key={a} {...A} style={d(i, 0.3)}><T i={i} /><b>{a}</b><small>{b}</small></span>)}</div><Ex /></F> },
  { name: "Split sum", cta: "Check my numbers", body: <F><H>On £1,000 collected</H><div className={s.donutRow}><svg viewBox="0 0 120 120" width="132" height="132" className={s.donut} role="img" aria-label="£900 you keep, £100 Jadeed"><circle cx="60" cy="60" r="46" pathLength="100" className={s.dTrack} /><circle cx="60" cy="60" r="46" pathLength="100" strokeDasharray="90 100" className={s.dArc} {...A} /><text x="60" y="58" textAnchor="middle" className={s.dBig}>£1,000</text><text x="60" y="74" textAnchor="middle" className={s.dSm}>collected</text></svg><ul className={s.key}><li><i /><b><Cnt to={900} prefix="£" /></b><span>you keep</span></li><li><i data-k="us" /><b><Cnt to={100} prefix="£" /></b><span>Jadeed, at 10%</span></li></ul></div><small className={s.lbl}>Revenue, not profit.</small></F> },
  { name: "Ticket", cta: "Request my review", body: <F><div className={s.tkt2} {...A}><div className={s.tMain}><small>Preliminary assessment</small><b>Free</b><span>for selected applicants</span><em>Written review in about 5 working days</em></div><div className={s.tStub} aria-hidden="true"><i className={s.barcode2} /><small>Review</small></div></div></F> },
  { name: "Industries", cta: "Apply for my trade", body: <F><H>Built for real service work</H><div className={s.icons}>{([["furniture", "Joinery"], ["removals", "Removals"], ["cleaning", "Cleaning"], ["curtains", "Curtains"], ["interior", "Interiors"], ["beauty", "Beauty"]] as const).map(([n, l], i) => <span key={n} {...A} style={d(i, 0.09)}><b className={s.ico2}><NavGlyph name={n} size={52} /></b>{l}</span>)}</div></F> },
  { name: "Week plan", cta: "See the plan", body: <Week /> },
  { name: "Quarters", cta: "Start quarter one", body: <F><H>12 months, reviewed every quarter</H><div className={s.stairs}>{[["Q1", "Foundation", 56], ["Q2", "Visibility", 70], ["Q3", "Improve", 85], ["Q4", "Maturity", 100]].map(([q, w, x], i) => <span key={q as string} {...A} style={{ ...d(i, 0.2), width: `${x}%` }}><b>{q}</b>{w}</span>)}</div></F> },
  { name: "Search bar", cta: "Get found", body: <F><H>Be easy to find</H><p className={s.search}><SearchStatus size={20} variant="Linear" color="#2e7d3c" /><span className={s.typed}>fitted wardrobes near me</span></p><ul className={s.res}><li data-top="true" {...A} style={d(7, 0.2)}><span className={s.onwhite}><T /></span>Your business<small>Service page</small></li><li {...A} style={d(8, 0.2)}>Another business</li><li {...A} style={d(9, 0.2)}>Another business</li></ul><Ex /></F> },
  { name: "Two columns", cta: "Switch to partnership", body: <F><H>Fee or share?</H><div className={s.vsRows}><div {...A} style={d(0)}><b>Fixed fee</b><span>Paid whether work arrives or not</span><i style={{ "--w": "100%" } as CSSProperties} /></div><div data-hi="true" {...A} style={d(2)}><b>Partnership</b><span>We earn when you earn</span><i style={{ "--w": "55%" } as CSSProperties} /></div></div></F> },
  { name: "Statement", cta: "Join us", body: <F><p className={s.huge}>We earn when <em>you</em> earn.</p><svg className={s.svg} viewBox="0 0 300 80" aria-hidden="true"><path d="M0 62 C60 58 90 44 140 38 S240 14 300 8" pathLength="1" className={s.stroke} {...A} /><path d="M0 72 C60 70 90 62 140 58 S240 46 300 40" pathLength="1" className={s.stroke2} {...A} style={d(3)} /></svg><div className={s.legend}><span><i /> You</span><span><i data-k="us" /> Jadeed</span></div></F> },
  { name: "Calendar", cta: "Fill my diary", body: <F><H>A diary worth opening</H><div className={s.cal2}>{["M", "T", "W", "T", "F", "S", "S"].map((x, i) => <b key={i}>{x}</b>)}{Array.from({ length: 21 }, (_, i) => <i key={i} data-on={[2, 5, 9, 12, 13, 17, 19].includes(i)} {...A} style={d(i, 0.04)} />)}</div><Ex /></F> },
  { name: "Founder", cta: "Apply to Sameer's team", body: <F><span className={s.logoDisc} {...A}><img src="/jadeed-favicon.webp" alt="" /></span><p className={s.quote} {...A} style={d(2)}>“We build the systems. You build the business.”</p><P>Sameer Ahmad Basra, Founder, Jadeed Solutions</P></F> },
  { name: "Not for everyone", cta: "I am a fit", body: <F><H>We choose partners carefully</H><List items={["You do quality work", "You record revenue openly", "You can take on more jobs"]} /></F> },
  { name: "Orbit", cta: "Connect my business", body: <F><H>Everything around your business</H><div className={s.orbit}><i className={s.ping} /><i className={`${s.ping} ${s.ping2}`} /><b>You</b>{(["website", "seo", "software", "bi"] as (keyof typeof customIcons)[]).map((n, i) => <span key={n} {...A} style={d(i + 1, 0.18)}><CustomIcon name={n} size={38} /></span>)}</div></F> },
  { name: "Promise and no promise", cta: "Read the terms", body: <F><H>What we say, and what we do not</H><div className={`${s.two} ${s.stack1}`}><div data-hi="true" {...A}><b>We promise</b><List items={["Honest reporting", "Work every week", "A review every quarter"]} /></div><div {...A} style={d(2)}><b>We never promise</b><ul className={s.list}><li><X />Rankings</li><li><X />Bookings</li><li><X />Revenue</li></ul></div></div></F> },
  { name: "Do you qualify", cta: "Check my fit", body: <F><H>Three quick questions</H><ul className={s.q}>{["Do you deliver a skilled service?", "Can you take on more jobs?", "Will you record revenue openly?"].map((t, i) => <li key={t} {...A} style={d(i, 0.2)}>{t}</li>)}</ul></F> },
  { name: "Phone", cta: "Get this on my phone", body: <div className={s.phoneWrap}><Iphone /></div> },
  { name: "Statement receipt", cta: "See how reporting works", body: <Receipt title="Monthly statement" rows={[["Eligible revenue", "£4,000"], ["Agreed share", "10%"]]} label="Due" total="£400" /> },
  { name: "Five days", cta: "Request my review", body: <F><p className={s.figure}><Cnt to={5} suffix=" days" /></p><div className={s.days}>{[1, 2, 3, 4, 5].map((n) => <span key={n} data-on={n === 5} {...A} style={d(n - 1, 0.16)}>{n === 5 ? <T i={5} /> : n}</span>)}</div><P>A written review of your business, for selected applicants.</P></F> },
  { name: "UK first", cta: "Apply from the UK", body: <F><H>Starting with the UK</H><ul className={s.markets}>{["UK", "US", "Canada", "UAE"].map((c, i) => <li key={c} data-on={i === 0} {...A} style={d(i, 0.1)}><i />{c}<small>{i === 0 ? "Open now" : "Case by case"}</small></li>)}</ul></F> },
  { name: "Before and after", cta: "Connect my business", body: <F><div className={s.two}><div {...A}><small>Before</small><ul className={s.list}><li><X />Scattered enquiries</li><li><X />Separate tools</li></ul></div><div data-hi="true" {...A} style={d(2)}><small>After</small><List items={["One system", "Shared report"]} /></div></div></F> },
  { name: "Real data", cta: "See the AFS evidence", body: <F><H>AFS Removals, 3 months</H><div className={s.split}><span {...A}><small>Google clicks</small><Cnt to={590} /></span><span {...A} style={d(2)}><small>Impressions</small><Cnt to={170} suffix="K" /></span></div><P>Search Console, 4 Sep to 3 Dec 2026. Search visibility, not bookings.</P></F> },
  { name: "Ring", cta: "Start my 12 months", body: <F><div className={s.ringWrap}><svg viewBox="0 0 120 120" width="170" height="170" aria-hidden="true"><circle cx="60" cy="60" r="50" pathLength="100" className={s.dTrack} /><circle cx="60" cy="60" r="50" pathLength="100" strokeDasharray="100 100" className={s.dArc} {...A} />{[0, 25, 50, 75].map((p) => <line key={p} x1="60" y1="4" x2="60" y2="14" className={s.tickLine} transform={`rotate(${p * 3.6} 60 60)`} />)}</svg><span className={s.ringNum}><b><Cnt to={12} /></b><small>months</small></span></div><P>A review every quarter.</P></F> },
  { name: "Toggle", cta: "Apply for this path", body: <Toggle /> },
  { name: "Slider", cta: "Apply with these figures", body: <Share /> },
  { name: "Service chips", cta: "Build my system", body: <F><H>Everything, together</H><div className={s.marq}>{[["Website", "SEO", "Social", "Software", "AI", "Dashboard"], ["Automation", "Quotes", "Booking", "Reports", "Reviews", "Video"], ["Local search", "Content", "Email", "Tracking", "Support", "Strategy"]].map((row, r) => <div key={r} data-r={r % 2}><span>{row.map((c) => <em key={c}>{c}</em>)}</span></div>)}</div></F> },
  { name: "Reviews", cta: "Read the reviews", body: <F><H>Reviewed in public</H>{/* brief F20: each platform with its own score and count; the bar is the score out of 5 */}<ul className={s.rbars}>{([["Trustpilot", "4.0/5 · 3 reviews", "80%"], ["Clutch", "5.0/5 · 1 review", "100%"]] as const).map(([a, b, w], i) => <li key={a}><span>{a}</span><i {...A} style={{ ...d(i, 0.1), "--w": w } as CSSProperties} /><b>{b}</b></li>)}</ul><P>Read every review on the platform itself.</P></F> },
  { name: "Client quote", cta: "Work like Alpha Movers", body: <F><span className={s.qmark} {...A}>“</span><p className={s.quote} {...A} style={d(1)}>Paying 10% after bookings was the model that made sense.”</p><P>Abdullah Bin Mustafa, Alpha Movers, London</P></F> },
  { name: "Bring these", cta: "Continue to application", body: <F><H>What to have ready</H><List items={["Your trade and area", "Two photos of recent work", "How you handle enquiries today"]} /></F> },
  { name: "Two buttons", cta: "Apply for a Growth Partnership", body: <F><H>Questions first?</H><a className={s.opt} href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer" {...A}><Message size={24} variant="Linear" color="currentColor" className={s.acc} /><span><b>Message on WhatsApp</b>Ask anything, in your language</span><ArrowRight size={18} color="currentColor" /></a><a className={s.opt} href="/how-it-works" {...A} style={d(2)}><DocumentText size={24} variant="Linear" color="currentColor" className={s.acc} /><span><b>Read how it works</b>Two minutes</span><ArrowRight size={18} color="currentColor" /></a></F> },
  { name: "Text link", cta: "Apply", body: <F><p className={s.huge}><span className={s.reveal} {...A}>Your service.</span><br /><span className={s.reveal} {...A} style={d(3)}>Our systems.</span><br /><em className={s.reveal} {...A} style={d(6)}>One partnership.</em></p></F> },
  { name: "Three mini cards", cta: "Choose my path", body: <F><div className={s.minis}>{[["Start", "Skill, no business yet"], ["Grow", "Running, want more work"], ["Scale", "Established, want a system"]].map(([a, b], i) => <span key={a} {...A} style={d(i, 0.2)}><b>{a}</b>{b}</span>)}</div></F> },
  { name: "Email field", cta: "Continue to application", body: <Pick /> },
  { name: "Weeks", cta: "See the first month", body: <F><H>Your first month</H><div className={s.wk4}>{[["W1", "Research"], ["W2", "Plan and brand"], ["W3", "Build"], ["W4", "Review"]].map(([w, t], i) => <span key={w} {...A} style={d(i, 0.2)}><b>{w}</b>{t}<i style={{ "--w": `${(i + 1) * 25}%` } as CSSProperties} /></span>)}</div></F> },
  { name: "Fee versus share bars", cta: "Compare for my business", body: <F><H>Cost as work grows</H><svg className={s.svg} viewBox="0 0 300 130" role="img" aria-label="Example: a fixed fee stays flat while a revenue share follows revenue"><line x1="0" x2="300" y1="110" y2="110" className={s.grid} /><path d="M0 50 L300 50" pathLength="1" className={s.strokeMute} {...A} /><path d="M0 104 C70 98 110 84 160 62 S250 18 300 8" pathLength="1" className={s.stroke} {...A} style={d(3)} /><circle cx="300" cy="8" r="5" className={s.dot} {...A} style={d(11)} /><text x="0" y="126" className={s.axis}>Less work</text><text x="300" y="126" textAnchor="end" className={s.axis}>More work</text></svg><div className={s.legend}><span><i data-k="us" /> Fixed fee: flat</span><span><i /> Share: follows revenue</span></div><Ex /></F> },
  { name: "Key", cta: "Unlock my plan", body: <div className={s.mid}><span className={`${s.disc} ${s.float}`}><CustomIcon name="interior" size={96} /></span><H>Own your business. We build the digital side.</H></div> },
  { name: "Terms grid", cta: "Read the full terms", body: <F><div className={s.grid4}>{([["12", "months"], ["30", "days notice"], ["Q", "reviews"], ["10%", "or 5%"]] as const).map(([b, t], i) => <span key={t} {...A} style={d(i, 0.12)}><b>{b}</b>{t}</span>)}</div></F> },
  { name: "Plant", cta: "Plant my first step", body: <div className={s.mid}><span className={`${s.disc} ${s.grow}`}><CustomIcon name="grow" size={96} /></span><H>Small start. Steady growth.</H></div> },
  { name: "Receipt", cta: "Get my plan", body: <Receipt title="What you get" rows={[["Custom website", <T key="a" i={1} />], ["Continuous SEO", <T key="b" i={2} />], ["7 posts + 1 video a week", <T key="c" i={3} />], ["Shared dashboard", <T key="d" i={4} />]]} label="Upfront fee" total="None" /> },
  { name: "Big yes", cta: "Say yes", body: <F><p className={s.giant}>Yes?</p><P>Ready to work as partners?</P><div className={s.chips}>{["Reviewed by a person", "12 months", "No fixed fee"].map((c, i) => <span key={c} {...A} style={d(i + 2, 0.15)}>{c}</span>)}</div></F> },

  /* ---------- 52 to 71: chart layouts (all figures are examples) ---------- */
  { name: "Line chart", cta: "See how reporting works", body: <F><H>Enquiries over 12 weeks</H><LineChart ys={[84, 80, 76, 78, 66, 68, 56, 58, 44, 40, 28, 20]} /><Ex /></F> },
  { name: "Area chart", cta: "See how reporting works", body: <F><H>Search visibility, six months</H><LineChart area ys={[90, 86, 80, 70, 74, 58, 50, 40, 36, 24, 18]} labels={["Month 1", "Month 6"]} /><Ex /></F> },
  { name: "Bar chart", cta: "See how reporting works", body: <F><H>Enquiries by month</H><Bars vals={[40, 56, 50, 78, 98, 126]} labels={["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]} /><Ex /></F> },
  { name: "Horizontal bars", cta: "See how reporting works", body: <F><H>Where enquiries come from</H><ul className={s.hbars}>{([["Google search", 46], ["Google Maps", 28], ["Referrals", 16], ["Social", 10]] as const).map(([a, v], i) => <li key={a}><span>{a}</span><i {...A} style={{ ...d(i, 0.15), "--w": `${v * 2}%` } as CSSProperties} /><b>{v}%</b></li>)}</ul><Ex /></F> },
  { name: "Stacked bar", cta: "See how reporting works", body: <F><H>What happens to enquiries</H><div className={s.stack}>{([["Booked", 38], ["Quoted", 34], ["Open", 28]] as const).map(([a, v], i) => <i key={a} data-k={i} {...A} style={{ ...d(i, 0.2), flexGrow: v }}>{v}%</i>)}</div><ul className={s.dots}>{["Booked", "Quoted", "Open"].map((a, i) => <li key={a}><i data-k={i} />{a}</li>)}</ul><Ex /></F> },
  { name: "Donut chart", cta: "See how reporting works", body: <F><H>Lead sources</H><div className={s.donutRow}><svg viewBox="0 0 120 120" width="132" height="132" className={s.donut} role="img" aria-label="Example lead sources"><circle cx="60" cy="60" r="46" pathLength="100" className={s.dTrack} /><circle cx="60" cy="60" r="46" pathLength="100" strokeDasharray="49 100" className={s.dArc} {...A} /><circle cx="60" cy="60" r="46" pathLength="100" strokeDasharray="29 100" strokeDashoffset="-50" className={s.dArc2} {...A} style={d(3)} /><circle cx="60" cy="60" r="46" pathLength="100" strokeDasharray="19 100" strokeDashoffset="-80" className={s.dArc3} {...A} style={d(6)} /></svg><ul className={s.key}>{([["Search", "50%"], ["Maps", "30%"], ["Other", "20%"]] as const).map(([a, v], i) => <li key={a}><i data-k={i} /><b>{v}</b><span>{a}</span></li>)}</ul></div><Ex /></F> },
  { name: "Gauge", cta: "See how reporting works", body: <F><H>Quote rate</H><div className={s.gauge}><svg viewBox="0 0 200 110" aria-hidden="true"><path d="M20 100 A80 80 0 0 1 180 100" pathLength="100" className={s.dTrack} /><path d="M20 100 A80 80 0 0 1 180 100" pathLength="100" strokeDasharray="72 100" className={s.dArc} {...A} /></svg><b><Cnt to={72} suffix="%" /></b></div><P>Share of enquiries that received a quote.</P><Ex /></F> },
  { name: "Progress rings", cta: "See how reporting works", body: <F><H>Weekly targets</H><div className={s.donutRow}><svg viewBox="0 0 120 120" width="132" height="132" className={s.donut} aria-hidden="true">{([[50, 78], [38, 62], [26, 45]] as const).map(([r, v], i) => <g key={r}><circle cx="60" cy="60" r={r} pathLength="100" className={s.dTrack2} /><circle cx="60" cy="60" r={r} pathLength="100" strokeDasharray={`${v} 100`} className={s.dArc} {...A} style={d(i, 0.25)} /></g>)}</svg><ul className={s.key}>{([["Posts", "78%"], ["Video", "62%"], ["Replies", "45%"]] as const).map(([a, v]) => <li key={a}><i /><b>{v}</b><span>{a}</span></li>)}</ul></div><Ex /></F> },
  { name: "Sparkline stat", cta: "See how reporting works", body: <F><p className={s.figure}><Cnt to={24} prefix="+" suffix="%" /></p><p className={s.lead}>enquiries compared with last month</p><svg className={s.svg} viewBox="0 0 300 60" aria-hidden="true"><path d={pathOf([40, 36, 41, 31, 32, 23, 27, 16, 18, 9])} pathLength="1" className={s.stroke} {...A} /></svg><Ex /></F> },
  { name: "Funnel", cta: "See how reporting works", body: <F><H>From search to booking</H><ul className={s.funnel}>{([["Found on Google", "1,200", 100], ["Enquired", "180", 74], ["Quoted", "96", 52], ["Booked", "58", 34]] as const).map(([a, n, w], i) => <li key={a} {...A} style={{ ...d(i, 0.2), width: `${w}%` }}><span>{a}</span><b>{n}</b></li>)}</ul><Ex /></F> },
  { name: "Heat map", cta: "See how reporting works", body: <F><H>Busiest times of the week</H><div className={s.heat}>{["M", "T", "W", "T", "F", "S", "S"].map((x, i) => <b key={i}>{x}</b>)}{[1, 2, 2, 3, 3, 1, 0, 2, 3, 3, 4, 4, 2, 1, 1, 2, 4, 4, 3, 3, 2, 0, 1, 2, 2, 2, 1, 0].map((v, i) => <i key={i} data-l={v} {...A} style={d(i, 0.025)} />)}</div><Ex /></F> },
  { name: "Radar", cta: "See how reporting works", body: <F><H>Where the system is strong</H><svg className={s.svg} viewBox="0 0 220 200" role="img" aria-label="Example radar chart">{[1, 0.66, 0.33].map((r) => <polygon key={r} points={[0, 1, 2, 3, 4].map((i) => polar(i, r)).join(" ")} className={s.gridPoly} />)}{[0, 1, 2, 3, 4].map((i) => <line key={i} x1="110" y1="100" x2={polar(i, 1).split(",")[0]} y2={polar(i, 1).split(",")[1]} className={s.grid} />)}<polygon points={[0.9, 0.8, 0.7, 0.86, 0.6].map((v, i) => polar(i, v)).join(" ")} className={s.radar} {...A} />{["Website", "Search", "Social", "Reviews", "Speed"].map((l, i) => { const [x, y] = polar(i, 1.2).split(",").map(Number); return <text key={l} x={x} y={y + 3} textAnchor="middle" className={s.axis}>{l}</text>; })}</svg><Ex /></F> },
  { name: "Bubbles", cta: "See how reporting works", body: <F><H>Biggest sources of work</H><div className={s.bubbles}>{([["Search", 112, "8%", "6%"], ["Maps", 84, "62%", "14%"], ["Referral", 64, "34%", "60%"], ["Social", 50, "70%", "62%"]] as const).map(([a, z, l, t], i) => <span key={a} {...A} style={{ ...d(i, 0.18), width: z, height: z, left: l, top: t }}>{a}</span>)}</div><Ex /></F> },
  { name: "Waterfall", cta: "See how reporting works", body: <F><H>From enquiry to booking</H><div className={s.wf}>{([["Enquiries", 100, 0], ["No reply", 20, 80], ["Not a fit", 24, 56], ["Booked", 56, 0]] as const).map(([a, h, o], i) => <span key={a}><i data-last={i === 3} data-down={i === 1 || i === 2} {...A} style={{ ...d(i, 0.2), height: h * 1.15, marginBottom: o * 1.15 }} /><small>{a}</small></span>)}</div><Ex /></F> },
  { name: "Step chart", cta: "See how reporting works", body: <F><H>Four quarters, four steps</H><svg className={s.svg} viewBox="0 0 300 120" aria-hidden="true">{[30, 60, 90].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} className={s.grid} />)}<path d="M0 100 H75 V76 H150 V50 H225 V20 H300" pathLength="1" className={s.stroke} {...A} /><text x="38" y="116" textAnchor="middle" className={s.axis}>Q1</text><text x="113" y="116" textAnchor="middle" className={s.axis}>Q2</text><text x="188" y="116" textAnchor="middle" className={s.axis}>Q3</text><text x="263" y="116" textAnchor="middle" className={s.axis}>Q4</text></svg><P>A review at every step.</P></F> },
  { name: "Lollipop", cta: "See how reporting works", body: <F><H>Pages that bring enquiries</H><ul className={s.lolli}>{([["Home", 62], ["Kitchens", 88], ["Wardrobes", 70], ["About", 34], ["Contact", 48]] as const).map(([a, v], i) => <li key={a}><span>{a}</span><i {...A} style={{ ...d(i, 0.14), "--w": `${v}%` } as CSSProperties} /></li>)}</ul><Ex /></F> },
  { name: "Treemap", cta: "See how reporting works", body: <F><H>Where the work goes</H><div className={s.tree}>{([["Website and SEO", "a"], ["Social", "b"], ["Software", "c"], ["Reports", "d"]] as const).map(([a, g], i) => <span key={a} style={{ gridArea: g, ...d(i, 0.15) }} {...A}>{a}</span>)}</div><Ex /></F> },
  { name: "Gantt", cta: "See how reporting works", body: <F><H>The 12 months at a glance</H><div className={s.gantt}><div className={s.gHead}>{["Q1", "Q2", "Q3", "Q4"].map((q) => <b key={q}>{q}</b>)}</div>{([["Website", 0, 2], ["SEO", 0, 12], ["Social", 1, 12], ["Software", 3, 9]] as const).map(([a, st, en], i) => <div key={a} className={s.gRow}><span>{a}</span><i {...A} style={{ ...d(i, 0.18), gridColumn: `${st + 1} / ${en + 1}` }} /></div>)}</div><Ex /></F> },
  { name: "Target bar", cta: "See how reporting works", body: <F><H>Reviews toward a target</H><div className={s.bullet}><i className={s.bBand} /><i className={s.bVal} {...A} style={{ "--w": "70%" } as CSSProperties} /><i className={s.bTarget} /></div><div className={s.legend}><span>35 reviews</span><span>Target 50</span></div><Ex /></F> },
  { name: "Pictogram", cta: "See how reporting works", body: <F><H>On every £1,000 collected</H><div className={s.picto}>{Array.from({ length: 10 }, (_, i) => <i key={i} data-us={i === 9} {...A} style={d(i, 0.07)} />)}</div><P>£900 you keep. £100 Jadeed, at 10%. Revenue, not profit.</P></F> },
];

/* Where each card's button goes on the live site, chosen from its CTA wording. */
export function hrefFor(n: number): string {
  const cta = layouts[n - 1]?.cta ?? "";
  if (/reporting works/i.test(cta)) return "/reporting";
  if (/terms/i.test(cta)) return "/pricing";
  if (/AFS evidence/i.test(cta)) return "/portfolio#afs-removals";
  if (/case study/i.test(cta)) return "/case-studies/alpha-movers";
  if (/work like Alpha Movers/i.test(cta)) return "/apply?service=partnership&example=removals&market=UK";
  if (/Alpha Movers/.test(cta)) return "/case-studies/alpha-movers";
  if (/reviews/i.test(cta)) return "/portfolio#reviews";
  if (/Check my numbers/i.test(cta)) return "/#estimator";
  if (/first month|See the plan|journey|quarter one|12 months/i.test(cta)) return "/how-it-works";
  if (/with these figures/i.test(cta)) return "/apply?service=partnership";
  if (/Compare|numbers|Switch to partnership|figures/i.test(cta)) return "/pricing";
  if (/Ask us yourself/i.test(cta)) return "/contact";
  if (/request my review/i.test(cta)) return "/apply?service=partnership&offer=review";
  return "/apply?service=partnership";
}

/* Shared card shell: theme and scroll-in motion. Used by CTA and content cards. */
export function CardShell({ theme = "ink", plain = false, children }: { theme?: (typeof themes)[number]; plain?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el); return () => io.disconnect();
  }, []);
  /* Numbers are shown exact from the first frame, never counted up (motion brief M09, 21 Dec 2026):
     a rate or a figure must never be seen at a wrong interim value. Bars and rows still ease in. */
  return <article ref={ref} className={`${s.card} ${plain ? s.plain : ""}`} data-theme-card={theme} data-in={on ? "true" : "false"}>{children}</article>;
}

export function CtaCardNumber({ n, href, theme = "ink" }: { n: number; href: string; theme?: (typeof themes)[number] }) {
  const l = layouts[n - 1];
  /* a card with a slider sends the figure along with its button */
  const [amount, setAmount] = useState(0);
  const [extra, setExtra] = useState<Record<string, string>>({});
  const sendExtra = useCallback((p: Record<string, string>) => setExtra(p), []);
  let to = amount && href.startsWith("/apply?") ? `${href}&amount=${amount}` : href;
  if (href.startsWith("/apply?")) {
    const u = new URLSearchParams(to.slice(7));
    for (const [k, v] of Object.entries(extra)) { if (v) u.set(k, v); else u.delete(k); }
    if (Object.keys(extra).length) to = "/apply?" + u;
  }
  return (
    <CardShell theme={theme}>
      <Amount.Provider value={setAmount}><Extra.Provider value={sendExtra}><Preset.Provider value={new URLSearchParams(href.split("?")[1] ?? "")}>{l.body}</Preset.Provider></Extra.Provider></Amount.Provider>
      {/* a button that would only reopen this same page is left out (brief F15) */}
      {href && <a className={s.btn} href={to}>{l.cta}<ArrowRight size={18} color="currentColor" aria-hidden="true" /></a>}
    </CardShell>
  );
}
