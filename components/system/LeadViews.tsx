import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/system/Icon";
import { CALL_METHOD_LABEL } from "@/lib/booking";
import { BOOKING_STATUS_LABEL, FLAG_LABEL, LEAD_STATUS_LABEL, type Booking, type Lead, type LeadActivity, type LeadFlag } from "@/lib/system/types";
import { ago, cn, pkTime } from "@/lib/utils";

/* Read-only lead views shared by the list's side panel and the full lead page (from Jadeed
   Marketing). Times are shown in Pakistan time, where the team works. */

export const leadName = (lead: Lead) => lead.business.name || lead.contact.name || "Unnamed lead";
export const leadPlace = (lead: Lead) => [lead.business.city, lead.business.country].filter(Boolean).join(", ");
export const leadLine = (lead: Lead) => [lead.business.trade || lead.business.service, leadPlace(lead)].filter(Boolean).join(" · ");
const pounds = (value: number, currency = "GBP") => new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);

/** Jadeed AI's score: a letter in a circle, darker for better. */
export function ScoreBadge({ score, size = "md" }: { score: Lead["score"]; size?: "md" | "lg" }) {
  return (
    <span
      role="img"
      aria-label={`Score ${score}`}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-medium",
        size === "lg" ? "h-14 w-14 text-[20px]" : "h-10 w-10 text-[15px]",
        score === "A" ? "bg-[#2e7d3c] text-[#ffffff]" : score === "B" ? "bg-[#eaf1df] text-[#1f5a2c]" : "bg-[#f4f6ef] text-[#5a6156]"
      )}
    >
      {score}
    </span>
  );
}

export function StatusPill({ status }: { status: Lead["status"] }) {
  return <span className={cn("jd-pill", status === "won" ? "full" : status === "lost" && "grey")}>{LEAD_STATUS_LABEL[status]}</span>;
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="jd-kv">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="pt-5 text-[15px]">{title}</h3>
      <dl className="mt-1">{children}</dl>
    </section>
  );
}

const whatsapp = (phone: string) => `https://wa.me/${phone.replace(/[^\d]/g, "")}`;

/** Call, WhatsApp and email side by side, each only when we have it. */
export function ContactLinks({ lead }: { lead: Lead }) {
  if (!lead.contact.email && !lead.contact.phone) return null;
  return (
    <div className="jd-btns">
      {lead.contact.phone ? (
        <>
          <a href={`tel:${lead.contact.phone}`} className="jd-btn s soft !px-2">
            <Icon name="phone" size={18} />
            Call
          </a>
          <a href={whatsapp(lead.contact.phone)} target="_blank" rel="noopener noreferrer" className="jd-btn s soft !px-2">
            <Icon name="whatsapp" size={18} />
            WhatsApp
          </a>
        </>
      ) : null}
      {lead.contact.email ? (
        <a href={`mailto:${lead.contact.email}`} className="jd-btn s soft !px-2">
          <Icon name="mail" size={18} />
          Email
        </a>
      ) : null}
    </div>
  );
}

/** Jadeed AI's view of the lead: score reason, next step, summary and flags. */
export function AiOpinion({ lead }: { lead: Lead }) {
  return (
    <section className="jd-card jd-pad" aria-label="Jadeed AI's view">
      <h2 className="flex items-center gap-2 text-[16px]">
        <Icon name="sparkles" size={20} className="text-[#2e7d3c]" />
        Jadeed AI’s view
      </h2>
      {lead.nextStep ? <p className="jd-say mt-3">Next: {lead.nextStep}</p> : null}
      {lead.scoreReason ? <p className="mt-3 text-[15px] leading-relaxed">{lead.scoreReason}</p> : null}
      {lead.aiSummary ? <p className="jd-note mt-2">{lead.aiSummary}</p> : null}
      {lead.flags.length ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {lead.flags.map((flag) => (
            <span key={flag} className="jd-pill grey">{FLAG_LABEL[flag as LeadFlag] ?? flag}</span>
          ))}
        </div>
      ) : null}
    </section>
  );
}

/** `siteBase` is the public site origin on the app host ("" where the site and dashboard share a host). */
export function LeadProfile({ lead, context, siteBase = "" }: { lead: Lead; context: Record<string, string>; siteBase?: string }) {
  const b = lead.business;
  const call = lead.goal.preferredCall;
  return (
    <section className="jd-card px-4 pb-3 lg:px-6" aria-label="Details">
      <Section title="Contact">
        <Row label="Name">{lead.contact.name || "—"}</Row>
        <Row label="Email">{lead.contact.email ? <a href={`mailto:${lead.contact.email}`} className="text-[#1f5a2c] hover:text-[#0b1f10]">{lead.contact.email}</a> : "—"}</Row>
        <Row label="Phone">{lead.contact.phone ? <a href={`tel:${lead.contact.phone}`} className="text-[#1f5a2c] hover:text-[#0b1f10]">{lead.contact.phone}</a> : "—"}</Row>
      </Section>
      <Section title="Business">
        <Row label="Business">{b.name || "—"}</Row>
        <Row label="Service">{b.service ?? "—"}</Row>
        {b.trade && lead.kind !== "application" ? <Row label="Trade (AI)">{b.trade}</Row> : null}
        <Row label="Location">{leadPlace(lead) || "—"}</Row>
        {b.website ? (
          <Row label="Website">
            <a href={/^https?:/.test(b.website) ? b.website : `https://${b.website}`} target="_blank" rel="noopener noreferrer" className="text-[#1f5a2c] hover:text-[#0b1f10]">
              {b.website}
            </a>
          </Row>
        ) : null}
        {lead.kind === "application" ? (
          b.revenue && <Row label="Monthly revenue">{b.revenue}</Row>
        ) : <>
          <Row label="Typical job">{b.jobValue ? pounds(b.jobValue, b.currency) : "—"}</Row>
          <Row label="Budget">{b.budget ?? "—"}</Row>
        </>}
      </Section>
      <Section title="What they need">
        <Row label="Message">{lead.goal.notes ? <span className="whitespace-pre-wrap">{lead.goal.notes}</span> : "—"}</Row>
        {call ? (
          <Row label="Preferred call">
            {call.method}, {call.day} around {call.time}
            <span className="block text-[13px] text-[#5a6156]">{call.timeZone ? call.timeZone : "their own time"}</span>
          </Row>
        ) : null}
      </Section>
      <Section title="Where they came from">
        <Row label="Source">{lead.source === "chat" ? "Jadeed AI chat" : "Free audit form"}</Row>
        {context.pageUrl ? <Row label="Page">{context.pageUrl.replace(/^https?:\/\/[^/]+/, "") || "/"}</Row> : null}
        {context.referrer ? <Row label="Referrer">{context.referrer}</Row> : null}
        {context.utm ? <Row label="UTM">{context.utm}</Row> : null}
        <Row label="Received">{pkTime(lead.createdAt)} PKT</Row>
        {lead.token ? (
          <Row label="Audit page">
            <a href={`${siteBase}/audit/${lead.token}`} target="_blank" rel="noopener noreferrer" className="text-[#1f5a2c] hover:text-[#0b1f10]">
              Open their page
            </a>
          </Row>
        ) : null}
      </Section>
    </section>
  );
}

export function CallSummary({ booking }: { booking: Booking }) {
  return (
    <div>
      <p className="text-[18px] font-medium">{pkTime(booking.startsAt)} PKT</p>
      <p className="jd-note mt-0.5">
        {booking.minutes} minutes · {CALL_METHOD_LABEL[booking.method]} · {BOOKING_STATUS_LABEL[booking.status]}
        {booking.timeZone && booking.timeZone !== "Asia/Karachi"
          ? ` · their time ${new Intl.DateTimeFormat("en-GB", { weekday: "short", hour: "numeric", minute: "2-digit", hour12: true, timeZone: booking.timeZone, timeZoneName: "short" }).format(new Date(booking.startsAt))}`
          : ""}
      </p>
      {booking.meetUrl && booking.status === "confirmed" ? (
        <a href={booking.meetUrl} target="_blank" rel="noopener noreferrer" className="jd-btn s mt-3">
          <Icon name="monitor" size={18} />
          Join Google Meet
        </a>
      ) : null}
    </div>
  );
}

const ACTIVITY_ICON: Record<LeadActivity["type"], IconName> = {
  note: "document",
  status: "layers",
  assign: "profile",
  booking: "phone",
  cancel: "x",
  email_draft: "mail",
};

export function Timeline({ activity, lead }: { activity: LeadActivity[]; lead: Lead }) {
  const items = [
    ...activity,
    { id: "created", type: "status" as const, text: lead.source === "chat" ? "Came in through a Jadeed AI chat." : "Sent the free audit form.", by: "system", at: lead.createdAt },
  ];
  return (
    <ol className="jd-flow">
      {items.map((item) => (
        <li key={item.id}>
          <i><Icon name={ACTIVITY_ICON[item.type]} size={15} /></i>
          <div>
            <p className="whitespace-pre-wrap text-[15px] leading-relaxed [overflow-wrap:anywhere]">{item.text}</p>
            <p className="mt-0.5 text-[13px] text-[#5a6156]">
              {item.by === "system" ? "Jadeed" : ("byName" in item && item.byName) || item.by} · {ago(item.at)}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** One lead as a row. */
export function LeadRow({ lead, href, current, scroll }: { lead: Lead; href: string; current?: boolean; scroll?: boolean }) {
  return (
    <Link href={href} scroll={scroll} aria-current={current ? "true" : undefined} className="jd-row">
      <ScoreBadge score={lead.score} />
      <span className="g">
        <span>{leadName(lead)}</span>
        <small>{[leadLine(lead), lead.source === "chat" ? "from a chat" : null].filter(Boolean).join(" · ") || lead.contact.email || "—"}</small>
      </span>
      <span className="hidden sm:block"><StatusPill status={lead.status} /></span>
      <time dateTime={lead.createdAt}>{ago(lead.createdAt)}</time>
    </Link>
  );
}

/** The panel next to the leads list (computers): enough to decide, with a link to everything. */
export function LeadPeek({ lead, href, closeHref }: { lead: Lead; href: string; closeHref: string }) {
  return (
    <aside className="jd-card jd-pad" aria-label={`Lead: ${leadName(lead)}`}>
      <div className="flex items-start gap-3">
        <ScoreBadge score={lead.score} />
        <div className="min-w-0 flex-1">
          <h2 className="text-[18px] [overflow-wrap:anywhere]">{leadName(lead)}</h2>
          <p className="jd-note">{leadLine(lead) || "—"}</p>
        </div>
        <Link href={closeHref} aria-label="Close" scroll={false} className="jd-x -mr-2 -mt-1.5">
          <Icon name="x" size={20} />
        </Link>
      </div>
      {lead.nextStep ? <p className="jd-say mt-4">Next: {lead.nextStep}</p> : null}
      <dl className="mt-3">
        <Row label="Stands at">{LEAD_STATUS_LABEL[lead.status]}</Row>
        <Row label="Name">{lead.contact.name || "—"}</Row>
        {lead.contact.email ? <Row label="Email">{lead.contact.email}</Row> : null}
        {lead.contact.phone ? <Row label="Phone">{lead.contact.phone}</Row> : null}
        <Row label="Service">{lead.business.service ?? "—"}</Row>
        {lead.business.jobValue ? <Row label="Typical job">{pounds(lead.business.jobValue, lead.business.currency)}</Row> : null}
        {lead.kind === "application" ? (
          lead.business.revenue && <Row label="Monthly revenue">{lead.business.revenue}</Row>
        ) : <Row label="Budget">{lead.business.budget ?? "—"}</Row>}
      </dl>
      <div className="mt-4 flex flex-col gap-2.5">
        <ContactLinks lead={lead} />
        <Link href={href} className="jd-btn">Open the lead</Link>
      </div>
    </aside>
  );
}
