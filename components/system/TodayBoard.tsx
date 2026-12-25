"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Icon, type IconName } from "@/components/system/Icon";
import { ScoreBadge } from "@/components/system/LeadViews";
import { RING, Ring } from "@/components/system/Page";

/* The team's home (IHR Dream's "today" ring): everything still open, split into four kinds of work.
   Tapping a kind shows its list. */

export type OpenItem = { id: string; href: string; title: string; detail?: string; end?: string; badge?: "A" | "B" | "C" };
export type OpenKind = { key: string; label: string; icon: IconName; items: OpenItem[]; total: number; all: string; allLabel: string; empty: string };

export function TodayBoard({ kinds, children }: { kinds: OpenKind[]; children?: ReactNode }) {
  const [on, setOn] = useState((kinds.find((k) => k.total) ?? kinds[0]).key);
  const total = kinds.reduce((sum, k) => sum + k.total, 0);
  const kind = kinds.find((k) => k.key === on) ?? kinds[0];
  return (
    <div className="jd-ringgrid">
      <section className="jd-card jd-sum" aria-label="Open work">
        <Ring small value={total} label={total ? "to do" : "all done"} parts={kinds.map((k, i) => ({ label: k.label, value: k.total, color: RING[i] }))} />
        <ul className="jd-legend">
          {kinds.map((k, i) => (
            <li key={k.key}>
              <button type="button" aria-pressed={k.key === on} onClick={() => setOn(k.key)}>
                <i style={{ background: RING[i] }} />
                <span>{k.label}</span>
                <em>{k.total}</em>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="jd-stack">
        <section className="jd-card jd-pad !pb-2" aria-label={kind.label}>
          <div className="jd-h2">
            <h2>{kind.label}</h2>
            <Link href={kind.all} className="jd-link">{kind.allLabel}</Link>
          </div>
          {kind.items.length ? (
            <ul className="jd-rows">
              {kind.items.map((item) => (
                <li key={item.id}>
                  <Link href={item.href} className="jd-row">
                    {item.badge ? <ScoreBadge score={item.badge} /> : <span className="jd-tile" aria-hidden="true"><Icon name={kind.icon} size={20} /></span>}
                    <span className="g">
                      <span>{item.title}</span>
                      {item.detail ? <small>{item.detail}</small> : null}
                    </span>
                    {item.end ? <time>{item.end}</time> : null}
                    <Icon name="chevronRight" size={18} className="end" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="jd-empty">{kind.empty}</p>
          )}
        </section>
        {children}
      </div>
    </div>
  );
}
