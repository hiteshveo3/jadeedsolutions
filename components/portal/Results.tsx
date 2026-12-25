"use client";

import { useState, useTransition, type CSSProperties } from "react";
import { deleteResult, saveResult } from "@/app/app/(dash)/portal-actions";
import { Icon } from "@/components/system/Icon";
import { DateField } from "@/components/system/DateField";
import { PageHeader } from "@/components/system/Page";
import { Sheet } from "@/components/system/Sheet";
import { ErrorText, Select, field, primaryButton } from "@/components/system/ui";
import { currencySymbol, money } from "@/lib/money";
import { HOW_FOUND, proofFromCents, QUALIFICATION_LABEL, type HowFound } from "@/lib/partnership";
import { RESULT_STATUS_LABEL, type ResultEntry, type ResultStatus } from "@/lib/system/types";
import { cn, initials, pkToday, shortDate } from "@/lib/utils";
import { RESULT_STEPS } from "./resultSteps";

/* The shared record of customers Jadeed brought in (from Jadeed Marketing): lead → contacted
   → booked → quoted → completed → paid. Both sides add and update it; a fee is worked out
   only when a job is paid. This is the "trust" reporting from the partnership terms: no bank
   statements, just this record. */

const STATUSES = Object.keys(RESULT_STATUS_LABEL) as ResultStatus[];
const CHANNELS = ["Website form", "Phone call", "Google Business Profile", "Jadeed AI chat", "Text or WhatsApp", "Other"];
const asAmount = (cents?: number) => (cents === undefined ? "" : String(cents / 100));

type Draft = { id: string; customer: string; service: string; channel: string; firstContact: string; status: ResultStatus; jobValue: string; paid: string; paidOn: string; howFound: string; proofRef: string; notes: string };

const blank = (): Draft => ({ id: "", customer: "", service: "", channel: "Website form", firstContact: pkToday(), status: "lead", jobValue: "", paid: "", paidOn: "", howFound: "", proofRef: "", notes: "" });

/** Whether a paid customer will be billed. Nothing shows until the job is paid. */
export function QualificationPill({ result }: { result: ResultEntry }) {
  if (result.status !== "paid") return null;
  const q = result.qualification ?? "qualified";
  if (q === "qualified" && !result.disputed) return null;
  return <span title={result.qualificationNote || undefined} className="jd-pill grey">{result.disputed ? "Disputed" : QUALIFICATION_LABEL[q]}</span>;
}

export function ResultStatusPill({ status }: { status: ResultStatus }) {
  return <span className={cn("jd-pill", status === "paid" ? "full" : status === "lost" && "grey")}>{RESULT_STATUS_LABEL[status]}</span>;
}

function ResultForm({ draft, onDone, clientId, feePercent, canSeeMoney, currency, onDelete }: { draft: Draft; onDone: () => void; clientId?: string; feePercent: number; canSeeMoney: boolean; currency: string; onDelete?: () => Promise<{ ok: boolean; error?: string }> }) {
  const [form, setForm] = useState(draft);
  const [error, setError] = useState("");
  const [sure, setSure] = useState(false);
  const [pending, start] = useTransition();
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) => setForm((current) => ({ ...current, [key]: value }));
  const fee = form.status === "paid" && Number(form.paid) > 0 ? money(Math.round(Number(form.paid) * feePercent), currency) : null;
  const symbol = currencySymbol(currency);
  const needsProof = Math.round(Number(form.paid) * 100) >= proofFromCents(currency);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setError("");
        start(async () => {
          const result = await saveResult(clientId, { ...form, howFound: form.howFound as HowFound | "", paidOn: form.status === "paid" ? form.paidOn : "" });
          if (result.ok) onDone();
          else setError(result.error);
        });
      }}
      className="jd-stack"
    >
      <div className="jd-stack">
        <label className="block text-sm text-[#4a544a]">
          Customer (name or your reference)
          <input value={form.customer} onChange={(e) => set("customer", e.target.value)} maxLength={120} className={cn(field, "mt-1.5")} />
        </label>
        <label className="block text-sm text-[#4a544a]">
          Service
          <input value={form.service} onChange={(e) => set("service", e.target.value)} maxLength={120} placeholder="e.g. Boiler repair" className={cn(field, "mt-1.5")} />
        </label>
        <Select label="How they came in" value={form.channel} options={CHANNELS.map((c) => ({ value: c, label: c }))} onChange={(v) => set("channel", v)} />
        <DateField label="First contact" value={form.firstContact} max={pkToday()} onChange={(day) => set("firstContact", day)} />
        <Select label="Where it stands" value={form.status} options={STATUSES.map((s) => ({ value: s, label: RESULT_STATUS_LABEL[s] }))} onChange={(v) => set("status", v)} />
        <label className="block text-sm text-[#4a544a]">
          Job value (estimate, {symbol})
          <input inputMode="decimal" value={form.jobValue} onChange={(e) => set("jobValue", e.target.value)} placeholder="e.g. 900" className={cn(field, "mt-1.5")} />
        </label>
        {form.status === "paid" ? (
          <>
            <label className="block text-sm text-[#4a544a]">
              Amount the customer paid ({symbol})
              <input inputMode="decimal" value={form.paid} onChange={(e) => set("paid", e.target.value)} placeholder="e.g. 850" className={cn(field, "mt-1.5")} />
            </label>
            <DateField label="Paid on" value={form.paidOn} max={pkToday()} onChange={(day) => set("paidOn", day)} />
            <Select label="How did this customer find you?" value={form.howFound} options={[{ value: "", label: "Choose one…" }, ...HOW_FOUND.map((o) => ({ value: o.value, label: o.label }))]} onChange={(v) => set("howFound", v)} />
            <label className="block text-sm text-[#4a544a]">
              Your invoice or quotation number{needsProof ? "" : " (optional)"}
              <input value={form.proofRef} onChange={(e) => set("proofRef", e.target.value)} maxLength={60} placeholder="e.g. QT-1042" className={cn(field, "mt-1.5")} />
              {needsProof ? <span className="mt-1.5 block text-[14px]">Needed for a job this size, so we both know the payment is real.</span> : null}
            </label>
          </>
        ) : null}
      </div>
      <label className="block text-sm text-[#4a544a]">
        Notes
        <textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={2} maxLength={1000} className={cn(field, "mt-1.5")} />
      </label>
      {fee && canSeeMoney ? (
        <p className="jd-say">
          Fee on this job: <strong>{fee}</strong> ({feePercent}% of the amount paid). It goes on the next invoice.
        </p>
      ) : null}
      <ErrorText error={error} />
      <button type="submit" disabled={pending} className="jd-btn l">{pending ? "Saving…" : form.id ? "Save changes" : "Add customer"}</button>
      {onDelete ? (
        <button type="button" disabled={pending} className="jd-link justify-center !text-[#a32d2d]" onClick={() => (sure ? start(async () => { const result = await onDelete(); if (result.ok) onDone(); else setError(result.error ?? "Couldn't delete this."); }) : setSure(true))}>
          {sure ? "Tap again to delete for both sides" : "Delete this customer"}
        </button>
      ) : null}
    </form>
  );
}

/** The shared record: four steps with counts, one step's customers at a time, and one sheet to add or
    update. Both sides use the same screen. */
export function ResultsRecord({
  results,
  clientId,
  feePercent,
  canSeeMoney,
  isAdmin = false,
  currency = "GBP",
  heading,
  start: startStep,
}: {
  results: ResultEntry[];
  clientId?: string;
  feePercent: number;
  canSeeMoney: boolean;
  isAdmin?: boolean;
  currency?: string;
  /** The page title, when this is the whole screen. */
  heading?: string;
  /** The step to open on (?step=). */
  start?: string;
}) {
  const [editing, setEditing] = useState<Draft | null>(null);
  const [filter, setFilter] = useState(RESULT_STEPS.some((s) => s.key === startStep) ? startStep! : "all");
  const lost = results.filter((r) => r.status === "lost").length;
  const inStep = (key: string) => (key === "all" ? results : key === "lost" ? results.filter((r) => r.status === "lost") : results.filter((r) => RESULT_STEPS.find((s) => s.key === key)?.statuses.includes(r.status)));
  const shown = inStep(filter);
  const paid = shown.filter((r) => r.status === "paid");
  const sum = (key: "paidCents" | "feeCents") => paid.reduce((total, r) => total + (r[key] ?? 0), 0);

  const edit = (r: ResultEntry) =>
    setEditing({
      id: r.id,
      customer: r.customer,
      service: r.service ?? "",
      channel: r.channel ?? "Other",
      firstContact: r.firstContact,
      status: r.status,
      jobValue: asAmount(r.jobValueCents),
      paid: asAmount(r.paidCents),
      paidOn: r.paidOn ?? "",
      howFound: r.howFound ?? "",
      proofRef: r.proofRef ?? "",
      notes: r.notes ?? "",
    });
  const add = (
    <button type="button" onClick={() => setEditing(blank())} aria-haspopup="dialog" className={primaryButton}>
      <Icon name="plus" size={18} />
      Add customer
    </button>
  );
  const editingRow = editing?.id ? results.find((r) => r.id === editing.id) : undefined;

  return (
    <>
      {heading ? <PageHeader title={heading} actions={add} /> : <div className="mb-4 flex justify-end">{add}</div>}
      <div role="group" aria-label="Steps" className="jd-steps" style={{ "--n": 4 } as CSSProperties}>
        {RESULT_STEPS.map((step) => (
          <button key={step.key} type="button" aria-pressed={filter === step.key} onClick={() => setFilter(filter === step.key ? "all" : step.key)}>
            <i>{inStep(step.key).length}</i>
            {step.label}
          </button>
        ))}
      </div>
      {results.length ? (
        <div className="jd-chips mb-3">
          <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>All <em>{results.length}</em></button>
          {lost ? <button type="button" aria-pressed={filter === "lost"} onClick={() => setFilter("lost")}>Lost <em>{lost}</em></button> : null}
        </div>
      ) : null}

      <section className="jd-card jd-list" aria-label="Customers">
        {shown.length ? (
          <ul className="jd-rows">
            {shown.map((r) => {
              const locked = Boolean(r.invoiceId) && !isAdmin;
              const inner = (
                <>
                  <span className="jd-tile" aria-hidden="true">{initials(r.customer)}</span>
                  <span className="g">
                    <span>{r.customer}</span>
                    <small>{[r.service, r.channel, shortDate(r.firstContact)].filter(Boolean).join(" · ")}</small>
                    {r.status === "paid" && r.qualification && r.qualification !== "qualified" && r.qualificationNote ? <small className="wrap">{r.qualificationNote}</small> : null}
                    {r.notes ? <small className="hidden lg:block">{r.notes}</small> : null}
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1 py-1 sm:flex-row sm:items-center sm:gap-3">
                    <span className="text-right text-[15px]">
                      {r.status === "paid" ? money(r.paidCents, currency) : r.jobValueCents ? <small>about {money(r.jobValueCents, currency)}</small> : null}
                      {r.status === "paid" && canSeeMoney ? <small className="hidden sm:block">fee {money(r.feeCents, currency)}{r.invoiceId ? ", invoiced" : ""}</small> : null}
                    </span>
                    <QualificationPill result={r} />
                    <ResultStatusPill status={r.status} />
                  </span>
                  <Icon name={locked ? "lock" : "chevronRight"} size={18} className="end" />
                </>
              );
              return (
                <li key={r.id}>
                  {locked ? (
                    <div className="jd-row" title="On an invoice, so it can’t be changed">{inner}</div>
                  ) : (
                    <button type="button" className="jd-row" aria-haspopup="dialog" onClick={() => edit(r)}>{inner}</button>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="jd-empty">{results.length ? RESULT_STEPS.find((s) => s.key === filter)?.empty ?? "Nothing here." : "No customers yet. Add each new customer Jadeed brings in, then update them as the job moves on."}</p>
        )}
      </section>
      {paid.length ? (
        <p className="jd-note mt-3">
          Your customers paid {money(sum("paidCents"), currency)}
          {canSeeMoney ? `. Fees, on paid jobs only at ${feePercent}%: ${money(sum("feeCents"), currency)}` : ""}.
        </p>
      ) : null}

      {editing ? (
        <Sheet title={editing.id ? editing.customer : "Add a customer"} onClose={() => setEditing(null)}>
          <ResultForm
            draft={editing}
            clientId={clientId}
            feePercent={feePercent}
            canSeeMoney={canSeeMoney}
            currency={currency}
            onDone={() => setEditing(null)}
            onDelete={isAdmin && clientId && editingRow && !editingRow.invoiceId ? () => deleteResult(clientId, editingRow.id) : undefined}
          />
        </Sheet>
      ) : null}
    </>
  );
}
