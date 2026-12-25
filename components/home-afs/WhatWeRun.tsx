"use client";
/* Section 2, "What we run" (19 Dec 2026, preview). One deep green chapter, one list, one picture that
   changes with the choice. Headings in Lora (SIL OFL, self-hosted) as a trial; body stays Satoshi.
   Client pictures are real screens; made-up ones carry an "Example" tag. Nothing plays by itself. */
import { ArrowRight, Chart2, Like, Play, TickCircle, type Icon as IconT } from "@/components/glyphs";
import { AppWindow, Robot, SearchGrowth, WebsiteCode } from "@/components/jadeed-global/jadeed-icons";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ic, wrap } from "./ui";
import s from "./whatWeRun.module.css";

const M = "/images/marketing/";
const A = "/case-studies/apps/";
const GSC = "/case-studies/alpha-movers/gsc-3-months-dec-2026.webp";
const week = [
  ["Mon", "bakery-flour-preparation"], ["Tue", "bakery-dough-preparation"], ["Wed", "bakery-mixing-ingredients"], ["Thu", "bakery-cake-decoration"],
  ["Fri", "catering-fresh-salad"], ["Sat", "customer-browsing-cakes"], ["Sun", "food-shop-owner"], ["Video", "bakery-professional"],
];

function Phone({ src, alt }: { src: string; alt: string }) {
  return <div className={s.phone}><img src={src} alt={alt} loading="lazy" decoding="async" /></div>;
}

const items: { title: string; text: string; href: string; link: string; Icon: IconT; bg: string; note: string; example?: boolean; scene: ReactNode }[] = [
  {
    title: "Websites", text: "Custom-built, fast, multilingual, and designed around enquiries and bookings.", href: "/services/web-development", link: "See websites", Icon: WebsiteCode, bg: "#d3dfc3", note: "Just Shine Cleaning, live site, Dec 2026",
    scene: <div className={s.site}><img className={s.desk} src="/case-studies/just-shine/live-desktop-dec-2026.webp" alt="Just Shine Cleaning website on a computer" loading="lazy" /><div className={s.over}><Phone src="/case-studies/just-shine/live-mobile-dec-2026.webp" alt="The same website on a phone" /></div></div>,
  },
  {
    title: "Software and apps", text: "Quote calculators, booking tools and portals for your customers and team.", href: "/services/app-development", link: "See software", Icon: AppWindow, bg: "#a6e22e", note: "Booking app we built for a cleaning company",
    scene: <Phone src={`${A}cleaning-booking-flow-crop.webp`} alt="Choosing cleaners and hours in a booking app" />,
  },
  {
    title: "Continuous SEO", text: "Local, technical and AI-search visibility, built into the site structure.", href: "/services/seo", link: "See SEO", Icon: SearchGrowth, bg: "#e6ecdc", note: "Alpha Movers, Google Search Console, 3 months to Dec 2026",
    scene: <img className={s.shot} src={GSC} alt="Search Console for Alpha Movers: 986 clicks and 215K impressions in 3 months" loading="lazy" />,
  },
  {
    title: "Social media", text: "7 posts and 1 video every week, adapted to the platforms we agree.", href: "/services", link: "See social media", Icon: Like, bg: "#bdec5c", note: "One week for a food shop", example: true,
    scene: (
      <ul className={s.week}>
        {week.map(([d, f]) => (
          <li key={d}><img src={`${M}${f}.webp`} alt="" /><span>{d === "Video" && <Play size={14} {...ic} />}{d}</span></li>
        ))}
      </ul>
    ),
  },
  {
    title: "AI and automation", text: "Enquiries sorted and replies drafted faster, with a person checking what matters.", href: "/services", link: "See automation", Icon: Robot, bg: "#d3dfc3", note: "An enquiry and its drafted reply", example: true,
    scene: (
      <div className={s.chat}>
        <p className={s.in}>Do you fit wardrobes in loft rooms?</p>
        <div className={s.out}><small>Draft reply</small>Yes, we do. Could you send two photos and the ceiling height?</div>
        <p className={s.ok}><TickCircle size={22} {...ic} />Checked by a person, then sent</p>
      </div>
    ),
  },
  {
    title: "Business intelligence", text: "One shared dashboard: enquiries, bookings and revenue by source.", href: "/reporting", link: "See reporting", Icon: Chart2, bg: "#e6ecdc", note: "Bookings screen we built, customer details hidden",
    scene: <Phone src={`${A}cleaning-bookings-admin-crop.webp`} alt="Admin screen listing cleaning bookings" />,
  },
];

function Stage({ i }: { i: number }) {
  const { bg, scene, note, example } = items[i];
  return (
    <figure className={s.stage} style={{ background: bg }}>
      <div key={i} className={s.scene}>{scene}</div>
      <figcaption className={s.note}>{example && <b>Example</b>}{note}</figcaption>
    </figure>
  );
}

export function WhatWeRun() {
  const [on, setOn] = useState(0);
  const root = useRef<HTMLElement>(null);
  /* Fetch the other pictures once the section is near, so a choice never opens on an empty frame. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      for (const src of [`${A}cleaning-booking-flow-crop.webp`, `${A}cleaning-bookings-admin-crop.webp`, GSC, ...week.map(([, f]) => `${M}${f}.webp`)]) new Image().src = src;
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={root} id="services" className={s.chapter} aria-labelledby="h-services">
      <div className={wrap}>
        <h2 id="h-services" className={s.title}>Everything your business needs online, working as one.</h2>
        <div className={s.grid}>
          <ul className={s.list}>
            {items.map(({ title, text, href, link, Icon }, i) => (
              <li key={title} data-on={on === i || undefined}>
                <h3>
                  <button type="button" aria-expanded={on === i} aria-controls={`run-${i}`} onClick={() => setOn(i)}>
                    <Icon size={26} {...ic} />{title}
                  </button>
                </h3>
                <div id={`run-${i}`} hidden={on !== i} className={s.body}>
                  <p>{text}</p>
                  <a href={href}>{link}<ArrowRight size={18} {...ic} /></a>
                  {on === i && <div className={s.inline}><Stage i={i} /></div>}
                </div>
              </li>
            ))}
          </ul>
          <div className={s.side}><Stage i={on} /></div>
        </div>
      </div>
    </section>
  );
}
