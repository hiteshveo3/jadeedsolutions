"use client";
/* Phones and tablets (under 1180px): a fixed bottom tab bar, laid out like the AFS Removals one
   (five tabs, Iconsax Linear 24px over a 14px label, active tab in brand green), and the menu as a
   bottom sheet. Owner, 19 Dec 2026: "afs removals jesa bnao bottom nav exact"; hover rows are
   full-width with square edges. Rendered into <body>, so the sticky header cannot trap them. */
import { Wordmark } from "@/components/Wordmark";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import {
  ArrowDown2,
  ArrowRight,
  ArrowRight2,
  Award,
  Book1,
  Buildings,
  Category,
  CloseCircle,
  DocumentText,
  Shop,
  Home2,
  InfoCircle,
  Layer,
  PercentageCircle,
  Profile,
  Profile2User,
  SearchNormal1,
  Whatsapp,
  type Icon,
} from "@/components/glyphs";
import type { NavItem, NavLink } from "@/lib/global-nav";
import { siteConfig } from "@/lib/site";
import s from "./dock.module.css";

type Props = { home: string; items: NavItem[]; cta: NavLink; portal: NavLink; onSearch: () => void };

const ROW_ICON: Record<string, Icon> = {
  Partnership: Profile2User,
  Capabilities: Layer,
  Industries: Buildings,
  "Our Work": Award,
  About: InfoCircle,
  Insights: Book1,
};

export function MobileDock({ home, items, cta, portal, onSearch }: Props) {
  const path = usePathname() ?? "/";
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setReady(true), []);
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    if (!open) return;
    /* The sheet turns visible on its first animation frame, and a hidden element cannot take focus:
       try again until the Close button has it. */
    let tries = 0, frame = 0;
    const focusClose = () => {
      closeBtn.current?.focus();
      if (document.activeElement !== closeBtn.current && tries++ < 12) frame = requestAnimationFrame(focusClose);
    };
    focusClose();
    /* Escape closes. Tab and Shift+Tab wrap inside the open sheet, so focus never reaches the page behind it. */
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(); return; }
      if (e.key !== "Tab") return;
      const sheet = document.getElementById("dock-menu");
      if (!sheet) return;
      const stops = [...sheet.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.getClientRects().length);
      if (!stops.length) return;
      const first = stops[0], last = stops[stops.length - 1], now = document.activeElement as HTMLElement | null;
      const inside = !!now && sheet.contains(now);
      if (e.shiftKey && (!inside || now === first)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (!inside || now === last)) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { cancelAnimationFrame(frame); document.removeEventListener("keydown", onKey); html.style.overflow = prev; };
  }, [open]);

  /* Focus goes back to the Menu button only after the dock is interactive again (see the effect below). */
  const restore = useRef(false);
  function close() { restore.current = true; setOpen(false); }
  useEffect(() => {
    if (!open && restore.current) { restore.current = false; menuBtn.current?.focus(); }
  }, [open]);

  if (!ready) return null;

  const tabs: { label: string; href: string; icon: Icon; on: boolean }[] = [
    { label: "Home", href: home, icon: Home2, on: path === home },
    { label: "Services", href: "/services", icon: Shop, on: path.startsWith("/services") },
    { label: "Pricing", href: "/pricing", icon: PercentageCircle, on: path.startsWith("/pricing") },
    { label: "Apply", href: cta.href, icon: DocumentText, on: false },
  ];

  return createPortal(
    <>
      <nav aria-label="Quick links" className={s.dock} data-dock data-mobile-bar>
        {tabs.map(({ label, href, icon: I, on }) => (
          <a key={label} href={href} className={s.tab} aria-current={on ? "page" : undefined}>
            <I size={24} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
        <button ref={menuBtn} type="button" className={s.tab} aria-expanded={open} aria-controls="dock-menu" aria-current={open ? "true" : undefined} onClick={() => setOpen(!open)}>
          <Category size={24} aria-hidden="true" />
          <span>Menu</span>
        </button>
      </nav>

      <div className={s.layer} data-open={open || undefined} aria-hidden={!open} inert={!open || undefined}>
        <div className={s.scrim} onClick={close} />
        <div id="dock-menu" role="dialog" aria-modal="true" aria-label="Menu" className={s.sheet}>
          <div className={s.sheetHead}>
            <a href={home} className={s.brand} onClick={() => setOpen(false)}>
              <Wordmark size={20} />
            </a>
            <button ref={closeBtn} type="button" className={s.close} aria-label="Close menu" onClick={close}>
              <CloseCircle size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Main, mobile" className={s.body}>
            <div className={s.top}>
              <button type="button" className={s.find} onClick={() => { setOpen(false); onSearch(); }}>
                <SearchNormal1 size={18} aria-hidden="true" />
                <span>Search services, industries or guides</span>
              </button>
              <a href={portal.href} className={s.portal} onClick={() => setOpen(false)}>
                <span className={s.portalTile}><Profile size={20} aria-hidden="true" /></span>
                <span className={s.portalText}>
                  <b>{portal.label}</b>
                  <small>See your results, work and invoices</small>
                </span>
                <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>

            <ul className={s.list}>
              {items.map((item) => {
                const I = ROW_ICON[item.label] ?? Category;
                if (!item.menu) {
                  return (
                    <li key={item.label}>
                      <a href={item.href} className={s.row} onClick={() => setOpen(false)}>
                        <span className={s.tile}><I size={20} aria-hidden="true" /></span>
                        <span className={s.label}>{item.label}</span>
                        <ArrowRight2 size={18} aria-hidden="true" />
                      </a>
                    </li>
                  );
                }
                const id = item.menu.id;
                const isOpen = section === id;
                const links = [...item.menu.groups.flatMap((g) => g.links), item.menu.more].filter((l, i, all) => all.findIndex((x) => x.href === l.href) === i);
                return (
                  <li key={item.label}>
                    <button type="button" className={s.row} aria-expanded={isOpen} aria-controls={`dock-${id}`} onClick={() => setSection(isOpen ? null : id)}>
                      <span className={s.tile}><I size={20} aria-hidden="true" /></span>
                      <span className={s.label}>{item.label}</span>
                      <ArrowDown2 size={18} aria-hidden="true" />
                    </button>
                    <ul id={`dock-${id}`} className={s.sub} hidden={!isOpen}>
                      {links.map((l) => (
                        <li key={l.href + l.label}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>

            <div className={s.foot}>
              <a href={cta.href} className={s.cta} onClick={() => setOpen(false)}>{cta.label}<ArrowRight size={18} aria-hidden="true" /></a>
              <a href={siteConfig.whatsappHref} className={s.wa} rel="noopener noreferrer" target="_blank"><Whatsapp size={20} aria-hidden="true" />WhatsApp us</a>
            </div>
          </nav>
        </div>
      </div>
    </>,
    document.body,
  );
}
