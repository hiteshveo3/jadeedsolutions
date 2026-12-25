import type { Metadata } from "next";
import Link from "next/link";
import { ClientHome, VisitorHome } from "@/components/portal/HomeViews";
import { LeadRow, leadLine, leadName } from "@/components/system/LeadViews";
import { PageHeader } from "@/components/system/Page";
import { TodayBoard, type OpenKind } from "@/components/system/TodayBoard";
import { listClients } from "@/lib/portal/data";
import { homeStats, latestLeads, listBookings, listLeads, listTasks } from "@/lib/system/data";
import { appBase, isClient, isStaff, requireUser } from "@/lib/system/session";
import { ago, isPast, pkTime, pkToday, shortDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Home" };

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/* Today: what is still open for the team, as a ring with its lists (owner, 22 Dec 2026, from IHR
   Dream), then the latest leads. Clients see their portal home; visitors see their account. */
export default async function HomePage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);

  if (isClient(user.role)) return <ClientHome user={user} base={base} />;
  if (!isStaff(user.role)) return <VisitorHome user={user} base={base} />;

  const [stats, latest, leads, bookings, tasks, clients] = await Promise.all([homeStats(), latestLeads(6), listLeads(300), listBookings(100), listTasks(200), listClients()]);
  const today = pkToday();
  const order = { A: 0, B: 1, C: 2 };
  const toContact = leads.filter((l) => l.status === "new").sort((a, b) => order[a.score] - order[b.score] || b.createdAt.localeCompare(a.createdAt));
  const calls = bookings.filter((b) => b.status === "confirmed").sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const waiting = clients.filter((c) => c.lastMessageFrom === "client").sort((a, b) => (a.lastMessageAt ?? "").localeCompare(b.lastMessageAt ?? ""));
  const myTasks = tasks.filter((t) => t.status !== "done" && (!t.assignee || t.assignee === user.email)).sort((a, b) => (a.due ?? "9999").localeCompare(b.due ?? "9999"));

  const kinds: OpenKind[] = [
    {
      key: "leads", label: "Leads to contact", icon: "leads", total: toContact.length, all: `${base}/leads`, allLabel: "All leads", empty: "Every lead has been contacted.",
      items: toContact.slice(0, 6).map((l) => ({ id: l.id, href: `${base}/leads/${l.id}`, title: leadName(l), detail: leadLine(l) || l.contact.name, end: ago(l.createdAt), badge: l.score })),
    },
    {
      key: "calls", label: "Calls", icon: "phone", total: calls.length, all: `${base}/bookings`, allLabel: "All bookings", empty: "No calls booked.",
      items: calls.slice(0, 6).map((b) => ({ id: b.id, href: isPast(b.startsAt) ? `${base}/bookings` : `${base}/leads/${b.leadId}`, title: b.businessName || b.contact?.name || "Call", detail: isPast(b.startsAt) ? `${pkTime(b.startsAt)} · did it happen?` : `${pkTime(b.startsAt)} PKT` })),
    },
    {
      key: "messages", label: "Client messages", icon: "message", total: waiting.length, all: `${base}/clients`, allLabel: "All clients", empty: "No client is waiting for a reply.",
      items: waiting.slice(0, 6).map((c) => ({ id: c.id, href: `${base}/clients/${c.id}?tab=messages`, title: c.businessName, detail: "Waiting for our reply", end: c.lastMessageAt ? ago(c.lastMessageAt) : undefined })),
    },
    {
      key: "tasks", label: "Tasks", icon: "tasks", total: myTasks.length, all: `${base}/tasks`, allLabel: "All tasks", empty: "Nothing on your list.",
      items: myTasks.slice(0, 6).map((t) => ({ id: t.id, href: `${base}/tasks`, title: t.title, detail: [t.assignee ? "" : "For anyone", t.leadName].filter(Boolean).join(" · ") || undefined, end: t.due ? (t.due < today ? "Late" : t.due === today ? "Today" : shortDate(t.due).replace(/ \d{4}$/, "")) : undefined })),
    },
  ];

  return (
    <>
      <PageHeader
        title={`Hello, ${user.name.split(" ")[0] || "there"}`}
        description={`${new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "Asia/Karachi" }).format(new Date())} · ${plural(stats.newLeads, "new lead")} in 7 days, ${stats.goodLeads} scored A or B`}
      />
      <TodayBoard kinds={kinds}>
        <section className="jd-card jd-pad !pb-2" aria-label="Latest leads">
          <div className="jd-h2">
            <h2>Latest leads</h2>
            <Link href={`${base}/leads?view=all`} className="jd-link">See all</Link>
          </div>
          {latest.length ? (
            <ul className="jd-rows">
              {latest.map((lead) => (
                <li key={lead.id}><LeadRow lead={lead} href={`${base}/leads/${lead.id}`} /></li>
              ))}
            </ul>
          ) : (
            <p className="jd-empty">No leads yet. The free audit form and Jadeed AI chats bring them here.</p>
          )}
        </section>
      </TodayBoard>
    </>
  );
}
