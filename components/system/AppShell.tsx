"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Wordmark } from "@/components/Wordmark";
import { Icon } from "@/components/system/Icon";
import { Sheet } from "@/components/system/Sheet";
import { AlertsPanel, AskPanel, SearchBox, useAlerts, type Answer } from "@/components/system/TopBar";
import { siteConfig } from "@/lib/site";
import { grouped, navFor, type NavItem } from "@/lib/system/nav";
import { ROLE_LABEL, type Role } from "@/lib/system/types";
import { cn, initials } from "@/lib/utils";

/* The frame around every signed-in screen (owner, 22 Dec 2026: IHR Dream's app layout).
   - Phones: a slim top line (name, Jadeed AI, alerts) and four tabs plus More, which slides up.
   - Computers: a white sidebar with the daily places first, small named groups after them, and
     the account at the foot. */

export type ShellUser = { name: string; email: string; role: Role; picture?: string };
type Panel = "" | "more" | "alerts" | "ask";

const website = siteConfig.url.includes("localhost") ? "/" : siteConfig.url;

export function AppShell({ user, base, children }: { user: ShellUser; base: string; children: ReactNode }) {
  const pathname = usePathname() ?? "/";
  const [panel, setPanel] = useState<Panel>("");
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [signOutError, setSignOutError] = useState(false);
  const staff = user.role === "admin" || user.role === "team";
  const portal = user.role === "client" || user.role === "client_staff";
  const alerts = useAlerts(staff || portal);
  const items = navFor(user.role);
  const tabs = items.filter((item) => item.bar);
  const hasMenu = items.length > 1;

  useEffect(() => setPanel(""), [pathname]);

  /* Paths arrive with the /app prefix on localhost and without it on the app host. */
  const current = pathname.replace(/^\/app(?=\/|$)/, "");
  const under = (path: string) => current === path || current.startsWith(`${path}/`);
  const isActive = (item: NavItem) => (item.href === "" ? current === "" || current === "/" : under(item.href) || Boolean(item.also && under(item.also)));
  const hrefFor = (item: NavItem) => `${base}${item.href}` || "/";
  const inMore = !tabs.some(isActive);

  const signOut = async () => {
    const done = await fetch("/api/auth/session", { method: "DELETE" }).then((r) => r.ok).catch(() => false);
    // A full load, so nothing from this account stays in the browser's memory.
    if (done) window.location.assign(`${base}/login`);
    else setSignOutError(true);
  };

  const bell = (
    <button type="button" className="jd-sq" aria-label={alerts.unread ? `Alerts, ${alerts.unread} new` : "Alerts"} aria-haspopup="dialog" onClick={() => { setPanel("alerts"); alerts.seen(); }}>
      <Icon name="bell" size={21} />
      {alerts.unread ? <em aria-hidden="true">{alerts.unread > 9 ? "9+" : alerts.unread}</em> : null}
    </button>
  );
  const home = (
    <Link href={base || "/"} className="inline-flex min-h-11 items-center" aria-label="Jadeed Solutions, home">
      <Wordmark size={18} />
    </Link>
  );

  return (
    <div className={cn("jd-app", !hasMenu && "single")}>
      <a href="#jd-content" className="sr-only focus:not-sr-only">Skip to content</a>
      {hasMenu ? (
        <aside className="jd-side">
          <div className="jd-side-top">{home}{bell}</div>
          {staff ? <SearchBox base={base} id="side-search" /> : null}
          <nav aria-label="Main">
            {grouped(items).map((group) => (
              <div key={group.name} className="jd-group">
                {group.name ? <small>{group.name}</small> : null}
                {group.items.map((item) => (
                  <Link key={item.label} href={hrefFor(item)} className="jd-nav" aria-current={isActive(item) ? "page" : undefined}>
                    <Icon name={item.icon} size={20} />
                    <span className="truncate">{item.label}</span>
                  </Link>
                ))}
              </div>
            ))}
          </nav>
          <div className="jd-foot">
            <button type="button" className="jd-btn soft s mb-2" aria-haspopup="dialog" onClick={() => setPanel("ask")}>
              <Icon name="sparkles" size={18} />
              Ask Jadeed AI
            </button>
            <a href={website} target="_blank" rel="noopener noreferrer" className="jd-nav">
              <Icon name="external" size={20} />
              View website
            </a>
            <Link href={`${base}/account`} className="jd-nav" aria-current={under("/account") ? "page" : undefined}>
              <Icon name="profile" size={20} />
              Your account
            </Link>
            <button type="button" className="jd-nav" onClick={signOut}>
              <Icon name="logout" size={20} />
              Sign out
            </button>
          </div>
        </aside>
      ) : null}

      <div className="jd-main">
        <header className="jd-top">
          {home}
          <div className="jd-tools">
            {staff || portal ? (
              <button type="button" className="jd-sq" aria-label="Ask Jadeed AI" aria-haspopup="dialog" onClick={() => setPanel("ask")}>
                <Icon name="sparkles" size={21} />
              </button>
            ) : null}
            {staff || portal ? bell : null}
            {!hasMenu ? (
              <Link href={`${base}/account`} className="jd-sq" aria-label="Your account">
                <Icon name="profile" size={21} />
              </Link>
            ) : null}
          </div>
        </header>
        {signOutError ? <p role="alert" className="jd-say bad mx-4 mt-4">Couldn’t sign out. Check your connection and try again.</p> : null}
        <main id="jd-content" tabIndex={-1} className={cn("jd-page outline-none", !hasMenu && "no-bar")}>{children}</main>
      </div>

      {hasMenu ? (
        <nav aria-label="Main" className="jd-tabs">
          {tabs.map((item) => (
            <Link key={item.label} href={hrefFor(item)} aria-current={isActive(item) ? "page" : undefined}>
              <Icon name={item.icon} size={23} />
              {item.label}
            </Link>
          ))}
          <button type="button" aria-haspopup="dialog" aria-expanded={panel === "more"} aria-current={inMore ? "page" : undefined} onClick={() => setPanel("more")}>
            <Icon name="menu" size={23} />
            More
          </button>
        </nav>
      ) : null}

      {panel === "more" ? (
        <Sheet title="More" onClose={() => setPanel("")}>
          <Link href={`${base}/account`} className="jd-row" onClick={() => setPanel("")}>
            <span className="jd-tile" aria-hidden="true">{initials(user.name)}</span>
            <span className="g"><span>{user.name}</span><small>{ROLE_LABEL[user.role]}</small></span>
            <Icon name="chevronRight" size={18} className="end" />
          </Link>
          {staff ? <div className="pt-2"><SearchBox base={base} id="more-search" onDone={() => setPanel("")} /></div> : null}
          {grouped(items.filter((item) => !item.bar)).map((group) => (
            <div key={group.name}>
              {group.name ? <p className="grp">{group.name}</p> : null}
              <ul className="jd-rows">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link href={hrefFor(item)} className="jd-row slim" aria-current={isActive(item) ? "page" : undefined} onClick={() => setPanel("")}>
                      <Icon name={item.icon} size={21} className="lead" />
                      <span className="g"><span>{item.label}</span></span>
                      <Icon name="chevronRight" size={18} className="end" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="grp">Account</p>
          <ul className="jd-rows">
            <li>
              <a href={website} target="_blank" rel="noopener noreferrer" className="jd-row slim">
                <Icon name="external" size={21} className="lead" />
                <span className="g"><span>View website</span></span>
              </a>
            </li>
            <li>
              <button type="button" className="jd-row slim" onClick={() => { setPanel(""); void signOut(); }}>
                <Icon name="logout" size={21} className="lead" />
                <span className="g"><span>Sign out</span></span>
              </button>
            </li>
          </ul>
        </Sheet>
      ) : null}
      {panel === "alerts" ? <AlertsPanel base={base} items={alerts.items} failed={alerts.failed} onClose={() => setPanel("")} /> : null}
      {panel === "ask" ? <AskPanel audience={portal ? "client" : "team"} answers={answers} setAnswers={setAnswers} onClose={() => setPanel("")} /> : null}
    </div>
  );
}
