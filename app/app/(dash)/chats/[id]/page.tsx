import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SummarizeButton } from "@/components/system/ChatActions";
import { Icon } from "@/components/system/Icon";
import { BackLink, EmptyState, PageHeader } from "@/components/system/Page";
import { Chip, textLink } from "@/components/system/ui";
import { getChat } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import { CHAT_OUTCOME_LABEL } from "@/lib/system/types";
import { ago, cn, pkTime } from "@/lib/utils";

export const metadata: Metadata = { title: "Chat" };

/* One Jadeed AI chat: the conversation, its summary, what came of it and who the visitor was. */
export default async function ChatPage({ params }: { params: Promise<{ id: string }> }) {
  const [user, base, { id }] = await Promise.all([requireUser(), appBase(), params]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Chats are for the Jadeed team." />;
  const chat = await getChat(id);
  if (!chat) notFound();
  const who = chat.contact?.name || chat.contact?.email || "Visitor";
  const messages = chat.messages ?? [];

  return (
    <>
      <BackLink href={`${base}/chats`}>Chats</BackLink>
      <PageHeader title={who === "Visitor" ? "A visitor’s chat" : who} description={`Started ${pkTime(chat.createdAt)} PKT · ${chat.userMessageCount} ${chat.userMessageCount === 1 ? "question" : "questions"} · last ${ago(chat.updatedAt)}`} />
      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start lg:gap-5">
        <section className="jd-card jd-pad" aria-label="Conversation">
          {messages.length ? (
            <ol className="flex flex-col gap-3">
              {messages.map((message, index) => (
                <li key={index} className="jd-talk !gap-1">
                  <div className={cn("jd-bub whitespace-pre-wrap", message.role === "user" && "me")}>
                    {message.text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)") || (message.status === "stopped" ? "(stopped)" : "(no reply)")}
                  </div>
                  {message.cards?.map((note) => (
                    <p key={note} className="flex items-start gap-1.5 text-[13px] text-[#5a6156]"><Icon name="sparkles" size={14} className="mt-0.5 text-[#2e7d3c]" />{note}</p>
                  ))}
                  <p className={cn("px-1 text-[13px] text-[#5a6156]", message.role === "user" && "self-end text-right")}>
                    {message.role === "user" ? who : "Jadeed AI"} · {pkTime(message.at, false)}
                    {message.page && message.role === "user" ? ` · on ${message.page}` : ""}
                    {message.vote ? ` · marked ${message.vote === "up" ? "helpful" : "not helpful"}` : ""}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <p className="jd-note">No messages were saved for this chat.</p>
          )}
        </section>

        <div className="jd-stack order-first lg:order-none">
          <section className="jd-card jd-pad" aria-label="Summary">
            <h2 className="flex items-center gap-2 text-[16px]"><Icon name="sparkles" size={20} className="text-[#2e7d3c]" />Summary</h2>
            <p className="mt-2 text-[15px] leading-relaxed">{chat.aiSummary ?? "Not summarised yet. It happens when the visitor closes the chat or leaves the page."}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {chat.outcome ? <Chip on>{CHAT_OUTCOME_LABEL[chat.outcome]}</Chip> : null}
              {(chat.tags ?? []).map((tag) => <Chip key={tag}>{tag.replace(/_/g, " ")}</Chip>)}
              {chat.language && chat.language !== "en" ? <Chip>language: {chat.language}</Chip> : null}
            </div>
            <div className="mt-4"><SummarizeButton chatId={chat.id} /></div>
          </section>

          {chat.leadId || chat.ticketId ? (
            <section className="jd-card jd-list" aria-label="What came of it">
              <ul className="jd-rows">
                {chat.leadId ? (
                  <li>
                    <Link href={`${base}/leads/${chat.leadId}`} className="jd-row">
                      <span className="jd-tile"><Icon name="leads" size={20} /></span>
                      <span className="g"><span>Became a lead</span>{chat.leadScore ? <small>Score {chat.leadScore}</small> : null}</span>
                      <Icon name="chevronRight" size={18} className="end" />
                    </Link>
                  </li>
                ) : null}
                {chat.ticketId ? (
                  <li>
                    <Link href={`${base}/teach`} className="jd-row">
                      <span className="jd-tile"><Icon name="mail" size={20} /></span>
                      <span className="g"><span>Asked for Sameer</span><small className="wrap">Reply, then mark it answered</small></span>
                      <Icon name="chevronRight" size={18} className="end" />
                    </Link>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}

          <section className="jd-card jd-pad !py-3" aria-label="Visitor">
            <dl>
              {[
                ["Name", chat.contact?.name],
                ["Email", chat.contact?.email],
                ["Phone", chat.contact?.phone],
                ["Pages", chat.pages?.join(", ") || chat.firstPage],
              ].map(([label, value]) => (
                <div key={label} className="jd-kv">
                  <dt>{label}</dt>
                  <dd>{!value ? "Not shared" : label === "Email" ? <a href={`mailto:${value}`} className={textLink}>{value}</a> : label === "Phone" ? <a href={`tel:${value}`} className={textLink}>{value}</a> : value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
