"use client";
/* The inside of one mega menu (22 Dec 2026), laid out like the AFS Removals menu at the owner's request:
   an overview, three columns of plain names under a small heading and a hairline, and the assistant's card.
   Icons: Iconsax Linear and our own set in the same lines. Colours come from the header (--bar-*), so it is dark over a dark section. */
import {
  ArrowRight, Award, Book1, Chart, Chart2, DocumentText, DocumentText1, Element3, Like, MessageQuestion, PercentageCircle,
  ReceiptMinus, SearchStatus, Send2, Shop, Signpost, TickCircle, TrendUp, Truck, Verify, VideoPlay, Warning2, type Icon,
} from "@/components/glyphs";
import {
  AppWindow, Compass, Curtains, Dining, GrowthCheck, HomeCleaning, Lounge, Megaphone, Plumbing, Robot, Rocket, SearchGrowth, Sofa, Spa, WebsiteCode,
} from "./jadeed-icons";
import { openChat } from "@/components/chat/ChatWidget";
import type { Menu, NavIcon } from "@/lib/global-nav";
import s from "./mega.module.css";

/* Iconsax Linear where it has the right object; the rest are ours in the same lines (jadeed-icons.tsx).
   On 22 Dec 2026 the owner went through every row: he approved grow, check, why, report, price, terms, question,
   bi, work, removals, cleaning, furniture, curtains, beauty and the Insights rows, so leave those as they are. */
const ICON: Record<NavIcon, Icon> = {
  start: Rocket, grow: TrendUp, check: Send2, approach: Compass, why: ReceiptMinus, report: Chart2, price: PercentageCircle, terms: DocumentText, question: MessageQuestion,
  seo: SearchGrowth, ads: Megaphone, creative: Like, website: WebsiteCode, software: AppWindow, ai: Robot, bi: Chart, growth: GrowthCheck, work: Award,
  removals: Truck, cleaning: HomeCleaning, plumbing: Plumbing, local: Shop, city: Lounge, interior: Dining, furniture: Sofa, curtains: Curtains, beauty: Spa,
  article: DocumentText1, guide: Book1, video: VideoPlay, checklist: TickCircle, mistakes: Warning2, customers: Verify, compare: Element3, tools: SearchStatus, route: Signpost,
};

export function MegaPanel({ menu, label, path }: { menu: Menu; label: string; path: string }) {
  return (
    <div className={s.inner}>
      <div className={s.over}>
        <p className={s.small}>Overview</p>
        <p className={s.overTitle}>{label}</p>
        <p className={s.lead}>{menu.lead}</p>
        <a className={s.more} href={menu.more.href}>{menu.more.label}<ArrowRight size={18} aria-hidden="true" /></a>
      </div>
      <div className={s.cols}>
        {menu.groups.map((g) => (
          <div key={g.title}>
            <p className={s.small} id={`mega-${menu.id}-${g.title.replace(/\W+/g, "-").toLowerCase()}`}>{g.title}</p>
            <ul className={s.rows} aria-labelledby={`mega-${menu.id}-${g.title.replace(/\W+/g, "-").toLowerCase()}`}>
              {g.links.map((l) => {
                const I = ICON[l.icon];
                return <li key={l.label}><a className={s.row} href={l.href} aria-current={l.href === path ? "page" : undefined}><I size={22} aria-hidden="true" /><span>{l.label}</span></a></li>;
              })}
            </ul>
          </div>
        ))}
      </div>
      <div className={s.ask}>
        <p className={s.small}>Jadeed AI</p>
        <p className={s.askTitle}>{menu.ask.title}</p>
        <p className={s.askText}>{menu.ask.text}</p>
        <button type="button" className={s.askBtn} data-close="" onClick={() => openChat(menu.ask.question)}>Ask Jadeed AI<ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  );
}
