import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChatReport } from "@/components/system/ChatActions";
import { Icon } from "@/components/system/Icon";
import { ListFilters } from "@/components/system/ListFilters";
import { EmptyState, PageHeader, Panel, RING, Ring } from "@/components/system/Page";
import { Chip } from "@/components/system/ui";
import { getAiReport, listChats, listKnowledge } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { CHAT_OUTCOME_LABEL, type ChatOutcome, type ChatSession } from "@/lib/system/types";
import { ago, initials, pkMonth } from "@/lib/utils";

export const metadata: Metadata = { title: "Chats" };

const tagLabel = (tag: string) => (tag.charAt(0).toUpperCase() + tag.slice(1)).replace(/_/g, " ");

type Params = { q?: string; tag?: string; outcome?: string };

function matches(chat: ChatSession, params: Params) {
  if (params.tag && !chat.tags?.includes(params.tag as never)) return false;
  if (params.outcome && chat.outcome !== params.outcome) return false;
  if (params.q) {
    const haystack = [chat.contact?.name, chat.contact?.email, chat.contact?.phone, chat.aiSummary, ...(chat.messages ?? []).map((m) => m.text)].filter(Boolean).join(" ").toLowerCase();
    if (!params.q.toLowerCase().split(/\s+/).every((word) => haystack.includes(word))) return false;
  }
  return true;
}

/* Every Jadeed AI chat on the site (kept 24 months) with its AI summary, tags and outcome,
   plus the monthly "what people ask" report (from Jadeed Marketing). */
export default async function ChatsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const [user, base, params] = await Promise.all([requireUser(), appBase(), searchParams]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Chats are for the Jadeed team." />;

  const month = pkMonth();
  const [all, knowledge, report] = await Promise.all([listChats(300), listKnowledge(300), getAiReport(`chats-${month}`)]);
  const chats = all.filter((chat) => chat.userMessageCount > 0 && matches(chat, params));
  const thisMonth = all.filter((chat) => chat.updatedAt.slice(0, 7) === month && chat.userMessageCount > 0);
  const tagCounts = new Map<string, number>();
  for (const chat of all) for (const tag of chat.tags ?? []) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  const topTags = [...tagCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);
  const unanswered = knowledge.filter((entry) => entry.status === "pending" && !entry.answer).length;

  const monthName = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(new Date(`${month}-01T00:00:00Z`));
  const became = thisMonth.filter((chat) => chat.leadId).length;
  const sent = thisMonth.filter((chat) => chat.ticketId && !chat.leadId).length;
  const parts = [
    { label: "Became leads", value: became, color: RING[0] },
    { label: "Sent to Sameer", value: sent, color: RING[1] },
    { label: "Answered or left", value: thisMonth.length - became - sent, color: RING[3] },
  ];

  return (
    <>
      <PageHeader title="Chats" />
      {/* Phones: the ring, then the chats; the report comes last. */}
      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-5">
        <div className="contents lg:flex lg:flex-col lg:gap-[18px]">
          <section className="jd-card jd-sum" aria-label={`Chats in ${monthName}`}>
            <Ring small value={thisMonth.length} label={`in ${monthName}`} parts={parts} />
            <ul className="jd-legend">
              {parts.map((part) => (
                <li key={part.label}><div><i style={{ background: part.color }} /><span>{part.label}</span><em>{part.value}</em></div></li>
              ))}
            </ul>
          </section>
          {unanswered ? (
            <Link href={`${base}/teach`} className="jd-card jd-row !px-4 lg:!px-6">
              <span className="jd-tile"><Icon name="sparkles" size={20} /></span>
              <span className="g"><span>{unanswered} {unanswered === 1 ? "question" : "questions"} to teach</span><small>Jadeed AI couldn’t answer</small></span>
              <Icon name="chevronRight" size={18} className="end" />
            </Link>
          ) : null}
          <div className="order-last lg:order-none">
            <Panel title={`What people ask, ${monthName}`}>
              <ChatReport saved={report} month={monthName} />
            </Panel>
          </div>
        </div>

        <div className="jd-stack">
          <Suspense>
            <ListFilters
              search="Name, email or words in a chat"
              chips={topTags.length ? [{ param: "tag", label: "Topic", options: topTags.map(([tag, count]) => ({ value: tag, label: tagLabel(tag), count })) }] : []}
              menus={[{ param: "outcome", label: "Outcome", options: (Object.keys(CHAT_OUTCOME_LABEL) as ChatOutcome[]).map((o) => ({ value: o, label: CHAT_OUTCOME_LABEL[o] })) }]}
            />
          </Suspense>
          <section className="jd-card jd-list" aria-label="Chats">
            {chats.length ? (
              <ul className="jd-rows">
                {chats.map((chat) => {
                  const name = chat.contact?.name || chat.contact?.email;
                  return (
                    <li key={chat.id}>
                      <Link href={`${base}/chats/${chat.id}`} className="jd-row !items-start !py-3.5">
                        <span className="jd-tile !rounded-full" aria-hidden="true">{name ? initials(name) : <Icon name="message" size={20} />}</span>
                        <span className="g">
                          <span className="!flex items-baseline justify-between gap-3">
                            <span className="truncate">{name || "Visitor"}</span>
                            <time dateTime={chat.updatedAt}>{ago(chat.updatedAt)}</time>
                          </span>
                          <small className="line-clamp-2 !whitespace-normal">{chat.aiSummary || `“${chat.messages.find((m) => m.role === "user")?.text ?? ""}”`}</small>
                          {chat.outcome || chat.tags?.length ? (
                            <span className="!flex flex-wrap gap-1.5 pt-2">
                              {chat.outcome ? <Chip on={chat.outcome === "handoff" || chat.outcome === "lead" || chat.outcome === "booked"}>{CHAT_OUTCOME_LABEL[chat.outcome]}</Chip> : null}
                              {(chat.tags ?? []).slice(0, 2).map((tag) => <Chip key={tag}>{tagLabel(tag)}</Chip>)}
                            </span>
                          ) : null}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="jd-empty">{all.length ? "No chats match. Try fewer filters." : "No chats yet. Conversations with Jadeed AI on the website appear here."}</p>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
