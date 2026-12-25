"use client";
/* Homepage top, SaaS direction (19 Dec 2026, preview). One-column hero, then one deep green chapter
   of product cards that each play a short story. One message for every service business: no list of
   trades or cities on the page (those describe our audience, they are not copy).
   Homepage image rule: no photos and no real website screenshots, only interface drawn in code.
   Invented names, prices and jobs carry an "Example" tag. */
import { fits, lineAt } from "@/components/film/captions";
import { Sign } from "@/components/film/signs";
import { ArrowRight, Shop, Calendar1, DocumentText, Facebook, Google, Instagram, Location, Map1, Message, MessageText1, Monitor, Star1, TickCircle, Wallet2, VolumeHigh, VolumeSlash, Whatsapp, Youtube, type Icon } from "@/components/glyphs";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { trustpilotAggregate } from "@/lib/reviews";
import { ABU_DHABI, LONDON, MAP_DOTS, MAP_H, MAP_W } from "./mapDots";
import { MotionRoot, PauseButton, SceneButton, useMotion, useScene } from "./motion";
import { HeroLedger } from "./HeroLedger";
import s from "./saas.module.css";

const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };
const Example = () => <span className={s.example}>Example</span>;

/* ---------- Hero ----------
   One promise, then the product itself: enquiries arrive from each channel and fill the week. */
const enquiries: { who: string; from: string; Icon: Icon; day: number; slot: number; time: string }[] = [
  { who: "Maya", from: "Google", Icon: Google, day: 3, slot: 0, time: "9:00" },
  { who: "Omar", from: "WhatsApp", Icon: Whatsapp, day: 0, slot: 1, time: "11:30" },
  { who: "Grace", from: "Maps", Icon: Map1, day: 4, slot: 1, time: "12:00" },
  { who: "Daniel", from: "Website", Icon: Monitor, day: 1, slot: 2, time: "15:00" },
  { who: "Sara", from: "Instagram", Icon: Instagram, day: 2, slot: 0, time: "8:30" },
  { who: "Tom", from: "AI chat", Icon: Message, day: 3, slot: 2, time: "16:00" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const BUSY = ["0-0", "1-1", "2-2", "4-0"];
const T_WEEK = [1300, 1500, 1500, 1500, 1500, 1500, 3400];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function WeekApp() {
  const { ref, step } = useScene(T_WEEK, 6);
  return (
    <div ref={ref} className={s.app}>
      <div className={s.appIn} role="img" aria-label="Example: enquiries from Google, WhatsApp, Maps, the website, Instagram and AI chat become bookings in one week's diary.">
        <div className={s.inbox} data-all={step === enquiries.length || undefined}>
          <p className={s.appHead}>Enquiries</p>
          {enquiries.map(({ who, from, Icon: Ico }, i) => (
            <div key={who} className={s.enq} data-state={i < step ? "done" : i === step ? "now" : undefined}>
              <i><Ico size={22} {...ic} /></i><b>{who}</b><small>{from}</small><em><TickCircle size={22} {...ic} /></em>
            </div>
          ))}
        </div>
        <div className={s.week}>
          <p className={s.appHead}>This week<span>{BUSY.length + step} booked</span></p>
          <div className={s.days}>
            {DAYS.map((d, x) => (
              <div key={d}>
                <small>{d}</small>
                {[0, 1, 2].map((y) => {
                  const k = enquiries.findIndex((e) => e.day === x && e.slot === y);
                  const e = enquiries[k];
                  return (
                    <div key={y} className={s.slot} data-busy={BUSY.includes(`${x}-${y}`) || undefined}>
                      {e && <span data-on={k < step || undefined}><e.Icon size={20} {...ic} /><b>{e.time}</b><small>{e.who}</small></span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <Example />
      <PauseButton className={s.heroPause} />
    </div>
  );
}

/* Hero film (20 Dec 2026, owner's request): the 52-second Jadeed Solutions explainer v2, 16:9, from
   Video Toolkit/jadeed-explainer-v2 (new editorial photos and the 400-icon library only). The video file
   has no burned-in captions: captions come from a WebVTT track and are drawn here, so they stay readable
   on phones. Starts muted with a sound button; plays only on screen, follows the page pause button, and
   shows a still for reduced motion. Earlier films (job-film*, explainer.mp4) and WeekApp are kept, unused. */
function HeroFilm() {
  const { paused } = useMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [seen, setSeen] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [cue, setCue] = useState("");
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: [0, 0.2] });
    io.observe(v);
    // Fallback: an observer can miss the first callback while the page settles, so measure once too.
    const check = () => { const r = v.getBoundingClientRect(); if (r.height && r.bottom > 0 && r.top < window.innerHeight) setSeen(true); };
    const raf = requestAnimationFrame(check);
    const late = window.setTimeout(check, 800);
    const tr = v.textTracks[0];
    const onCue = () => { const c = tr?.activeCues?.[0] as VTTCue | undefined; setCue(c ? c.text : ""); };
    if (tr) { tr.mode = "hidden"; tr.addEventListener("cuechange", onCue); }
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.clearTimeout(late); tr?.removeEventListener("cuechange", onCue); };
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const want = seen && !paused;
    // A first play() can be cut short while the source or caption track is still loading,
    // so try again once the video can play.
    const go = () => { if (want && v.paused) v.play().then(() => setStarted(true)).catch(() => {}); };
    if (want) go(); else v.pause();
    v.addEventListener("canplay", go);
    v.addEventListener("loadeddata", go);
    return () => { v.removeEventListener("canplay", go); v.removeEventListener("loadeddata", go); };
  }, [seen, paused]);
  const sound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !muted;
    setMuted(!muted);
  };
  const Vol = muted ? VolumeSlash : VolumeHigh;
  return (
    <figure className={s.film}>
      <div className={s.filmIn}>
        <video ref={ref} width={1920} height={1080} poster="/hero/explainer-v2-start.webp" muted loop playsInline preload="metadata" aria-label="Jadeed Solutions explainer, 52 seconds">
          <source src="/hero/explainer-v2-mobile.mp4" type="video/mp4" media="(max-width: 700px)" />
          <source src="/hero/explainer-v2.mp4" type="video/mp4" />
          <track kind="captions" srcLang="en" label="English" src="/hero/explainer-v2.en.vtt" default />
        </video>
        {paused && !started && <img src="/hero/explainer-v2-still.webp" alt="" />}
        {cue && <p className={s.filmCap} aria-hidden="true"><span>{cue}</span></p>}
      </div>
      <div className={s.filmBtns}>
        <button type="button" onClick={sound} className={s.pause} aria-label={muted ? "Turn sound on" : "Turn sound off"} aria-pressed={!muted}><Vol size={18} {...ic} /></button>
        <PauseButton />
      </div>
    </figure>
  );
}

/* Hero (owner, 20 and 22 Dec 2026): the hero is the film and nothing else. It fills the first screen, and
   the next section slides up over it. The film is the full "How a partnership works", so it explains
   everything. Two cuts (Video Toolkit/jadeed-films-10/01-how-it-works/make-wide.js): landscape 3:1 and
   upright 13:16. In both, every word sits in the middle and the background runs on to the edges, so the
   film is always whole and never leaves a gap. It plays muted; "Play with sound" starts from the first
   line. The controls have their own strip under the film, so they never cover a word or a caption:
   play, a timeline cut into named chapters, the time, sound and full screen. The heading is for search
   engines and screen readers only. */
/* The film's own chapters (Video Toolkit/jadeed-films-10/01-how-it-works/out/v2/chapters.txt). */
const CHAPTERS: [number, string][] = [[0, "The question"], [30, "Applying"], [67, "The agreement"], [84, "Building"], [100, "An enquiry arrives"], [119, "What counts"], [154, "You confirm"], [179, "The share"], [205, "The statement"], [216, "Looking back"]];
const FILM_LENGTH = 245;
const chapterAt = (t: number) => CHAPTERS.reduce((n, [at], i) => (t >= at ? i : n), 0);
const clock = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
/* The timeline: one piece per chapter. Point at it to read the chapter and time, press or drag to go there. */
function Timeline({ time, length, seek }: { time: number; length: number; seek: (to: number) => void }) {
  const [at, setAt] = useState<number | null>(null); // where the pointer is, in seconds
  const show = at ?? time;
  const read = (e: PointerEvent<HTMLInputElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    setAt(Math.max(0, Math.min(length, ((e.clientX - b.left) / b.width) * length)));
  };
  return (
    <div className={s.line} data-on={at !== null || undefined}>
      <div className={s.lineBits} aria-hidden="true">
        {CHAPTERS.map(([from, name], i) => {
          const to = CHAPTERS[i + 1]?.[0] ?? length;
          const part = (t: number) => `${Math.max(0, Math.min(1, (t - from) / (to - from))) * 100}%`;
          return <i key={name} data-at={(at !== null && chapterAt(at) === i) || undefined} style={{ left: `${(from / length) * 100}%`, width: `${((to - from) / length) * 100}%` }}><b><em style={{ width: part(time) }} /></b></i>;
        })}
      </div>
      <span className={s.lineKnob} style={{ left: `${(time / length) * 100}%` }} aria-hidden="true" />
      <input type="range" min={0} max={length} step={0.1} value={time} aria-label="Film position" aria-valuetext={`${clock(time)} of ${clock(length)}, ${CHAPTERS[chapterAt(time)][1]}`}
        onChange={(e) => seek(Number(e.target.value))} onPointerMove={read} onPointerDown={read} onPointerLeave={() => setAt(null)} onPointerUp={(e) => { if (e.pointerType !== "mouse") setAt(null); }} onPointerCancel={() => setAt(null)}
        onKeyDown={(e) => { const by = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key]; if (by) { e.preventDefault(); seek(Math.max(0, Math.min(length, time + by))); } }} />
      <span className={s.lineTip} style={{ left: `clamp(72px, ${(show / length) * 100}%, 100% - 72px)` }} aria-hidden="true"><b>{CHAPTERS[chapterAt(show)][1]}</b> {clock(show)}</span>
    </div>
  );
}
const HERO_CUT = { wide: "/films/1-wide", tall: "/films/1-tall" };
function HeroOnlyFilm() {
  const { paused } = useMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const box = useRef<HTMLElement>(null);
  const [cut, setCut] = useState<keyof typeof HERO_CUT | null>(null);
  const [muted, setMuted] = useState(true);
  const [cue, setCue] = useState<VTTCue>(); // upright: the caption on screen (landscape has them in the picture)
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const seen = useRef(false);
  const sought = useRef(false); // the visitor moved along the timeline
  const held = useRef(false); // the visitor paused it: do not start it again
  const ours = useRef(false); // the pause event that follows is our own
  const [whole, setWhole] = useState(false); // full screen: the browser's own controls take over
  useEffect(() => {
    const f = () => setWhole(document.fullscreenElement === ref.current);
    document.addEventListener("fullscreenchange", f);
    return () => document.removeEventListener("fullscreenchange", f);
  }, []);
  useEffect(() => {
    const set = () => { if (!document.fullscreenElement) setCut(window.innerWidth >= window.innerHeight ? "wide" : "tall"); };
    set();
    window.addEventListener("resize", set);
    return () => window.removeEventListener("resize", set);
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !cut) return;
    const go = () => {
      if (seen.current && !held.current && !(paused && v.muted)) v.play().catch(() => {});
      else if (!seen.current && !v.paused) { ours.current = true; v.pause(); }
    };
    // The hero stays pinned while the next section covers it, so "on screen" is read from that section's edge.
    const look = () => {
      const next = box.current?.nextElementSibling?.getBoundingClientRect().top ?? 0;
      const now = next > window.innerHeight * 0.25;
      if (now !== seen.current) { seen.current = now; go(); }
    };
    seen.current = false;
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    v.addEventListener("canplay", go);
    return () => { window.removeEventListener("scroll", look); window.removeEventListener("resize", look); v.removeEventListener("canplay", go); };
  }, [paused, cut]);
  useEffect(() => {
    const track = ref.current?.textTracks[0];
    if (cut !== "tall" || !track) return;
    const show = () => setCue(track.activeCues?.[0] as VTTCue | undefined);
    track.mode = "hidden";
    track.addEventListener("cuechange", show);
    return () => { track.removeEventListener("cuechange", show); setCue(undefined); };
  }, [cut]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { held.current = false; v.play().catch(() => {}); } else v.pause();
  };
  const sound = () => {
    const v = ref.current;
    if (!v) return;
    held.current = false;
    v.muted = false;
    if (!sought.current) v.currentTime = 0; // someone who chose a place stays there
    v.play().catch(() => {});
  };
  const mute = () => { if (ref.current) ref.current.muted = true; };
  // always one line: a long cue is shown in two short parts (type size as in .heroCaption)
  const wide = cue ? window.innerWidth : 0;
  const line = lineAt(cue, time, fits(wide - 32 - 28, Math.min(24, Math.max(16, wide * 0.026))));
  const seek = (to: number) => { const v = ref.current; if (!v) return; sought.current = true; v.currentTime = Math.max(0, Math.min((v.duration || FILM_LENGTH) - 0.1, to)); setTime(v.currentTime); };
  const skip = (by: number) => { if (ref.current) seek(ref.current.currentTime + by); };
  const full = () => {
    const v = ref.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen().catch(() => {}); else v.webkitEnterFullscreen?.();
  };
  return (
    <section ref={box} className={s.heroOnly} aria-labelledby="h-hero">
      <h1 id="h-hero" className={s.srOnly}>Marketing for local service businesses: get found, get booked, get paid. We build and run your website, local search and social media, and take an agreed share only from paid jobs. Terms apply and may change.</h1>
      <div className={s.heroFilm}>
        {cut && (
          <video key={cut} ref={ref} src={`${HERO_CUT[cut]}.mp4`} poster={`${HERO_CUT[cut]}.jpg`}
            muted={muted} loop={muted} playsInline controls={whole} tabIndex={0} preload="metadata" aria-label="How a Jadeed Solutions partnership works, a 4 minute film with captions. Press to pause or play; left and right arrows skip five seconds."
            onClick={() => { if (!whole) toggle(); }}
            onKeyDown={(e) => { if (!whole && (e.key === " " || e.key === "Enter")) { e.preventDefault(); toggle(); } if (!whole && (e.key === "ArrowRight" || e.key === "ArrowLeft")) { e.preventDefault(); skip(e.key === "ArrowRight" ? 5 : -5); } }}
            onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            onPlay={() => { held.current = false; setPlaying(true); }}
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
            onPause={(e) => { setPlaying(false); if (!ours.current && !e.currentTarget.ended) held.current = true; ours.current = false; }}>
            {cut === "tall" && <track kind="captions" src="/films/1.en.vtt" srcLang="en" label="English" default />}
          </video>
        )}
        {line && <p className={s.heroCaption} aria-hidden="true"><span>{line}</span></p>}
      </div>
      <div className={s.heroCtl}>
        <button type="button" onClick={toggle} className={s.heroPlay} aria-label={playing ? "Pause the film" : "Play the film"}><Sign n={playing ? "pause" : "play"} /></button>
        <p className={s.heroNow}><b>{CHAPTERS[chapterAt(time)][1]}</b><span>{clock(time)} / {clock(length || FILM_LENGTH)}</span></p>
        <Timeline time={time} length={length || FILM_LENGTH} seek={seek} />
        <button type="button" onClick={muted ? sound : mute} className={s.heroSound} data-off={muted || undefined} aria-label={muted ? "Play with sound" : "Turn sound off"}>
          <Sign n={muted ? "off" : "on"} />
          {muted && <span aria-hidden="true">Play with sound</span>}
        </button>
        <button type="button" onClick={full} className={s.heroFull} aria-label="Full screen"><Sign n="full" /></button>
      </div>
    </section>
  );
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Hero() {
  return (
    <section className={s.hero} aria-labelledby="h-hero">
      <svg className={s.paint} viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className={s.b1} fill="#1b4d28" d="M-100 980C160 700 420 760 660 560S1000 120 1560-40v1100H-100Z" />
        <path className={s.b2} fill="#2e7d3c" d="M420 1000c140-210 330-230 500-400S1180 220 1560 130v930H420Z" />
        <path className={s.b3} fill="#a6e22e" d="M860 1010c110-150 250-170 370-310s170-260 330-320v640H860Z" />
        <path className={s.b4} fill="#143c1f" d="M1120 1010c60-90 150-110 230-200s120-170 210-210v420Z" />
      </svg>
      <div className={s.heroIn}>
        <div className={s.heroText}>
        <h1 id="h-hero" className={s.h1}>Get found. Get booked. Get paid.</h1>
        <p className={s.sub}>We build and run your website, SEO, social media and AI replies as one system, so more people who need your service end up booking you. No setup fee. No monthly fee.</p>
        <div className={s.ctas}>
          <a href="/apply?from=home&service=partnership" rel="noreferrer" className={s.primary}>Apply for a Growth Partnership</a>
          <a href="#estimator" className={s.ghost}>Work out your numbers</a>
        </div>
        <p className={s.terms}>We earn a share of the revenue we help bring in, agreed in writing before we start. <a href={trustpilotAggregate.url} target="_blank" rel="noopener">{trustpilotAggregate.score} from {trustpilotAggregate.count} Trustpilot reviews</a></p>
        </div>
        <HeroFilm />
      </div>
    </section>
  );
}

/* ---------- 1. Someone asks ---------- */
const asks = [
  { ask: "Who is good and close to me?", when: "Thursday, 9:00" },
  { ask: "Can someone come this week?", when: "Friday, 10:30" },
  { ask: "I need a price today. Who can help?", when: "Today, 15:30" },
];
/* brief M03: question → result → booked in about 4 seconds, once, then it holds on the booking */
const T_ASK = [1700, 1000, 1300];

function Ask() {
  const scene = useScene(T_ASK, 2);
  const { ref, step, round, n } = scene;
  const a = asks[round % asks.length];
  const typed = useTyped(a.ask, step === 0 && n > 0);
  return (
    <section className={s.ask} aria-labelledby="h-ask">
      <div className={s.askText}>
        <div className={s.marks} aria-hidden="true"><span><Google size={24} {...ic} /></span><span><Message size={24} {...ic} /></span><span><Map1 size={24} {...ic} /></span></div>
        <h2 id="h-ask" className={s.h2}>Someone asks.<br />Be easy to find.</h2>
        <p>People ask Google, Maps and AI assistants who to call. We set up your pages so your business is clear, local and easy to book. <a href="/services/seo">How our SEO works</a></p>
        <ul className={s.askList}>
          {([["What you do", "Every service, in plain words", Shop], ["Where you work", "A page for each area you cover", Location], ["How to book", "One clear button, on every page", Calendar1]] as [string, string, Icon][]).map(([b, t, Ico]) => (
            <li key={b}><span><Ico size={24} {...ic} /></span><b>{b}</b><small>{t}</small></li>
          ))}
        </ul>
      </div>
      <div ref={ref} className={s.askStage} data-step={step} role="img" aria-label="Example: a customer asks for a job, your business is suggested, and the visit is booked.">
        <p className={s.bubble}>{typed}</p>
        <div className={s.answer} key={round}>
          <svg className={s.mini} viewBox="0 0 276 200" aria-hidden="true">
            <rect width="276" height="200" fill="#dfe8d0" />
            <path d="M-10 150C60 130 90 178 150 150S240 90 290 104V210H-10Z" fill="#c3d8a6" />
            <path d="M-10 62 290 22M52-10 92 210M196-10 176 210M-10 122 290 82" fill="none" stroke="#fff" strokeWidth="9" />
            <circle cx="138" cy="92" r="52" fill="#a6e22e" opacity=".35" />
            <path d="M138 122s-27-21-27-41a27 27 0 0 1 54 0c0 20-27 41-27 41Z" fill="#143c1f" /><circle cx="138" cy="81" r="10" fill="#a6e22e" />
          </svg>
          <div className={s.ansRow}><strong>Your business</strong><span>Near you</span></div>
          <div className={s.ansBook}><span>Book a visit</span><span><TickCircle size={20} {...ic} />{a.when}</span></div>
        </div>
        <Example />
        <SceneButton scene={scene} className={s.worldPause} />
      </div>
    </section>
  );
}

/* Types the request once; pausing (or reduced motion) shows the whole line at once (brief M04/M06). */
function useTyped(text: string, run: boolean) {
  const { paused } = useMotion();
  const [c, setC] = useState(text.length);
  useEffect(() => {
    if (!run || paused) { setC(text.length); return; }
    setC(1);
    const t = window.setInterval(() => setC((v) => { if (v >= text.length) window.clearInterval(t); return Math.min(v + 1, text.length); }), 38);
    return () => window.clearInterval(t);
  }, [text, run, paused]);
  return <>{text.slice(0, c)}<span className={s.rest}>{text.slice(c)}</span></>;
}

/* ---------- 2. The system, gathered in one place (19 Dec: these were scattered round the map card) ---------- */
const parts: [string, string, Icon][] = [
  ["Enquiries", "From every channel", MessageText1],
  ["Bookings", "Straight into your diary", Calendar1],
  ["Payments", "Invoices and deposits", Wallet2],
  ["Reviews", "Asked for after each job", Star1],
  ["Maps", "Your profile kept fresh", Map1],
  ["Reports", "Where each job came from", TickCircle],
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function SystemStrip() {
  return (
    <ul className={s.parts}>
      {parts.map(([name, line, Ico]) => (
        <li key={name}><span><Ico size={34} {...ic} /></span><b>{name}</b><small>{line}</small></li>
      ))}
    </ul>
  );
}

/* ---------- 2. Product stories: one per row, picture and words side by side, sides alternate ---------- */
const stages: { tab: string; Icon: Icon; head: string; a: string; b: string }[] = [
  { tab: "Enquiry", Icon: MessageText1, head: "New enquiry", a: "Maya, for this week", b: "Came from Google" },
  { tab: "Quote", Icon: DocumentText, head: "Quote sent", a: "One visit, about 3 hours", b: "£180" },
  { tab: "Booking", Icon: Calendar1, head: "Visit booked", a: "Thursday, 9:00", b: "2 people" },
  { tab: "Payment", Icon: Wallet2, head: "Paid", a: "Invoice 0142", b: "£180" },
  { tab: "Review", Icon: Star1, head: "New review", a: "“On time and careful.”", b: "5 out of 5" },
];
const T_JOB = [1900, 1900, 1900, 1900, 2400];

function JobCard() {
  const scene = useScene(T_JOB, 4);
  const { ref, step, pick } = scene;
  return (
    <article className={s.card}>
      <div ref={ref} className={`${s.stage} ${s.jobStage}`}>
        <div className={s.deck}>
          {stages.map(({ Icon: Ico, head, a, b }, i) => (
            <div key={head} className={s.ticket} data-pos={i < step ? "gone" : Math.min(i - step, 3)} aria-hidden={i !== step}>
              <span className={s.tile}><Ico size={28} {...ic} /></span>
              <strong>{head}</strong><span>{a}</span><em>{b}</em>
            </div>
          ))}
        </div>
        <SceneButton scene={scene} className={s.sceneBtn} />
        <div className={s.track}>{stages.map(({ tab }, i) => <button type="button" key={tab} data-on={i === step || undefined} aria-pressed={i === step} aria-label={`${tab}: ${stages[i].head}`} onClick={() => pick(i)} onFocus={() => { if (!scene.done) pick(step); }}>{tab}</button>)}</div>
        <Example />
      </div>
      <div className={s.cardText}>
        <h3>Every job in one place</h3>
        <p>Enquiry, quote, booking, payment and review sit in one record, so your whole team can see where each job stands.</p>
        <a href="/services/app-development">Software and apps <ArrowRight size={18} {...ic} /></a>
      </div>
    </article>
  );
}

const sites = [
  { h: "See your price in a minute.", bg: "#e6ecdc", ink: "#0b1f10", btn: "#a6e22e", bt: "#0b1f10", box: "#fff" },
  { h: "Pick a day. We will be there.", bg: "#0b1f10", ink: "#f4f7ee", btn: "#f4f7ee", bt: "#0b1f10", box: "#1d3a24" },
  { h: "Good work, booked online.", bg: "#f6efe2", ink: "#3a2a17", btn: "#3a2a17", bt: "#fff", box: "#fff" },
];
const T_SITE = [3200, 3200, 3200];
const siteNames = ["Light", "Dark", "Warm"];

function SiteCard() {
  const scene = useScene(T_SITE, 0);
  const { ref, pick } = scene;
  const on = scene.step;
  return (
    <article className={s.card}>
      <div ref={ref} className={`${s.stage} ${s.siteStage}`} role="img" aria-label="Example: one booking website in three different styles.">
        {sites.map((x, i) => (
          <div key={x.h} className={s.site} data-on={i === on || undefined} style={{ background: x.bg, color: x.ink }}>
            <div className={s.siteBar}><i /><span /><span /><span /></div>
            <strong>{x.h}</strong>
            <span className={s.siteBtn} style={{ background: x.btn, color: x.bt }}>Get a price</span>
            <div className={s.book} style={{ background: x.box }}>
              <p>Choose a day</p>
              <div>{[12, 13, 14, 15, 16].map((d, k) => <span key={d} style={k === (i + 1) ? { background: x.btn, color: x.bt } : undefined}><small>{DAYS[k]}</small>{d}</span>)}</div>
              <p>Your price<b>£180</b></p>
            </div>
          </div>
        ))}
        <Example />
        {/* brief M05: the visitor can choose a style; choosing one stops the automatic change */}
        <div className={s.styleTabs} role="group" aria-label="Choose a website style">
          {siteNames.map((x, i) => <button type="button" key={x} aria-pressed={i === on} onClick={() => pick(i)}>{x}</button>)}
        </div>
        <SceneButton scene={scene} className={s.sceneBtn} />
      </div>
      <div className={s.cardText}>
        <h3>A website that takes bookings</h3>
        <p>Clear prices, the areas you cover and a booking button on every page. Designed for your business, not copied from a template.</p>
        <a href="/services/web-development">Websites <ArrowRight size={18} {...ic} /></a>
      </div>
    </article>
  );
}

const channels: [string, Icon][] = [["Google", Google], ["Maps", Map1], ["Instagram", Instagram], ["AI chat", Message], ["Facebook", Facebook], ["WhatsApp", Whatsapp], ["YouTube", Youtube]];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function ChannelCard() {
  const rows = [channels, [...channels.slice(3), ...channels.slice(0, 3)], [...channels.slice(5), ...channels.slice(0, 5)], [...channels.slice(2), ...channels.slice(0, 2)]];
  return (
    <article className={s.card}>
      <div className={`${s.stage} ${s.chanStage}`} role="img" aria-label="Google, Maps, Instagram, AI chat, Facebook, WhatsApp and YouTube">
        {rows.map((r, k) => <div key={k} className={s.chanCol}>{[...r, ...r].map(([name, Ico], i) => <span key={i}><Ico size={30} {...ic} />{name}</span>)}</div>)}
      </div>
      <div className={s.cardText}>
        <h3>Seen wherever people look</h3>
        <p>Your Google profile, Maps listing, social pages and website, kept up to date every week, so the same business shows up wherever someone searches.</p>
        <a href="/services">What we run <ArrowRight size={18} {...ic} /></a>
      </div>
    </article>
  );
}

const T_AI = [2600, 2600, 2600];
function ReplyCard() {
  const scene = useScene(T_AI, 2);
  const { ref, step, n } = scene;
  const typed = useTyped("Reply to Maya and offer her Thursday morning", step === 0 && n > 0);
  return (
    <article id="cap-ai" className={s.card}>
      <div ref={ref} className={`${s.stage} ${s.aiStage}`} data-step={step} role="img" aria-label="Example: you ask for a reply, AI drafts it, you approve it and it is sent.">
        <div className={s.draft}><small>Draft</small>Hi Maya, we can be with you on Thursday at 9:00. Two people, about three hours, £180. Shall I book it?</div>
        <div className={s.prompt}><p>{typed}</p><span className={s.send}><ArrowRight size={22} {...ic} /></span></div>
        <div className={s.sent}><TickCircle size={22} {...ic} />Approved by you and sent</div>
        <Example />
        <SceneButton scene={scene} className={s.sceneBtn} />
      </div>
      <div className={s.cardText}>
        <h3>Every enquiry answered fast</h3>
        <p>AI reads each message and writes a reply for you. You check it, change anything you like and press send. Nothing goes out without you.</p>
        <a href="/services">AI and automation <ArrowRight size={18} {...ic} /></a>
      </div>
    </article>
  );
}

/* ---------- 3. Places ---------- */
const places = [
  { id: "London", pill: ["English", "Prices in £"], h: "Book a visit in London", rows: [["One hour", "£45"], ["Half day", "£160"], ["Full day", "£290"]], btn: "Choose a time", at: LONDON },
  { id: "Abu Dhabi", pill: ["English", "Prices in AED"], h: "Book a visit in Abu Dhabi", rows: [["One hour", "AED 90"], ["Half day", "AED 320"], ["Full day", "AED 590"]], btn: "Choose a time", at: ABU_DHABI },
  { id: "العربية", ar: true, pill: ["Arabic", "Right to left"], h: "احجز زيارة في أبوظبي", rows: [["ساعة واحدة", "90 درهم"], ["نصف يوم", "320 درهم"], ["يوم كامل", "590 درهم"]], btn: "اختر الموعد", at: ABU_DHABI },
];
const T_PLACE = [4200, 4200, 4200];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function Places() {
  const { ref, step: on, setN } = useScene(T_PLACE, 0);
  const p = places[on];
  return (
    <section className={s.places} aria-labelledby="h-places">
      <h2 id="h-places" className={s.h2}>Local, wherever you work</h2>
      <div ref={ref} className={s.world}>
        <svg className={s.map} viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
          <path d={MAP_DOTS} stroke="#3f7a4c" strokeWidth="4.6" strokeLinecap="round" fill="none" />
          <path d={`M${LONDON[0]} ${LONDON[1]}Q${(LONDON[0] + ABU_DHABI[0]) / 2 + 40} ${LONDON[1] - 60} ${ABU_DHABI[0]} ${ABU_DHABI[1]}`} className={s.arc} pathLength={1} />
          <g key={on} transform={`translate(${p.at[0]} ${p.at[1]})`}><circle className={s.ping} r="9" /><circle r="8" fill="#a6e22e" /></g>
        </svg>
        <div className={s.placeTabs} role="group" aria-label="Choose a place">
          {places.map((x, i) => <button type="button" key={x.id} lang={i === 2 ? "ar" : undefined} aria-pressed={i === on} onClick={() => setN(i)}>{x.id}</button>)}
        </div>
        <div className={s.frames}>
          {places.map((x, i) => (
            <figure key={x.id} data-pos={(i - on + places.length) % places.length} aria-hidden={i !== on}>
              <div className={s.page} dir={x.ar ? "rtl" : undefined} lang={x.ar ? "ar" : undefined}>
                <div className={s.siteBar}><i /><span /><span /><span /></div>
                <strong>{x.h}</strong>
                <ul>{x.rows.map(([a, b]) => <li key={a}>{a}<b>{b}</b></li>)}</ul>
                <span className={s.pageBtn}>{x.btn}</span>
              </div>
            </figure>
          ))}
          <p className={s.placePill} key={on}><b>{p.pill[0]}</b>{p.pill[1]}</p>
        </div>
        <div className={s.placeText}>
          <h3>Their language, their prices, their area</h3>
          <p>Every area you cover gets its own page, written and priced for the people who live there. We have built sites for companies in London and Abu Dhabi. <a href="/portfolio">See our work</a></p>
        </div>
        <Example />
        <PauseButton className={s.worldPause} />
      </div>
    </section>
  );
}

/* hero: "week" = the enquiries-to-diary scene (on "/" now); "ledger" = one job from search to paid (20 Dec proposal). */
/* children = the section that slides over the film. "/" passes the calculator: the two service sections under the
   film were taken off it (owner, 22 Dec 2026), as the film and the pages behind the menu already say it.
   Without children the animated chapter shows, kept for reuse at /course-practice/hero-lab/home-saas. */
export function SaasTop({ light = false, hero = "week", children }: { light?: boolean; hero?: "week" | "ledger"; children?: ReactNode }) {
  return (
    <MotionRoot light={light}>
      {hero === "ledger" ? <HeroLedger /> : <HeroOnlyFilm />}
      {children ? <div className={s.nextSheet}>{children}</div> : <div id="deep" data-light={light || undefined} className={s.deep}>
        <div className={s.wrap}>
          {/* brief F18: no unsourced timing claim and no booking promise */}
          <p className={s.state}>People look, compare and decide who to call. <span>We help local customers find your business, compare your work and request a booking.</span></p>
          <Ask />
          <section id="services" aria-labelledby="h-cards">
            <h2 id="h-cards" className={s.h2}>You do the work.<br />The system does the rest.</h2>
            <p className={s.lede}>We build and run the parts that bring work in and keep it organised, so you can stay on the job.</p>
            <div className={s.rows}><SiteCard /><ReplyCard /><JobCard /></div>
          </section>
        </div>
      </div>}
    </MotionRoot>
  );
}
