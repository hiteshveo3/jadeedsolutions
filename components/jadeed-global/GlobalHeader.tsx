"use client";
/* Global header (V3.1 proposal). One component, one nav config (lib/global-nav.ts).
   Sticky, compact, accessible mobile menu. `home` is the homepage path; every homepage
   link, the brand and the CTA are built from it, so they work from any page.
   Icons (8 Dec 2026): search opens the site search (components/search, 19 Dec 2026);
   the profile icon goes to the client portal. Iconsax Linear, per DESIGN-SYSTEM.md. */
import { useRef, type CSSProperties } from "react";
import { Wordmark } from "@/components/Wordmark";
import { Profile, SearchNormal1 } from "@/components/glyphs";
import { openSearch, preloadSearch, SearchPanel } from "@/components/search/SearchPanel";
import { applyCta, mainNav, type NavLink } from "@/lib/global-nav";
import { DesktopNavigation } from "./DesktopNavigation";
import { MobileDock } from "./MobileDock";
import { useBarTone, type BarTone } from "./useBarTone";
import { useQuietBars } from "./useQuietBars";
import s from "./global.module.css";

type Props = { home?: string; links?: NavLink[]; cta?: NavLink; current?: string; startTone?: BarTone };

/* /app redirects to the working client portal sign-in (/app/login), so the icon is kept. */
const PORTAL = { label: "Client login", href: "/app" };

export function GlobalHeader({ home = "/", links, cta, current, startTone }: Props) {
  const bar = useRef<HTMLElement>(null);
  const tone = useBarTone(bar, startTone);
  useQuietBars();
  const nav = links ?? mainNav(home);
  const action = cta ?? applyCta(home);
  return (
    <header ref={bar} className={s.head} data-dark={tone.paint ? "" : undefined} data-clear={tone.clear ? "" : undefined}
      style={tone.paint ? ({ "--bar-bg": tone.paint } as CSSProperties) : undefined}>
      <div className={s.bar} data-bar>
        <a href={home} className={s.brand}>
          <Wordmark size={20} />
        </a>
        <nav aria-label="Main" className={s.nav}>
          <DesktopNavigation items={nav} current={current} />
        </nav>
        <div className={s.tools}>
          <button type="button" className={s.iconBtn} title="Search (Ctrl K)" aria-haspopup="dialog" onClick={() => openSearch()} onPointerEnter={preloadSearch} onFocus={preloadSearch}>
            <SearchNormal1 size={20} variant="Linear" color="currentColor" aria-hidden="true" />
            <span className={s.sr}>Search the site</span>
          </button>
          <a href={PORTAL.href} className={`${s.iconBtn} ${s.iconDesk}`} title={PORTAL.label} aria-label={PORTAL.label}>
            <Profile size={20} variant="Linear" color="currentColor" aria-hidden="true" />
          </a>
        </div>
        <a href={action.href} className={s.cta}>{action.label}</a>
        <a href={action.href} className={s.ctaPhone}>Apply</a>
      </div>

      <MobileDock home={home} items={nav} cta={action} portal={PORTAL} onSearch={() => openSearch()} />
      <SearchPanel />
    </header>
  );
}
