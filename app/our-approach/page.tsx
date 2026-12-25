/* Our Approach (rewritten 22 Dec 2026 around the film itself, on the owner's word). The film is a handover: Jadeed
   set up the Sports Garments store and recorded a guide so its owner can run it from a phone. It is the WooCommerce
   app, not an app we built, and the page says so. The three stages are kept from the earlier version. */
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Element3, Map1, Message, TickCircle } from "iconsax-react";
import { AppWindow, GrowthCheck } from "@/components/jadeed-global/jadeed-icons";
import { siteConfig } from "@/lib/site";
import { RevealRoot } from "./ApproachMotion";
import { GuideFilm } from "./GuideFilm";
import { GuideTranscript } from "./GuideTranscript";
import { Art, type ArtName } from "./StageArt";
import { GUIDE, clock, steps } from "./guide";
import s from "./approach.module.css";

const DISCUSS_HREF = "/apply?service=software&package=app";
const url = `${siteConfig.url}/our-approach`;
const description =
  "We set up your website, store or app, then show you how to run it. Watch the guide we made for Sports Garments, in Urdu with the full words in English.";

export const metadata: Metadata = {
  title: { absolute: "Our Approach: We Build It, Then Show You How to Run It" },
  description,
  alternates: { canonical: url },
};

const ic = { variant: "Linear" as const, color: "currentColor", "aria-hidden": true };

/* Only what the film shows or says. */
const did: { art: ArtName; title: string; text: string }[] = [
  { art: "store", title: "Set up the store", text: "We set up the online store and got it ready to run from the WooCommerce phone app." },
  { art: "guide", title: "Guided the owner", text: "We recorded each step on their own store, spoken in Urdu with English captions." },
  { art: "controls", title: "Showed the daily controls", text: "Checking and creating orders, adding and editing products, and switching on order alerts." },
  { art: "onHand", title: "Stayed on hand", text: "We look after the hosting, make small changes and answer questions. The owner can take over the hosting login." },
];

const stages: { art: ArtName; name: string; guide: string; work: string; get: string }[] = [
  {
    art: "sketch",
    name: "Planning",
    guide: "We walk through a typical job with you and identify where customers or staff get stuck. Together we choose what to tackle first.",
    work: "We map the steps, sketch the screens and set out what the first version will include and cost.",
    get: "Screen sketches and a written price for version one",
  },
  {
    art: "prototype",
    name: "Design and build",
    guide: "You try a clickable prototype with a familiar task. We review what felt awkward and adjust the design with you.",
    work: "We build the screens and the software behind them, connect the agreed tools and test the app on the devices your team uses.",
    get: "A prototype to try, then the app tested on your devices",
  },
  {
    art: "finished",
    name: "Launch and handover",
    guide: "We take your staff through everyday tasks, from finding a customer’s order to correcting a mistake.",
    work: "We prepare the app for launch, set up access for your team and agree how to handle support once the app is in use.",
    get: "Team walkthrough, access set up and an agreed support plan",
  },
];

const related = [
  { href: "/services/app-development", icon: AppWindow, title: "App development", text: "iOS and Android apps for bookings, job updates and repeat business." },
  { href: "/services", icon: Element3, title: "All services", text: "Websites, local SEO, ads and software, alone or as one partnership." },
  { href: "/portfolio", icon: TickCircle, title: "Our work", text: "Case studies, client reviews and the AFS Removals quote system." },
  { href: "/how-it-works", icon: Map1, title: "How the partnership works", text: "Apply, written assessment, agreement, then build and run." },
  { href: "/tools/growth-check", icon: GrowthCheck, title: "Two-minute Growth Check", text: "Answer a few questions and see which service fits first." },
  { href: "/contact", icon: Message, title: "Contact us", text: "Ask a question before you apply. A call is optional." },
];

export default function OurApproachPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${url}#guide`,
    name: GUIDE.title,
    description: GUIDE.about,
    thumbnailUrl: [`${siteConfig.url}${GUIDE.poster}`],
    contentUrl: `${siteConfig.url}${GUIDE.src}`,
    uploadDate: "2026-12-21T09:00:00+05:00",
    duration: "PT2M18S",
    inLanguage: "ur",
    transcript: steps.flatMap((x) => x.said.map(([, line]) => line)).join(" "),
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <RevealRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section aria-labelledby="approach-title">
        <GuideFilm>
          <div className={s.under}><div className={s.slab}><div className={`${s.wrap} ${s.top}`}>
            <div>
              <p className={s.kicker}>Our approach</p>
              <h1 id="approach-title" className={s.title}>
                We set it up. <span className={s.accent}>Then we show you how to run it.</span>
              </h1>
              <p className={s.lead}>
                Sports Garments sells sportswear online. This is the guide we recorded so its owner can run the whole store from a phone.
              </p>
            </div>
            <p className={s.meta}>
              <span>{clock(GUIDE.seconds)} · Spoken in Urdu</span>
              <a href="#english">Read it in English</a>
            </p>
          </div></div></div>
        </GuideFilm>
      </section>

      <section className={`${s.section} ${s.story}`} aria-labelledby="did-title">
        <div className={s.wrap}>
          <div className={s.head} data-rv>
            <h2 id="did-title" className={s.h2}>
              What we did for <span className={s.accent}>Sports Garments</span>
            </h2>
          </div>
          <ol className={s.did}>
            {did.map((x) => (
              <li key={x.title}>
                <div className={s.scenePanel} data-rv="draw"><Art name={x.art} /></div>
                <div className={s.didText}>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </div>
                <span className={s.thread} aria-hidden="true"><svg viewBox="0 0 600 80" preserveAspectRatio="none" fill="none"><path d="M2 0C2 62 598 18 598 80" /></svg></span>
              </li>
            ))}
          </ol>
          <p className={s.small}>WooCommerce is a third-party app made by Automattic, not by Jadeed Solutions. This is one client’s store; what your project includes is written in your own agreement.</p>
        </div>
      </section>

      <section id="english" className={`${s.section} ${s.sage} ${s.words}`} aria-labelledby="english-title">
        <div className={s.wrap}><GuideTranscript /></div>
      </section>

      <section className={`${s.section} ${s.dark}`} aria-labelledby="stages-title">
        <div className={s.wrap}>
          <div className={s.head} data-rv>
            <p className={s.kicker}>Working together</p>
            <h2 id="stages-title" className={s.h2}>
              What to expect <span className={s.accent}>at each stage</span>
            </h2>
            <p className={s.note}>The guide above belongs to the last stage. When we build an app for you, these are the two that come before it.</p>
          </div>
          <ol className={s.stages}>
            {stages.map((stage, i) => (
              <li key={stage.name}>
                <div className={s.art} data-rv="draw"><Art name={stage.art} /></div>
                <h3 className={s.h3}><span>{i + 1}</span>{stage.name}</h3>
                <p>{stage.guide}</p>
                <p>{stage.work}</p>
                <p className={s.get}><TickCircle size={22} {...ic} /><span>{stage.get}</span></p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={s.section} aria-labelledby="asked-title">
        <div className={`${s.wrap} ${s.wordsGrid}`}>
          <h2 id="asked-title" className={s.h2}>About <span className={s.accent}>this store</span></h2>
          <dl className={s.asked}>
            <div>
              <dt>Did Jadeed build the app in the film?</dt>
              <dd>No. It’s the WooCommerce app, made by Automattic. We set up the Sports Garments store and showed the owner how to run it from that app.</dd>
            </div>
            <div>
              <dt>Do you still build WooCommerce stores?</dt>
              <dd>No. As the guide says, we no longer build WordPress or WooCommerce sites, and this store was an exception. See <Link href="/services/web-development">how our websites work</Link> or <Link href="/services/app-development">what we build as apps</Link>.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={`${s.section} ${s.sage}`} aria-labelledby="related-title">
        <div className={`${s.wrap} ${s.relatedLayout}`}>
          <div className={s.head} data-rv>
            <p className={s.kicker}>Keep exploring</p>
            <h2 id="related-title" className={s.h2}>Related <span className={s.accent}>pages</span></h2>
          </div>
          <ul className={s.related}>
            {related.map((r, n) => {
              const Icon = r.icon;
              return (
                <li key={r.href} data-rv style={{ ["--d" as string]: `${(n % 3) * 70}ms` }}>
                  <Link href={r.href} className={`${s.relCard} card-lift`}>
                    <span className={s.iconTile}><Icon size={22} {...ic} /></span>
                    <span className={s.relText}><b>{r.title}</b><span>{r.text}</span></span>
                    <ArrowRight size={20} {...ic} className={s.relArrow} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className={s.closeSec} aria-labelledby="close-title">
        <div className={s.wrap}>
          <div className={s.close} data-rv>
            <div>
              <h2 id="close-title" className={s.h2}>Have an app in mind?</h2>
              <p>Tell us what it should do for your business. There’s no application fee.</p>
            </div>
            <div className={s.closeActions}>
              <Link href={DISCUSS_HREF} className={s.btn}>Discuss your app</Link>
              <Link href="/services/app-development" className={s.btnDark}>App development</Link>
            </div>
          </div>
        </div>
      </section>
    </RevealRoot>
  );
}
