import type { Metadata } from "next";
import Link from "next/link";
import { Icon, type IconName } from "@/components/system/Icon";
import { leadLine, leadName } from "@/components/system/LeadViews";
import { EmptyState, PageHeader, Panel } from "@/components/system/Page";
import { listClients } from "@/lib/portal/data";
import { listChats, listLeads, listTasks } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { ago } from "@/lib/utils";

export const metadata: Metadata = { title: "Search" };

const has = (words: string[], ...fields: (string | undefined | null)[]) => {
  const haystack = fields.filter(Boolean).join(" ").toLowerCase();
  return words.every((word) => haystack.includes(word));
};

/* The sidebar's search (from Jadeed Marketing): leads, clients, chats and tasks in one list. */
export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [user, base, { q = "" }] = await Promise.all([requireUser(), appBase(), searchParams]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Search is for the Jadeed team." />;
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return <EmptyState icon="search" title="Search" body="Type a name, business, email, phone number or city in the search box." />;

  const [leads, chats, tasks, clients] = await Promise.all([listLeads(300), listChats(300), listTasks(300), listClients()]);
  const leadHits = leads.filter((l) => has(words, l.business.name, l.contact.name, l.contact.email, l.contact.phone, l.business.service, l.business.trade, l.business.city, l.business.country, l.goal.notes));
  const clientHits = clients.filter((c) => has(words, c.businessName, c.contactName, c.ownerEmail, c.phone, c.trade, c.city, c.territory));
  const chatHits = chats.filter((c) => has(words, c.contact?.name, c.contact?.email, c.contact?.phone, c.aiSummary, ...(c.messages ?? []).map((m) => m.text)));
  const taskHits = tasks.filter((t) => has(words, t.title, t.leadName, t.assigneeName));
  const total = leadHits.length + clientHits.length + chatHits.length + taskHits.length;

  const groups: { name: string; icon: IconName; hits: { id: string; href: string; title: string; detail?: string; end?: string }[] }[] = [
    { name: "Leads", icon: "leads", hits: leadHits.map((l) => ({ id: l.id, href: `/leads/${l.id}`, title: leadName(l), detail: [l.contact.name, leadLine(l)].filter(Boolean).join(" · "), end: ago(l.createdAt) })) },
    { name: "Clients", icon: "shop", hits: clientHits.map((c) => ({ id: c.id, href: `/clients/${c.id}`, title: c.businessName, detail: [c.contactName, c.trade, c.city].filter(Boolean).join(" · ") })) },
    { name: "Chats", icon: "chat", hits: chatHits.map((c) => ({ id: c.id, href: `/chats/${c.id}`, title: c.contact?.name || c.contact?.email || "Visitor", detail: c.aiSummary || c.messages.find((m) => m.role === "user")?.text, end: ago(c.updatedAt) })) },
    { name: "Tasks", icon: "tasks", hits: taskHits.map((t) => ({ id: t.id, href: "/tasks", title: t.title, detail: [t.assigneeName, t.leadName, t.status === "done" ? "done" : null].filter(Boolean).join(" · ") })) },
  ];

  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title={`“${q}”`} description={`${total} ${total === 1 ? "result" : "results"}`} />
      {total === 0 ? <Panel><p className="jd-empty">Nothing found. Try fewer words, or part of a name or phone number.</p></Panel> : null}
      <div className="jd-stack">
        {groups.filter((group) => group.hits.length).map((group) => (
          <section key={group.name} className="jd-card jd-pad !pb-2" aria-label={group.name}>
            <div className="jd-h2"><h2>{group.name}</h2><span className="jd-note">{group.hits.length}</span></div>
            <ul className="jd-rows">
              {group.hits.slice(0, 30).map((hit) => (
                <li key={hit.id}>
                  <Link href={`${base}${hit.href}`} className="jd-row">
                    <span className="jd-tile"><Icon name={group.icon} size={20} /></span>
                    <span className="g"><span>{hit.title}</span>{hit.detail ? <small>{hit.detail}</small> : null}</span>
                    {hit.end ? <time>{hit.end}</time> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
