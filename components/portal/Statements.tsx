"use client";

import { useState, useTransition } from "react";
import { acceptStatement, disputeStatementLine, sendStatement, setQualification } from "@/app/app/(dash)/portal-actions";
import { ErrorText, field, primaryButton, secondaryButton } from "@/components/system/ui";
import { money } from "@/lib/money";
import { partnership } from "@/lib/partnership";
import { STATEMENT_STATUS_LABEL, type ResultEntry, type Statement } from "@/lib/system/types";
import { cn, shortDate } from "@/lib/utils";

/* Monthly statements: the list of paid jobs we plan to invoice. The client only has to say if a
   line is wrong; after the review days, silence counts as acceptance and the invoice follows.
   (Qualified-and-Invoicing-Policy.md, section 2.) */

const monthName = (period: string) => new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${period}-01T00:00:00Z`));

function StatusPill({ statement }: { statement: Statement }) {
  return <span className={cn("jd-pill", statement.status === "invoiced" ? "full" : statement.status !== "sent" && "grey")}>{STATEMENT_STATUS_LABEL[statement.status]}</span>;
}

function DisputeLine({ statement, resultId, onDone }: { statement: Statement; resultId: string; onDone: () => void }) {
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <div className="mt-2 space-y-2">
      <label className="block text-[13px] font-medium text-[#0b1f10]">
        What is wrong with this line?
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder="e.g. This customer was already ours" className={cn(field, "mt-1 font-normal")} />
      </label>
      <ErrorText error={error} />
      <div className="flex gap-2">
        <button
          type="button"
          disabled={pending}
          className={primaryButton}
          onClick={() =>
            start(async () => {
              setError("");
              const result = await disputeStatementLine(statement.id, resultId, note);
              if (result.ok) onDone();
              else setError(result.error);
            })
          }
        >
          {pending ? "Sending…" : "Send"}
        </button>
        <button type="button" onClick={onDone} className={secondaryButton}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function StatementCard({ statement, canAct, side }: { statement: Statement; canAct: boolean; side: "team" | "client" }) {
  const [disputing, setDisputing] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const live = statement.lines.filter((line) => !line.disputed);
  const total = live.reduce((sum, line) => sum + line.feeCents, 0);
  return (
    <section className="jd-card jd-receipt" aria-label={`Statement, ${monthName(statement.period)}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-[17px]">Statement, {monthName(statement.period)}</h2>
          {statement.status === "sent" ? <p className="jd-note mt-0.5">Check it by {shortDate(statement.reviewUntil)}. No answer means it is correct and the invoice follows.</p> : null}
        </div>
        <StatusPill statement={statement} />
      </div>
      <div className="jd-notch !my-3" aria-hidden="true"><span /></div>
      <ul className="jd-rows">
        {statement.lines.map((line) => (
          <li key={line.resultId} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className={cn("text-[15px]", line.disputed && "text-[#5a6156] line-through")}>{line.customer}</p>
                <p className="text-[13px] text-[#5a6156]">
                  {[line.service, `paid ${shortDate(line.paidOn)}`, line.proofRef ? `ref ${line.proofRef}` : ""].filter(Boolean).join(" · ")}
                </p>
                {line.disputed ? <p className="mt-0.5 text-[14px]">{side === "client" ? "You said this is wrong" : "Disputed"}: {line.disputeNote}</p> : null}
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[15px]">{money(line.feeCents, statement.currency)}</p>
                <p className="text-[13px] text-[#5a6156]">of {money(line.paidCents, statement.currency)}</p>
              </div>
            </div>
            {canAct && statement.status === "sent" && !line.disputed ? (
              disputing === line.resultId ? (
                <DisputeLine statement={statement} resultId={line.resultId} onDone={() => setDisputing("")} />
              ) : (
                <button type="button" onClick={() => setDisputing(line.resultId)} className="jd-link">
                  This line is wrong
                </button>
              )
            ) : null}
          </li>
        ))}
      </ul>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e7dc] pt-4">
        <p className="text-[16px]">To invoice: {money(total, statement.currency)}</p>
        {canAct && statement.status === "sent" ? (
          <div>
            <button
              type="button"
              disabled={pending}
              className={primaryButton}
              onClick={() =>
                start(async () => {
                  setError("");
                  const result = await acceptStatement(statement.id);
                  if (!result.ok) setError(result.error);
                })
              }
            >
              {pending ? "Saving…" : "This is correct"}
            </button>
            <ErrorText error={error} />
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Jobs Sameer has to settle: not clearly qualified, or disputed by the client. */
function ReviewQueue({ items, currency }: { items: ResultEntry[]; currency: string }) {
  const [open, setOpen] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  if (!items.length) return null;
  const settle = (item: ResultEntry, q: "qualified" | "not_qualified") =>
    start(async () => {
      setError("");
      const result = await setQualification(item.clientId, item.id, q, note);
      if (result.ok) {
        setOpen("");
        setNote("");
      } else setError(result.error);
    });
  return (
    <section className="jd-card jd-pad">
      <div>
        <h2 className="text-[16px]">To review before billing</h2>
        <p className="jd-note mt-0.5">Paid jobs we are not sure are billable, or lines a client disputed. Nothing here is invoiced until you settle it.</p>
      </div>
      <ul className="jd-rows mt-2">
        {items.map((item) => (
          <li key={item.id} className="py-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[15px]">{item.customer}</p>
                <p className="jd-note">{item.disputed ? `Client disputed: ${item.disputeNote}` : item.qualificationNote || "To review"}</p>
              </div>
              <p className="shrink-0 text-sm text-[#4a544a]">{money(item.paidCents, currency)}</p>
            </div>
            {open === item.id ? (
              <div className="mt-2 space-y-2">
                <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={300} placeholder="Reason (needed for not billable)" className={field} />
                <ErrorText error={error} />
                <div className="flex flex-wrap gap-2">
                  <button type="button" disabled={pending} onClick={() => settle(item, "qualified")} className={primaryButton}>
                    Billable
                  </button>
                  <button type="button" disabled={pending} onClick={() => settle(item, "not_qualified")} className={secondaryButton}>
                    Not billable
                  </button>
                  <button type="button" onClick={() => setOpen("")} className={secondaryButton}>
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => setOpen(item.id)} className="jd-link">
                Settle this
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SendStatementButton({ clientId }: { clientId: string }) {
  const [message, setMessage] = useState("");
  const [pending, start] = useTransition();
  return (
    <div>
      <button
        type="button"
        disabled={pending}
        className={primaryButton}
        onClick={() =>
          start(async () => {
            const result = await sendStatement(clientId);
            setMessage(result.ok ? "Statement sent to the client." : result.error);
          })
        }
      >
        {pending ? "Sending…" : "Send monthly statement"}
      </button>
      {message ? <p role="status" className="jd-note mt-1.5">{message}</p> : null}
    </div>
  );
}

export function StatementsPanel({ statements, reviewItems = [], side, currency = "GBP" }: { statements: Statement[]; reviewItems?: ResultEntry[]; side: "team" | "client"; currency?: string }) {
  if (!statements.length && side === "team") return null;
  if (!statements.length && !reviewItems.length) {
    if (side === "team") return null;
    return (
      <p className="jd-card jd-pad jd-note">
        No statements yet. Once a customer is paid, you will see a monthly statement here. You only need to tell us if a line is wrong; after {partnership.statementReviewDays} days without a reply we take it as correct.
      </p>
    );
  }
  return (
    <div className="space-y-4">
      {side === "team" ? <ReviewQueue items={reviewItems} currency={currency} /> : null}
      {statements.map((statement) => (
        <StatementCard key={statement.id} statement={statement} canAct side={side} />
      ))}
    </div>
  );
}
