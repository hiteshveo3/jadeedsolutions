/* 03 Start or Grow and 07 How we work (refined 9 Dec 2026). Same approved concepts:
   a staircase from skill to business, fragmented-to-connected systems, and the seven-stage loop.
   All real information is text; the drawings repeat it and are aria-hidden or carry one label. */
import { TrendUp, User } from "@/components/glyphs";
import { ProcessGlyphs, StartGlyphs } from "./glyphs";
import j from "./journey.module.css";

const steps: [keyof typeof StartGlyphs, string][] = [
  ["skill", "Your professional skill"],
  ["foundation", "Business foundation"],
  ["website", "Brand and website"],
  ["customers", "Customer acquisition"],
  ["bookings", "Bookings and operations"],
  ["growth", "Continuous growth"],
];

function Staircase() {
  return (
    <ol className={j.stairs} aria-label="From professional skill to an independent business, in six stages">
      {steps.map(([k, t], i) => (
        <li key={k} style={{ ["--i" as string]: i }} className={i === steps.length - 1 ? j.top : undefined}>
          <span className={j.stepArt}>{StartGlyphs[k]}</span>
          <span className={j.tread} aria-hidden="true" />
          <span className={j.stepLabel}><small>{String(i + 1).padStart(2, "0")}</small>{t}</span>
        </li>
      ))}
    </ol>
  );
}

/* Grow: four loose fragments become one connected system. Concept illustration. */
function Transform() {
  return (
    <div className={j.tf} role="img" aria-label="Illustration. Before: an outdated website, enquiries scattered across chats, manual records in a spreadsheet and separate marketing tools. After: a modern website, quotes and bookings, SEO and social media, and one shared report, connected.">
      <div className={j.before} aria-hidden="true">
        <p className={j.state}><b>Before</b> Fragmented</p>
        <div className={j.frags}>
          <div className={`${j.frag} ${j.oldSite}`}><i /><i /><i /><span>Outdated website</span></div>
          <div className={`${j.frag} ${j.chat}`}><em>How much for Saturday?</em><em>Did you get my message?</em><span>Scattered enquiries</span></div>
          <div className={`${j.frag} ${j.sheet}`}><span className={j.cells}>{Array.from({ length: 12 }, (_, n) => <i key={n} />)}</span><span>Manual records</span></div>
          <div className={`${j.frag} ${j.tools}`}><span className={j.tiles}><i /><i /><i /></span><span>Separate tools</span></div>
        </div>
      </div>
      <span className={j.arrow} aria-hidden="true"><svg width="40" height="16" viewBox="0 0 40 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h34M30 2l6 6-6 6" /></svg></span>
      <div className={j.after} aria-hidden="true">
        <p className={j.state}><b>After</b> Connected</p>
        <div className={j.sys}>
          <div className={`${j.mod} ${j.site}`}><span className={j.siteBar}><i /><i /><i /></span><span className={j.siteHero}><i /><i /><b /></span><span>Modern website</span></div>
          <div className={`${j.mod} ${j.book}`}><span className={j.conf}><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="m3 7.5 2.5 2.5L11 4.5" /></svg>Booking confirmed</span><span>Quotes and bookings</span></div>
          <div className={`${j.mod} ${j.seo}`}><span className={j.posts}><i /><i /><i /></span><span>SEO and social</span></div>
          <div className={`${j.mod} ${j.dash}`}><span className={j.bars}><i style={{ height: "40%" }} /><i style={{ height: "62%" }} /><i style={{ height: "55%" }} /><i style={{ height: "80%" }} /></span><span>Shared report</span></div>
        </div>
      </div>
    </div>
  );
}

export function Paths() {
  return (
    <section id="paths" className={j.section} aria-labelledby="h-paths">
      <div className={j.container}>
        <header className={j.head}>
          <p className={j.kicker}>Two ways in</p>
          <h2 id="h-paths">Starting out, or already running?</h2>
          <p className={j.lead}>Same partnership, two starting points. We accept a small number of partners at a time, so every application is reviewed.</p>
        </header>
        <div className={j.paths}>
          <article id="start" className={j.path} aria-labelledby="p-start">
            <p className={j.for}><User size={18} variant="Linear" color="currentColor" aria-hidden="true" />For skilled professionals</p>
            <h3 id="p-start">Start your business.</h3>
            <p className={j.pLead}>Turn your professional skills into an independent business.</p>
            <div className={j.art}><Staircase /></div>
            <p className={j.pBody}>You own the business and deliver the service. We help build and manage its digital foundation.</p>
            <p className={j.note}>We do not fund equipment or running costs, and we do not promise customers.</p>
            <a href="/apply?from=home&service=partnership&journey=start" rel="noreferrer" className={j.btn}>Apply for a Growth Partnership</a>
          </article>
          <article id="grow" className={j.path} aria-labelledby="p-grow">
            <p className={j.for}><TrendUp size={18} variant="Linear" color="currentColor" aria-hidden="true" />For existing service businesses</p>
            <h3 id="p-grow">Grow your business.</h3>
            <p className={j.pLead}>Connect your marketing, technology and operations into one business growth system.</p>
            <div className={j.art}><Transform /></div>
            <p className={j.pBody}>From independent professionals to established service companies.</p>
            <p className={j.note}>An illustration of a common starting point, not a client result.</p>
            <a href="/apply?from=home&service=partnership&journey=grow" rel="noreferrer" className={j.btn}>Apply for a Growth Partnership</a>
          </article>
        </div>
      </div>
    </section>
  );
}

const stages: [keyof typeof ProcessGlyphs, string, string][] = [
  ["discover", "Discover", "Market, competitors and what customers need."],
  ["build", "Build", "Website, brand and the software you need."],
  ["attract", "Attract", "SEO, content and social media."],
  ["convert", "Convert", "Enquiries, quotes and bookings."],
  ["manage", "Manage", "Workflows and automation."],
  ["measure", "Measure", "Performance, attribution and eligible revenue."],
  ["improve", "Improve", "Testing, fixes and new features."],
];

export function Process() {
  return (
    <section id="how" className={`${j.section} ${j.sage}`} aria-labelledby="h-proc">
      <div className={j.container}>
        <header className={j.head}>
          <p className={j.kicker}>How we work</p>
          <h2 id="h-proc">Launch is the start, not the finish.</h2>
        </header>
        <div className={j.proc}>
          <p className={j.loop}><span>Continuous improvement, with strategic reviews every quarter.</span></p>
          <ol className={j.stages}>
            {stages.map(([k, t, d], i) => (
              <li key={k}>
                <span className={j.rail} aria-hidden="true" />
                <span className={j.node}>{ProcessGlyphs[k]}</span>
                <h3><small>{String(i + 1).padStart(2, "0")}</small>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
          <p className={j.loopEnd}>Then back to Discover. Improvement runs throughout the partnership; the quarterly review is the formal checkpoint.</p>
        </div>
      </div>
    </section>
  );
}
