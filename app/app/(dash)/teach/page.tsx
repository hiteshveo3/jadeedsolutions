import type { Metadata } from "next";
import { EmptyState, PageHeader } from "@/components/system/Page";
import { AddAnswerButton, AnswerCard, TeachTabs, TicketButton } from "@/components/system/TeachActions";
import { textLink } from "@/components/system/ui";
import { listKnowledge, listTickets } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { ago } from "@/lib/utils";

export const metadata: Metadata = { title: "Teach Jadeed AI" };

/* Teach Jadeed AI (from Jadeed Marketing): questions it couldn't answer, the team's answers
   waiting for Sameer, the approved answers it now uses, and questions sent to Sameer. */
export default async function TeachPage() {
  const [user, base] = await Promise.all([requireUser(), appBase()]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Teaching Jadeed AI is for the Jadeed team." />;

  const [entries, tickets] = await Promise.all([listKnowledge(300), listTickets(100)]);
  const isAdmin = user.role === "admin";
  const byCount = (a: { count?: number }, b: { count?: number }) => (b.count ?? 0) - (a.count ?? 0);
  const unanswered = entries.filter((e) => e.status === "pending" && !e.answer.trim()).sort(byCount);
  const waiting = entries.filter((e) => e.status === "pending" && e.answer.trim()).sort(byCount);
  const approved = entries.filter((e) => e.status === "approved");
  const openTickets = tickets.filter((t) => t.status === "open");
  const chatHref = (ids?: string[]) => (ids?.length ? `${base}/chats/${ids[ids.length - 1]}` : undefined);

  const card = (entry: (typeof entries)[number]) => <AnswerCard key={entry.id} entry={entry} isAdmin={isAdmin} chatHref={chatHref(entry.chatIds)} />;

  return (
    <div className="mx-auto max-w-[760px]">
      <PageHeader title="Teach Jadeed AI" description="Write an answer once. After Sameer approves it, Jadeed AI uses it in every chat." actions={<AddAnswerButton isAdmin={isAdmin} />} />
      {openTickets.length ? (
        <section className="jd-card jd-pad mb-[18px] !pb-2" aria-label="Waiting for a reply">
          <div className="jd-h2"><h2>Waiting for a reply from Sameer</h2><span className="jd-note">{openTickets.length}</span></div>
          <ul className="jd-rows">
            {openTickets.map((ticket) => (
              <li key={ticket.id} className="flex flex-col gap-2.5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[15px] [overflow-wrap:anywhere]">{ticket.question || "Asked for a person"}</p>
                  <p className="jd-note flex flex-wrap gap-x-3">
                    <span>{[ticket.name, ago(ticket.createdAt)].filter(Boolean).join(" · ")}</span>
                    {ticket.email ? <a href={`mailto:${ticket.email}`} className={textLink}>{ticket.email}</a> : null}
                    {ticket.phone ? <a href={`https://wa.me/${ticket.phone.replace(/[^\d]/g, "")}`} target="_blank" rel="noopener noreferrer" className={textLink}>{ticket.phone}</a> : null}
                    {ticket.chatId ? <a href={`${base}/chats/${ticket.chatId}`} className={textLink}>See the chat</a> : null}
                  </p>
                </div>
                <TicketButton ticketId={ticket.id} answered={false} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <TeachTabs
        tabs={[
          { key: "ask", label: "To answer", count: unanswered.length, empty: "Nothing waiting. Jadeed AI has answered everything it was asked." },
          { key: "wait", label: "To approve", count: waiting.length, empty: "No answers waiting for approval." },
          { key: "live", label: "In use", count: approved.length, empty: "No approved answers yet. Jadeed AI uses the website’s own pages until you add some." },
        ]}
        lists={{ ask: unanswered.map(card), wait: waiting.map(card), live: approved.map(card) }}
      />
    </div>
  );
}
