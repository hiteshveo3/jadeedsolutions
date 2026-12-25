import { CardSection } from "@/components/cards/CardSection";
/* Homepage sections (V3.1, live on "/" since 9 Dec 2026; the preview route renders the same
   component). Header, <main> and footer come from the page that renders this.
   From the old homepage (owner, 9 Dec 2026): the founder card, the public reviews with their
   platform links, and Alpha Movers' quote. Old pricing (£39, £300, flat 10%) is not carried over.
   Every screenshot appears once on the page. Placeholders name their asset ID from the review
   package (reports/homepage-v3). Copy is proposed, not approved. V2 stays at hero-lab/home. */
import { ExportSquare } from "@/components/glyphs";
import Image from "next/image";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site";
import { ArrowRight, Calendar1 as Calendar, Chart2, Clock, DocumentText, PercentageCircle, ReceiptMinus, ShieldTick, TickCircle } from "@/components/glyphs";
import { NavGlyph } from "@/components/jadeed-global/nav-icons";
import { ApplyForm } from "./ApplyForm";
import { Hero } from "./hero/Hero";
import { Work, type WorkConcept } from "./work/Work";
import { Paths, Process } from "./journey/Journey";
import { Estimator } from "../home-v4/Estimator";
import { ClosingPanel, Guides, PromiseTiles, Strip } from "../home-v4/parts";
import s from "./v3.module.css";

/* ---------- small building blocks ---------- */

function Ph({ id, label, ratio = "16 / 10", note }: { id: string; label: string; ratio?: string; note?: string }) {
  return (
    <div className={s.ph} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      <span className={s.phId}>{id}</span>
      <span className={s.phLabel}>{label}</span>
      {note && <span className={s.phNote}>{note}</span>}
    </div>
  );
}

function Browser({ src, alt, url, w, h }: { src: string; alt: string; url: string; w: number; h: number }) {
  return (
    <figure className={s.browser}>
      <div className={s.chrome} aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" style={{ aspectRatio: `${w} / ${h}` }} />
    </figure>
  );
}

function Phone({ src, alt, h = 1280 }: { src: string; alt: string; h?: number }) {
  return (
    <figure className={s.phone}>
      <img src={src} alt={alt} width={576} height={h} loading="lazy" decoding="async" style={{ aspectRatio: `576 / ${h}` }} />
    </figure>
  );
}

function Note({ children }: { children: string }) {
  return <span className={s.tag}>{children}</span>;
}

function SectionHead({ kicker, title, lead, id }: { kicker: string; title: string; lead?: string; id: string }) {
  return (
    <div className={s.sHead}>
      <p className={s.kicker}>{kicker}</p>
      <h2 id={id}>{title}</h2>
      {lead && <p className={s.lead}>{lead}</p>}
    </div>
  );
}

/* ---------- content ---------- */

const industries = [
  { id: "ind-furniture", icon: "furniture" as const, name: "Furniture and custom joinery", line: "High-value, made-to-order work where a strong portfolio wins the job.", asset: "ASSET-13", feature: true },
  { id: "ind-removals", icon: "removals" as const, name: "Moving and removals", line: "Quotes and bookings that customers can complete online.", asset: "ASSET-14" },
  { id: "ind-cleaning", icon: "cleaning" as const, name: "Cleaning and maintenance", line: "Repeat customers and recurring bookings.", asset: "ASSET-15" },
  { id: "ind-curtains", icon: "curtains" as const, name: "Curtains and blinds", line: "Measured, quoted, fitted: a journey that suits a calculator.", asset: "ASSET-17" },
  { id: "ind-interior", icon: "interior" as const, name: "Interior design and renovation", line: "Projects sold on trust, visuals and a clear process.", asset: "ASSET-16" },
  { id: "ind-beauty", icon: "beauty" as const, name: "Beauty and personal care", line: "Service menus, bookings and returning clients.", asset: "ASSET-19" },
];

const compare = [
  ["Compensation", "An agreed fee per project or per month. The cost is predictable.", "A share of eligible collected revenue. The cost rises and falls with results."],
  ["Scope", "Usually one service, such as a website or SEO, with others bought separately.", "Website, SEO, social media, software and reporting under one agreement."],
  ["Ongoing involvement", "Ends with the project, or continues while the retainer is paid.", "A 12-month partnership with a review every quarter."],
  ["Technology integration", "Depends on the suppliers chosen; tools may not share data.", "Website, quotes, bookings and reporting built to work together."],
  ["Reporting", "Often traffic, rankings and activity.", "Enquiries, bookings and revenue by source, in a shared dashboard."],
  ["Commercial alignment", "You keep all revenue above the fee, whatever it grows to.", "We earn more only when your eligible revenue grows."],
];

const faqs: [string, string][] = [
  ["What is a Growth Partnership?", "We build and manage the agreed digital systems for your business: website, SEO, social media, software and reporting. You deliver the service to your customers. Our compensation is a share of the eligible revenue that our work helps bring in."],
  ["Can I apply before my business exists?", "Yes. If you have real professional skills and the commitment to deliver the service, you can apply to start a business with us. You do not need a website, customers or staff yet."],
  ["What percentage do you take?", "Up to 10% of eligible collected revenue for small and new businesses, and 5% for larger, established businesses. The exact rate is agreed per business, in writing, before we start."],
  ["What counts as eligible revenue?", "Payments actually received from customers who came through the channels we run, including their repeat bookings. VAT, refunds and cancelled jobs are excluded. Your existing customers and work you win independently are not included."],
  ["Is the rest of the revenue profit?", "No. The share is taken from collected revenue, before your own costs. Materials, wages, travel and your other expenses come out of the remaining amount."],
  ["Is there a setup fee or a monthly fee?", "No. Selected partners pay no setup fee and no monthly retainer. Our only compensation is the agreed share of eligible revenue."],
  ["How do you know which customers came through you?", "Every enquiry is logged with its source in a shared dashboard that we both see. Before we start, we agree in writing which customers you already have, so they are never counted. Each month we send a statement of the paid jobs we plan to invoice, and you have 7 days to correct any line. When invoices go out is agreed for each business."],
  ["What costs do I cover?", "Your domain is registered in your name and paid by you. Other third-party costs, such as hosting or advertising budgets, are agreed with you in writing before they are incurred."],
  ["Do you work with existing websites?", "Our normal model is to build your website from the ground up, so design, speed, SEO and tracking work together. We review existing sites case by case."],
  ["How long does a partnership last?", "The initial term is 12 months, with a detailed review every three months. After that it continues month to month, and either side can end it with 30 days' written notice."],
  ["What happens if the partnership ends?", "Your business keeps the assets in its own name, such as your domain, Google Business Profile, email and ad accounts. Customers who first contacted you through our channels before the end date still count if their job is completed and paid within 90 days of that first contact. Repeat bookings from customers we brought in count for 6 months after the end date, unless your agreement says otherwise. If you leave early, any cost recovery is the amount agreed in writing before work starts, nothing more."],
  ["Do you guarantee rankings or revenue?", "No. Nobody can honestly guarantee rankings, bookings or revenue. We commit to the agreed work, transparent reporting and regular reviews."],
];

/* Public reviews and platforms, as shown on the old homepage (each links to its source). */
const reviewPlatforms = [
  { name: "Trustpilot", detail: "3 reviews", href: siteConfig.trustpilotUrl },
  { name: "Clutch", detail: "1 review", href: siteConfig.clutchUrl },
  { name: "Facebook", detail: "Recommendations", href: siteConfig.facebookReviewsUrl },
] as const;

const reviews = [
  { quote: "Their SEO work is excellent and helped bring my business to the first page despite strong competition in Abu Dhabi.", author: "Just Shine Cleaning Services", source: "Trustpilot", initials: "JS" },
  { quote: "They developed my website exactly how I wanted. Their technical skills are strong, and the way they handle UI/UX is outstanding.", author: "Ather Javed", source: "Trustpilot", initials: "AJ" },
  { quote: "The team managed the project professionally and efficiently. Their technical expertise, creativity and responsiveness stood out.", author: "CEO, Kamboh Tech Solutions", source: "Clutch", initials: "KT" },
] as const;

export { faqs as homeFaqs };

/* Sample dashboard figures (invented, labelled on the page). Bookings and revenue add up:
   6+3+2+3 = 14 bookings; £8,100+£3,900+£2,300+£4,100 = £18,400; weekly bars sum to 14. */
const boardKpis: [string, string][] = [["Enquiries", "48"], ["Quotes sent", "31"], ["Bookings", "14"], ["Revenue collected", "£18,400"]];
const boardWeeks = [1, 1, 2, 1, 2, 2, 3, 2];
const boardSources: [string, number, string][] = [["Google search", 6, "£8,100"], ["ChatGPT and AI", 3, "£3,900"], ["Social media", 2, "£2,300"], ["Direct and referral", 3, "£4,100"]];

/* ---------- page ---------- */

/* showAssets: the preview routes show the asset placeholders (ASSET-xx boxes) so the owner can
   see where photos and the video go. "/" never shows them (audit, 9 Dec 2026): unfinished
   boxes are left out until the real asset exists. */
export function HomeSections({ concept = "a", showAssets = false, layout = "v3" }: { concept?: WorkConcept; showAssets?: boolean; layout?: "v3" | "v4" }) {
  const v4 = layout === "v4";
  const founder = getAuthor();
  const firstName = founder.name.split(" ")[0];
  return (
    <>
      {/* 01 HERO: hero/Hero.tsx (refined 8 Dec 2026; visual A, partnership model, shared 1240px container). */}
      <Hero />
      {v4 && <Strip />}

      {/* 02 SELECTED WORK: work/Work.tsx (9 Dec 2026). Three compositions for review: ?work=a|b|c */}
      <Work concept={concept} />
      {v4 && <Estimator />}

      {/* 03 START OR GROW: journey/Journey.tsx (refined 9 Dec 2026) */}
      <Paths />

      {/* Editorial capability visual: the calm, laptop-first working moment supports the system story. */}
      {!v4 && <section className={s.section} aria-labelledby="h-working-system">
        <div className={s.wrap}>
          <div className={s.workingVisual}>
            <div>
              <p className={s.kicker}>Made for the work behind the work</p>
              <h2 id="h-working-system">A clearer digital system for the way owners actually work.</h2>
              <p className={s.lead}>Your website, enquiries, bookings and reporting should feel connected — so the next useful action is always easy to see.</p>
              <p className={s.meta}>Websites · enquiries · bookings · reporting</p>
            </div>
            <div className={s.workingPhoto}>
              <Image src="/people/interior.png" alt="Business owner working on a laptop in a calm contemporary workspace" width={1536} height={1024} loading="lazy" />
            </div>
          </div>
        </div>
      </section>}

      {/* 04 GROWTH PARTNERSHIP */}
      <section id="partnership" className={s.section} aria-labelledby="h-partner">
        <div className={s.wrap}>
          <SectionHead id="h-partner" kicker="Growth Partnership" title="We build and run the systems. You deliver the service. We share in what it earns." />

          <div className={s.model} role="img" aria-label="Diagram: Jadeed builds and runs the digital systems, which bring customers. You deliver the work and the customer pays. An agreed share of that eligible payment goes to Jadeed.">
            <div className={s.lane}>
              <p className={s.laneName}>Jadeed Solutions</p>
              <div className={s.node}>Builds the website, software and dashboard</div>
              <div className={s.node}>Runs SEO, social media and agreed channels</div>
            </div>
            <div className={s.meet}>
              <div className={s.nodeKey}>New customers</div>
              <div className={s.nodeKey}>Completed and paid work</div>
              <div className={`${s.nodeKey} ${s.nodeShare}`}>Agreed share of eligible revenue</div>
            </div>
            <div className={s.lane}>
              <p className={s.laneName}>You, the business</p>
              <div className={s.node}>Deliver the service to a high standard</div>
              <div className={s.node}>Record bookings and payments openly</div>
            </div>
          </div>

          <div className={s.rates}>
            <div className={s.rate}>
              <p className={s.rateFor}>Small and new businesses</p>
              <p className={s.rateNum}>Up to 10%</p>
              <p className={s.rateOf}>of eligible collected revenue</p>
            </div>
            <div className={s.rate}>
              <p className={s.rateFor}>Larger, established businesses</p>
              <p className={s.rateNum}>5%</p>
              <p className={s.rateOf}>of eligible collected revenue</p>
            </div>
            <figure className={s.example}>
              <figcaption className={s.rateFor}>Example: £1,000 of eligible revenue collected</figcaption>
              <div className={s.split}>
                <p><span>At 10%</span><b>£100 to Jadeed · £900 to your business</b></p>
                <div className={s.bar} aria-hidden="true"><i style={{ width: "10%" }} /></div>
                <p><span>At 5%</span><b>£50 to Jadeed · £950 to your business</b></p>
                <div className={s.bar} aria-hidden="true"><i style={{ width: "5%" }} /></div>
              </div>
              <p className={s.small}>The amount left is revenue, not profit: your materials, wages and other costs come out of it. Example only.</p>
            </figure>
          </div>
          <ul className={s.terms}>
            <li><Clock size={20} variant="Linear" color="currentColor" aria-hidden="true" /><b>12 months</b> initial partnership</li>
            <li><Calendar size={20} variant="Linear" color="currentColor" aria-hidden="true" /><b>Every quarter</b> a detailed review</li>
            <li><Chart2 size={20} variant="Linear" color="currentColor" aria-hidden="true" /><b>Shared dashboard</b> for open reporting</li>
            <li><DocumentText size={20} variant="Linear" color="currentColor" aria-hidden="true" /><b>By application</b> and agreed scope</li>
          </ul>
          <p className={s.small}>Rates and terms are agreed per business in a written agreement. VAT, refunds and cancelled jobs are not counted. No rankings, bookings or revenue are guaranteed.</p>
        </div>
      </section>

      {/* 05 STORY AND VIDEO: preview only until the founder video exists (ASSET-09/10). */}
      {showAssets && <section className={`${s.section} ${s.dark}`} aria-labelledby="h-video">
        <div className={s.wrap}>
          <div className={s.videoGrid}>
            <div>
              <p className={s.kicker}>Founder video</p>
              <h2 id="h-video">Why separate services are not enough.</h2>
              <p className={s.lead}>A short video, 60 to 90 seconds, on the problems service businesses face, how we connect website, marketing and software, and who should apply.</p>
              <details className={s.outline}>
                <summary>Read what the video covers</summary>
                <ol><li>The problem: busy owners, scattered tools</li><li>Why one service alone rarely fixes it</li><li>Our connected system, with real screens</li><li>How the partnership works</li><li>Who should apply</li></ol>
              </details>
            </div>
            <div className={s.poster}>
              <Ph id="ASSET-09 / ASSET-10" label="Founder video, 60 to 90 seconds" ratio="16 / 9" note="Poster 1920 × 1080, captions, plays on click" />
              <button type="button" className={s.play} disabled aria-label="Play video"><span aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </section>}

      {/* 06 COMPLETE DIGITAL MANAGEMENT */}
      <section id="capabilities" className={s.section} aria-labelledby="h-cap">
        <div className={s.wrap}>
          <SectionHead id="h-cap" kicker="Complete digital management" title="Everything we run, working as one." lead="Each part feeds the next, and all of it reports into one place." />
          <div className={s.cap}>
            <div id="cap-website" className={`${s.mod} ${s.modWide}`}>
              <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="website" size={22} /></span>Websites</h3>
              <p>Custom-built, fast, in the languages your customers speak, and designed around enquiries and bookings.</p>
              <div className={s.multi}>
                <Browser src="/case-studies/just-shine/live-desktop-dec-2026.webp" alt="Just Shine Cleaning website in English, desktop" url="justshinecleaningservices.com" w={1440} h={900} />
                <Browser src="/case-studies/just-shine/homepage-arabic-oct-2026.webp" alt="Just Shine Cleaning website in Arabic, desktop" url="justshinecleaningservices.com/ar" w={1899} h={879} />
                <div className={s.multiPhone}><Phone src="/case-studies/just-shine/live-mobile-dec-2026.webp" alt="Just Shine Cleaning website on mobile" h={1246} /></div>
              </div>
              <p className={s.meta}>Just Shine Cleaning, Abu Dhabi: English and Arabic, with prices shown up front.</p>
            </div>

            <div id="cap-software" className={s.mod}>
              <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="software" size={22} /></span>Software and apps</h3>
              <p>Tools for your customers and your team, within an agreed scope.</p>
              <ul className={s.slots}>
                <li><b>Instant quote calculator</b><span className={s.built}>Built</span></li>
                <li><b>Online booking and admin app</b><span className={s.built}>Built</span></li>
                <li><b>Customer portal</b><span className={s.proposed}>Planned</span></li>
                <li><b>Job and staff scheduling</b><span className={s.proposed}>Planned</span></li>
              </ul>
              {showAssets && <Ph id="ASSET-22" label="Quote calculator, screen recording" ratio="16 / 10" />}
            </div>

            <div id="cap-seo" className={s.mod}>
              <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="seo" size={22} /></span>Continuous SEO</h3>
              <p>Local, technical and AI-search visibility, built into the site structure.</p>
              <ol className={s.seo} aria-label="How SEO turns searches into enquiries">
                <li><b>Search intent</b><small>“curtains fitted in Sharjah”</small></li>
                <li><b>Matching pages</b><small>Service, area and guide pages</small></li>
                <li><b>Links and mentions</b><small>Directories, partners, AI answers</small></li>
                <li><b>Enquiries</b><small>Tracked to the page and source</small></li>
              </ol>
            </div>

            <div id="cap-social" className={s.mod}>
              <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="creative" size={22} /></span>Social media</h3>
              <p>7 posts and 1 video every week, adapted to the agreed platforms.</p>
              <div className={s.week7} role="img" aria-label="Weekly plan: seven square posts and one vertical video">
                <div className={s.posts}>{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <span key={d}><small>{d}</small></span>)}</div>
                <span className={s.reel}><small>Video</small></span>
              </div>
            </div>

            <div id="cap-ai" className={s.mod}>
              <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="ai" size={22} /></span>AI and automation</h3>
              <p>Routine work handled faster, with a person checking what matters.</p>
              <ol className={s.flow}>
                <li>Customer enquiry arrives</li>
                <li>Details sorted and checked</li>
                <li>Reply or quote drafted</li>
                <li className={s.human}>A person reviews and sends</li>
                <li>Saved to records</li>
              </ol>
            </div>

            <div id="cap-bi" className={`${s.mod} ${s.modFull}`}>
              <div>
                <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name="bi" size={22} /></span>Business intelligence</h3>
                <p>One shared view of where customers come from and what they are worth.</p>
                <Note>Sample figures, not a client result</Note>
              </div>
              <div className={s.board} aria-label="Sample dashboard with invented figures, not a client result">
                <div className={s.boardKpis}>
                  {boardKpis.map(([k, v]) => <div key={k}><small>{k}</small><b>{v}</b></div>)}
                </div>
                <div className={s.boardBody}>
                  <div className={s.boardChart}>
                    <small>Bookings by week, last 8 weeks</small>
                    <div className={s.boardBars} role="img" aria-label={`Bookings per week: ${boardWeeks.join(", ")}`}>
                      {boardWeeks.map((n, i) => <i key={i} style={{ height: `${(n / 3) * 100}%` }} />)}
                    </div>
                  </div>
                  <table className={s.boardTable}>
                    <caption className={s.sr}>Bookings and revenue by source (sample)</caption>
                    <thead><tr><th scope="col">Source</th><th scope="col">Bookings</th><th scope="col">Revenue</th></tr></thead>
                    <tbody>{boardSources.map(([r, b, v]) => <tr key={r}><th scope="row">{r}</th><td>{b}</td><td>{v}</td></tr>)}</tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07 HOW WE WORK: journey/Journey.tsx (refined 9 Dec 2026) */}
      {!v4 && <Process />}

      {/* 08 INDUSTRIES */}
      <section id="industries" className={s.section} aria-labelledby="h-ind">
        <div className={s.wrap}>
          <SectionHead id="h-ind" kicker="Industries" title="Built for real-world service businesses." lead="We work where skill, trust and good systems decide who gets the job." />
          <div className={s.ind}>
            {industries.map((x) => (
              <article key={x.name} id={x.id} className={`${s.indItem} ${x.feature ? s.indFeature : ""}`}>
                {showAssets && <Ph id={x.asset} label={`Photo: ${x.name.toLowerCase()}`} ratio={x.feature ? "4 / 3" : "16 / 10"} />}
                <h3 className={s.capH}><span className={s.hIcon}><NavGlyph name={x.icon} size={20} /></span>{x.name}</h3>
                <p>{x.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {v4 && <Process />}
      {v4 && <PromiseTiles />}

      {/* 09 WHY */}
      <section className={`${s.section} ${s.sage}`} aria-labelledby="h-why">
        <div className={s.wrap}>
          <SectionHead id="h-why" kicker="Why Jadeed Solutions" title="Two ways to work with a digital partner." lead="Both have their place. This is how they compare." />
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead><tr><th scope="col"><span className={s.sr}>Aspect</span></th><th scope="col">Fixed-fee agency or freelancer</th><th scope="col">Jadeed Growth Partnership</th></tr></thead>
              <tbody>{compare.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 10 PEOPLE AND TRUST: founder card and public reviews carried over from the old homepage. */}
      <section id="people" className={s.section} aria-labelledby="h-people">
        <div className={s.wrap}>
          <div className={s.founderCard}>
            <img src={founder.avatar} alt={`${founder.name}, founder of Jadeed Solutions`} width={1024} height={1024} loading="lazy" decoding="async" />
            <div>
              <p className={s.kicker}>Who you work with</p>
              <h2 id="h-people">A founder who measures success in booked jobs.</h2>
              <p className={s.founderName}>{founder.name} <span>· Founder and CEO, Narowal</span></p>
              <p className={s.founderBio}>{firstName} started Jadeed Solutions in {siteConfig.founded} so that a service business could have one team for its website, search, software and reporting, paid from results rather than by the month.</p>
              <p className={s.founderBio}>He sets the strategy and technical direction for each partnership and takes part in its quarterly reviews. Day-to-day design, development, SEO and content are handled by the team.</p>
              <a href="https://pk.linkedin.com/in/sameer-ahmad-basra" target="_blank" rel="noreferrer" className={s.noteLink}>Connect on LinkedIn<ExportSquare size={16} variant="Linear" color="currentColor" aria-hidden="true" /></a>
            </div>
          </div>
          <div className={s.team}>
            <div>{showAssets ? <Ph id="ASSET-08a" label="Portrait: Asad Ali" ratio="1 / 1" /> : <span className={s.initials} aria-hidden="true">AA</span>}<b>Asad Ali</b><small>Website development and SEO</small></div>
            <div>{showAssets ? <Ph id="ASSET-08b" label="Portrait: Aqeel" ratio="1 / 1" /> : <span className={s.initials} aria-hidden="true">AQ</span>}<b>Aqeel</b><small>Creative and video production</small></div>
          </div>

          <figure className={s.testimonial}>
            <span className={s.quoteMark} aria-hidden="true">“</span>
            <blockquote className={s.quoteText}>Monthly SEO fees were hard for us. Paying 10% after bookings was the model that made sense — and Jadeed delivered the full stack: website, app, SEO and ads.</blockquote>
            <figcaption className={s.quoteBy}><b>Abdullah Bin Mustafa</b><span>Alpha Movers, London</span></figcaption>
            <p className={s.small}>Alpha Movers joined on our earlier terms (10% of each paid invoice). Current terms are set out in the Growth Partnership section and the FAQ.</p>
          </figure>

          <div className={s.proofHead}>
            <h3 className={s.capH}>Independent reviews</h3>
            <div className={s.platforms}>
              {reviewPlatforms.map((p) => (
                <a key={p.name} href={p.href} target="_blank" rel="noreferrer" className={s.platform}><b>{p.name}</b><span>{p.detail}</span><ExportSquare size={14} variant="Linear" color="currentColor" aria-hidden="true" /></a>
              ))}
            </div>
          </div>
          <div className={s.reviews}>
            {reviews.map((r) => (
              <figure key={r.author} className={s.review}>
                <blockquote>{r.quote}</blockquote>
                <figcaption><span className={s.initials} aria-hidden="true">{r.initials}</span><span><b>{r.author}</b><small>Public review on {r.source}</small></span></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {v4 && <Guides />}

      {/* 11 FAQ: questions on one side, the key terms pinned beside them */}
      {!v4 && <CardSection kicker="At a glance" title="The partnership, in three pictures." cards={[14, 13, 34]} />}
      <section id="faq" className={`${s.section} ${s.sage}`} aria-labelledby="h-faq">
        <div className={s.wrap}>
          <div className={s.faqGrid}>
            <aside className={s.notes} aria-label="Key terms at a glance">
              <p className={s.kicker}>FAQ</p>
              <h2 id="h-faq">Questions owners ask first.</h2>
              <ul className={s.noteList}>
                <li><span className={s.noteIcon}><PercentageCircle size={20} variant="Linear" color="currentColor" aria-hidden="true" /></span><p><b>Up to 10% or 5%</b> of eligible collected revenue, agreed in writing. No setup or monthly fee.</p></li>
                <li><span className={s.noteIcon}><Calendar size={20} variant="Linear" color="currentColor" aria-hidden="true" /></span><p><b>12 months</b> initial term, reviewed every quarter.</p></li>
                <li><span className={s.noteIcon}><ReceiptMinus size={20} variant="Linear" color="currentColor" aria-hidden="true" /></span><p><b>Not counted:</b> VAT, refunds, cancelled jobs and your existing customers.</p></li>
                <li><span className={s.noteIcon}><ShieldTick size={20} variant="Linear" color="currentColor" aria-hidden="true" /></span><p><b>No guarantees</b> on rankings or revenue; open reporting instead.</p></li>
              </ul>
              <a href="#apply" className={s.noteLink}>Apply for Partnership<ArrowRight size={16} variant="Linear" color="currentColor" aria-hidden="true" /></a>
            </aside>
            <div className={s.faq}>
              {(v4 ? faqs.slice(0, 6) : faqs).map(([q, a]) => (
                <details key={q} data-faq>
                  <summary><span>{q}</span><i aria-hidden="true" /></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {v4 && <ClosingPanel />}
      {/* 12 APPLY */}
      <section id="apply" className={s.section} aria-labelledby="h-apply">
        <div className={s.wrap}>
          <div className={s.apply}>
            <div>
              <p className={s.kicker}>Apply</p>
              <h2 id="h-apply">Tell us about your business.</h2>
              <p className={s.lead}>We read every application and reply if there is a fit for a partnership.</p>
              <ul className={s.applyList}>
                <li><TickCircle size={20} variant="Linear" color="currentColor" aria-hidden="true" />No call to book, no obligation</li>
                <li><TickCircle size={20} variant="Linear" color="currentColor" aria-hidden="true" />Starting out or established, both welcome</li>
                <li><TickCircle size={20} variant="Linear" color="currentColor" aria-hidden="true" />Terms agreed in writing before any work</li>
                <li><TickCircle size={20} variant="Linear" color="currentColor" aria-hidden="true" />We start no more than two new partnerships at a time</li>
              </ul>
            </div>
            <ApplyForm />
          </div>
        </div>
      </section>
    </>
  );
}
