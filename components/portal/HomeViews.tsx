import Link from "next/link";
import { Icon, type IconName } from "@/components/system/Icon";
import { EmptyState, PageHeader, Panel, RING, Ring } from "@/components/system/Page";
import { primaryButton, textLink } from "@/components/system/ui";
import { adminDb } from "@/lib/firebase/admin";
import { money } from "@/lib/money";
import { clientTotals, getClient, hasUnread, listInvoices, listProposals, listResults, listStatements, listUpdates } from "@/lib/portal/data";
import { applicationReceipts, isApplication } from "@/lib/system/application-receipts";
import { receiptTime } from "@/components/apply/application";
import { plain } from "@/lib/system/data";
import type { SessionUser } from "@/lib/system/session";
import { LEAD_STATUS_LABEL, type Booking, type Lead, type ResultEntry } from "@/lib/system/types";
import { siteUrl } from "@/lib/system/urls";
import { cn, pkMonth, pkTime, shortDate } from "@/lib/utils";
import { RESULT_STEPS } from "./resultSteps";

/* Home screens for people outside the team: a client's portal home and a visitor's own account. */

const greeting = () => {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Europe/London" }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
};

/** Customers per month for the last six months, with the paid ones filled in. */
function MonthBars({ results }: { results: ResultEntry[] }) {
  const now = new Date(`${pkMonth()}-01T00:00:00Z`);
  const months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - (5 - i), 1));
    const key = d.toISOString().slice(0, 7);
    const all = results.filter((r) => r.firstContact.slice(0, 7) === key);
    return { key, label: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(d), count: all.length, paid: all.filter((r) => r.status === "paid").length };
  });
  const max = Math.max(1, ...months.map((m) => m.count));
  return (
    <>
      <div className="jd-bars mt-2" role="img" aria-label={months.map((m) => `${m.label}: ${m.count} customers, ${m.paid} paid`).join("; ")}>
        {months.map((m) => (
          <div key={m.key}>
            <b>{m.count || "\u00a0"}</b>
            <span>
              <i style={{ height: `${(m.count / max) * 100}%` }} />
              <i style={{ height: `${(m.paid / max) * 100}%` }} />
            </span>
            {m.label}
          </div>
        ))}
      </div>
      <p className="mt-3 flex gap-5 text-[13px] text-[#5a6156]">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#cbdcb9]" /> Brought in</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#2e7d3c]" /> Paid</span>
      </p>
    </>
  );
}

/** The client's home: the customers ring, what needs them, this month, and the latest from the team. */
export async function ClientHome({ user, base }: { user: SessionUser; base: string }) {
  if (!user.clientId) return <EmptyState icon="lock" title="No portal yet" body="Your login isn't linked to a business yet. Ask Sameer to invite you." />;
  const owner = user.role === "client";
  const [client, results, updates, proposals, invoices, statements, unread] = await Promise.all([
    getClient(user.clientId),
    listResults(user.clientId),
    listUpdates(user.clientId, 1),
    listProposals(user.clientId),
    owner ? listInvoices(user.clientId) : Promise.resolve([]),
    owner ? listStatements(user.clientId) : Promise.resolve([]),
    hasUnread(user.clientId, user.uid, "client"),
  ]);
  if (!client) return <EmptyState icon="lock" title="No portal yet" body="This business isn't set up yet. Ask Sameer." />;
  const month = pkMonth();
  const totals = clientTotals(results, invoices, month);
  const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
  const latest = updates[0];
  const parts = RESULT_STEPS.map((step, i) => ({ label: step.label, key: step.key, color: [RING[3], RING[2], RING[1], RING[0]][i], value: results.filter((r) => step.statuses.includes(r.status)).length }));

  const todo: { id: string; href: string; icon: IconName; title: string; detail: string }[] = [
    ...(unread ? [{ id: "message", href: "/messages", icon: "message" as const, title: "New message from the team", detail: "Read and reply" }] : []),
    ...(owner ? proposals.filter((p) => p.status === "sent") : []).map((p) => ({ id: p.id, href: `/proposals/${p.id}`, icon: "document" as const, title: p.title, detail: "Proposal waiting for you" })),
    ...statements.filter((s) => s.status === "sent").map((s) => ({ id: s.id, href: "/invoices", icon: "checkCircle" as const, title: "Check your statement", detail: `Tell us by ${shortDate(s.reviewUntil)} if a line is wrong` })),
    ...invoices.filter((i) => i.status === "sent").map((i) => ({ id: i.id, href: "/invoices", icon: "receipt" as const, title: `Invoice ${money(i.totalCents, i.currency)}`, detail: i.dueOn ? `Due ${shortDate(i.dueOn)}` : i.number })),
  ];

  return (
    <>
      <PageHeader title={`${greeting()}, ${user.name.split(" ")[0] || "there"}`} description={client.businessName} />
      <div className="jd-ringgrid">
        <section className="jd-card jd-sum" aria-label="Customers from Jadeed">
          <Ring small value={results.length} label={results.length === 1 ? "customer" : "customers"} parts={parts} />
          <ul className="jd-legend">
            {[...parts].reverse().map((part) => (
              <li key={part.key}>
                <Link href={`${base}/leads?step=${part.key}`} className="flex min-h-11 items-center gap-2.5 text-[14px] lg:min-h-12 lg:text-[15px]">
                  <i style={{ background: part.color }} />
                  <span>{part.label}</span>
                  <em>{part.value}</em>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="jd-stack">
          {todo.length ? (
            <section className="jd-card jd-pad !pb-2" aria-label="Waiting for you">
              <div className="jd-h2"><h2>Waiting for you</h2></div>
              <ul className="jd-rows">
                {todo.map((item) => (
                  <li key={item.id}>
                    <Link href={`${base}${item.href}`} className="jd-row">
                      <span className="jd-tile"><Icon name={item.icon} size={20} /></span>
                      <span className="g"><span>{item.title}</span><small>{item.detail}</small></span>
                      <Icon name="chevronRight" size={18} className="end" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="jd-card jd-pad" aria-label={monthName}>
            <div className="jd-h2"><h2>{monthName}</h2></div>
            <p className="jd-kv"><span>New customers</span><span>{totals.leadsThisMonth}</span></p>
            <p className="jd-kv"><span>Your customers paid you</span><span>{money(totals.paidThisMonthCents, client.currency)}</span></p>
            {owner ? <p className="jd-kv"><span>Our fee, {client.feePercent}% of paid jobs only</span><span>{money(totals.feesThisMonthCents, client.currency)}</span></p> : null}
          </section>

          <section className="jd-card jd-pad" aria-label="Latest update">
            <div className="jd-h2">
              <h2>Latest from the team</h2>
              <Link href={`${base}/work`} className="jd-link">All updates</Link>
            </div>
            {latest ? (
              <>
                <p className="mt-1 text-[16px]">{latest.title}</p>
                <p className="jd-note mt-1 line-clamp-3">{latest.body}</p>
                {latest.next ? <p className="jd-say mt-3">Next: {latest.next}</p> : null}
              </>
            ) : (
              <p className="jd-note">The team’s first update will appear here.</p>
            )}
          </section>

          <section className="jd-card jd-pad" aria-label="Last six months">
            <div className="jd-h2"><h2>Last six months</h2></div>
            <MonthBars results={results} />
          </section>
        </div>
      </div>
    </>
  );
}

/** A visitor's own account: the requests and calls under their email address. */
export async function VisitorHome({ user, base }: { user: SessionUser; base: string }) {
  const first = user.name.split(" ")[0] || "there";
  /* F2 (security plan, 9 Dec): requests are matched by email, so only a proven email may see
     them. An unverified email/password account could belong to anyone who typed that address. */
  if (!user.email || !user.emailVerified) {
    return (
      <>
        <PageHeader title={`Welcome, ${first}`} description="Your applications and requests" />
        <Panel title="Verify your email to see your requests">
          <p className="text-sm text-[#4a544a]">Sign in again with the email you used to apply. If it needs verification, we’ll send you a link.</p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link className={primaryButton} href={`${base}/applications`} prefetch={false}>Verify email and view receipts</Link>
            <a className={textLink} href={siteUrl("/contact/details")}>Get help with verification</a>
          </div>
        </Panel>
      </>
    );
  }

  const db = adminDb();
  // The private receipt page and visitor home share exactly the same ownership
  // rules. Keep old audits separate, even when a previous email is reassigned.
  const [snap, history] = await Promise.all([
    db.collection("leads").where("contact.email", "==", user.email.toLowerCase())
      .select("kind", "applicantUid", "receiptReference", "goal.notes", "business.name", "status", "bookingId", "token").get(),
    applicationReceipts(),
  ]);
  const receipts = history ?? [];
  const leads: Pick<Lead, "id" | "business" | "status" | "bookingId" | "token">[] = [];
  for (const doc of snap.docs) {
    const request = plain<Lead & { kind?: string }>(doc.data());
    if (!isApplication(request) && doc.get("applicantUid") === undefined &&
        doc.get("receiptReference") === undefined && leads.length < 5) {
      leads.push({ id: doc.id, business: request.business, status: request.status, bookingId: request.bookingId, token: request.token });
    }
  }
  const bookings = await Promise.all(
    leads
      .filter((l) => l.bookingId)
      .map(async (l) => {
        const b = await db.collection("bookings").doc(l.bookingId!).get();
        return b.exists ? { ...plain<Booking>(b.data()), id: b.id } : null;
      })
  );
  return (
    <>
      <PageHeader title={`Welcome, ${first}`} description="Your applications and requests"
        actions={<Link className={primaryButton} href={`${base}/applications`} prefetch={false}>Application receipts</Link>} />
      {receipts.length || leads.length ? (
        <div className="space-y-4">
          {receipts.slice(0, 5).map((receipt, index) => (
            <Panel key={`receipt-${index}`} title="Application received">
              <p className="text-[15px]">{receipt.service}{receipt.reference && " · " + receipt.reference}</p>
              <p className="mt-1 text-sm text-[#4a544a]">
                {receipt.receivedAt ? <time dateTime={receipt.receivedAt}>{receiptTime(receipt.receivedAt)}</time> : "Date unavailable"}
              </p>
            </Panel>
          ))}
          {leads.map((lead) => {
            const call = bookings.find((b) => b && b.leadId === lead.id && b.status === "confirmed");
            return (
              <Panel key={lead.id} title={lead.business?.name || "Your business"}>
                <p className="text-sm text-[#4a544a]">Status: {LEAD_STATUS_LABEL[lead.status]}</p>
                {call ? <p className="mt-1 text-sm text-[#0b1f10]">Call booked for {pkTime(call.startsAt)} Pakistan time.</p> : null}
                {lead.token ? (
                  <a href={siteUrl(`/audit/${lead.token}`)} className={cn(primaryButton, "mt-4")}>
                    Open your audit page
                    <Icon name="arrowRight" size={16} />
                  </a>
                ) : null}
              </Panel>
            );
          })}
        </div>
      ) : (
        <Panel>
          <EmptyState icon="home" title="Nothing here yet" body="Use the email you applied with to see your receipts and audit requests. If Jadeed invited you to a client portal, ask Sameer to check the email address." />
        </Panel>
      )}
    </>
  );
}
