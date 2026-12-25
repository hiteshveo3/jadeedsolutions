import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { Icon } from "@/components/system/Icon";
import { AssignControl, CallActions, FollowUpDraft, NextStepButton, NoteComposer, StatusControl } from "@/components/system/LeadActions";
import { AiOpinion, CallSummary, ContactLinks, LeadProfile, ScoreBadge, Timeline, leadLine, leadName } from "@/components/system/LeadViews";
import { BackLink, EmptyState, Panel } from "@/components/system/Page";
import { NewTaskButton, TaskList } from "@/components/system/TaskList";
import { siteConfig } from "@/lib/site";
import { bookingsForLead, getLead, listStaff, tasksForLead } from "@/lib/system/data";
import { appBase, isStaff, requireUser } from "@/lib/system/session";
import type { LeadStatus } from "@/lib/system/types";
import { ago, isPast } from "@/lib/utils";

export const metadata: Metadata = { title: "Lead" };

const TRACK: { key: LeadStatus; label: string }[] = [
  { key: "new", label: "New" },
  { key: "contacted", label: "In touch" },
  { key: "call_booked", label: "Call" },
  { key: "audit_sent", label: "Audit" },
  { key: "won", label: "Won" },
];

/* One lead: a receipt card with where it stands and the one next button, then calls, follow-ups,
   tasks and history. The details sit under the card on computers and last on phones. */
export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const [user, base, { id }] = await Promise.all([requireUser(), appBase(), params]);
  if (!isStaff(user.role)) return <EmptyState icon="lock" title="Team only" body="Leads are for the Jadeed team." />;

  const [detail, staff, calls, tasks] = await Promise.all([getLead(id), listStaff(), bookingsForLead(id), tasksForLead(id)]);
  if (!detail) notFound();
  const { lead, context, activity, chat } = detail;
  const activeCall = calls.find((call) => call.status === "confirmed");
  const pastCalls = calls.filter((call) => call !== activeCall);

  const at = TRACK.findIndex((step) => step.key === lead.status);
  const openTasks = tasks.filter((task) => task.status !== "done").length;

  return (
    <>
      <BackLink href={`${base}/leads`}>Leads</BackLink>
      <div className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[400px_minmax(0,1fr)] lg:items-start lg:gap-5">
        <div className="contents lg:flex lg:flex-col lg:gap-[18px]">
          <section className="jd-card jd-receipt" aria-label="Lead">
            <div className="flex items-center gap-4">
              <ScoreBadge score={lead.score} size="lg" />
              <div className="min-w-0">
                <h1 className="text-[22px] !leading-tight [overflow-wrap:anywhere]">{leadName(lead)}</h1>
                <p className="jd-note mt-0.5">{[lead.contact.name !== leadName(lead) ? lead.contact.name : null, leadLine(lead), ago(lead.createdAt)].filter(Boolean).join(" · ")}</p>
              </div>
            </div>
            {lead.status === "lost" ? (
              <p className="jd-say mt-4 !bg-[#f4f6ef]">This lead was lost.</p>
            ) : (
              <ol className="jd-track" style={{ "--n": 5 } as CSSProperties} aria-label="Progress">
                {TRACK.map((step, i) => (
                  <li key={step.key} data-s={i < at || lead.status === "won" ? "done" : i === at ? "now" : undefined} aria-current={i === at ? "step" : undefined}>
                    <i>{i < at || lead.status === "won" ? <Icon name="check" size={12} /> : null}</i>
                    {step.label}
                  </li>
                ))}
              </ol>
            )}
            <div className="mt-5 flex flex-col gap-2.5">
              <NextStepButton leadId={lead.id} status={lead.status} clientId={lead.clientId} base={base} />
              <ContactLinks lead={lead} />
            </div>
            <div className="jd-notch !my-3" aria-hidden="true"><span /></div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <StatusControl leadId={lead.id} status={lead.status} />
              <AssignControl leadId={lead.id} assignedTo={lead.assignedTo} staff={staff} />
            </div>
          </section>
          <AiOpinion lead={lead} />
          <div className="order-last lg:order-none">
            <LeadProfile lead={lead} context={context} siteBase={base === "" ? siteConfig.url : ""} />
          </div>
        </div>

        <div className="jd-stack">
          {activeCall ? (
            <Panel title={isPast(activeCall.startsAt) ? "Did the call happen?" : "Call"}>
              <CallSummary booking={activeCall} />
              <CallActions bookingId={activeCall.id} past={isPast(activeCall.startsAt)} />
            </Panel>
          ) : null}

          <Panel title="Follow-up email">
            <FollowUpDraft leadId={lead.id} email={lead.contact.email} />
          </Panel>

          {chat ? (
            <Panel title="Jadeed AI chat" action={<Link href={`${base}/chats/${chat.id}`} className="jd-link">Read the chat</Link>}>
              <p className="jd-note">{chat.aiSummary ?? `${chat.userMessageCount} questions, last ${ago(chat.updatedAt)}.`}</p>
            </Panel>
          ) : null}

          <Panel title={openTasks ? `Tasks · ${openTasks} open` : "Tasks"} action={<NewTaskButton staff={staff} leadId={lead.id} />}>
            <TaskList tasks={tasks} base={base} empty="No tasks for this lead." />
          </Panel>

          <Panel title="Notes and history">
            <NoteComposer leadId={lead.id} />
            <div className="mt-6">
              <Timeline activity={activity} lead={lead} />
            </div>
          </Panel>

          {pastCalls.length ? (
            <Panel title="Earlier calls">
              <ul className="jd-rows">
                {pastCalls.map((call) => (
                  <li key={call.id} className="py-3">
                    <CallSummary booking={call} />
                    {call.cancelReason ? <p className="jd-note">Reason: {call.cancelReason}</p> : null}
                  </li>
                ))}
              </ul>
            </Panel>
          ) : null}
        </div>
      </div>
    </>
  );
}
