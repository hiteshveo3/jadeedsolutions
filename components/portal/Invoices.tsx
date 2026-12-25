"use client";

import Link from "next/link";
import { useState, useTransition, type DragEvent } from "react";
import { addPaymentProof, saveBilling, setInvoiceStatus } from "@/app/app/(dash)/portal-actions";
import { Icon } from "@/components/system/Icon";
import { Notice, field, primaryButton, secondaryButton } from "@/components/system/ui";
import { money } from "@/lib/money";
import { INVOICE_STATUS_LABEL, type BillingSettings, type Invoice } from "@/lib/system/types";
import { cn, shortDate } from "@/lib/utils";
import { FileLink, useUploads } from "./ui";

/* Invoices (from Jadeed Marketing): drafted from paid jobs, sent by Sameer, paid by bank
   transfer. The client uploads the transfer screenshot; an admin checks the bank and marks it
   paid. */

const monthName = (period: string) => (period ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${period}-01T00:00:00Z`)) : "");

function StatusPill({ invoice }: { invoice: Invoice }) {
  return <span className={cn("jd-pill", invoice.status === "paid" ? "full" : invoice.status !== "sent" && "grey")}>{INVOICE_STATUS_LABEL[invoice.status]}</span>;
}

/** Drop or tap to choose the payment screenshot, then send it. */
function ProofDrop({ invoice }: { invoice: Invoice }) {
  const uploads = useUploads("payment", invoice.clientId);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [pending, start] = useTransition();
  const file = uploads.files[0];

  const sendProof = () =>
    file &&
    start(async () => {
      setError("");
      const result = await addPaymentProof(invoice.id, file);
      if (result.ok) {
        uploads.clear();
        setDone(true);
      } else setError(result.error);
    });

  const onDrop = (event: DragEvent) => {
    event.preventDefault();
    setOver(false);
    void uploads.upload(event.dataTransfer.files);
  };

  if (done) {
    return (
      <div role="status" className="flex h-full min-h-48 flex-col items-center justify-center rounded-[16px] border border-dashed border-[#858f80] bg-[#ffffff] p-6 text-center">
        <span className="jd-tile"><Icon name="check" size={20} /></span>
        <p className="mt-3 text-[18px]">Thank you</p>
        <p className="jd-note mt-1">We&apos;ll check the bank and mark it paid.</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      {uploads.picker}
      {file ? (
        <div className="flex h-full min-h-48 flex-col items-center justify-center rounded-[16px] border border-dashed border-[#858f80] bg-[#ffffff] p-6 text-center">
          <Icon name="document" size={30} className="text-[#2e7d3c]" />
          <p className="mt-2 max-w-full truncate text-sm font-medium text-[#0b1f10]">{file.name}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <button type="button" disabled={pending} onClick={sendProof} className={primaryButton}>
              {pending ? "Sending…" : "Send the screenshot"}
            </button>
            <button type="button" onClick={uploads.clear} className={secondaryButton}>
              Choose another
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={uploads.open}
          disabled={uploads.busy}
          onDragOver={(event) => {
            event.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
          className={cn(
            "flex h-full min-h-48 w-full flex-col items-center justify-center rounded-[16px] border border-dashed p-6 text-center transition-colors",
            over ? "border-[#2e7d3c] bg-[#eaf1df]" : "border-[#858f80] bg-[#ffffff] hover:bg-[#f9faf6]"
          )}
        >
          <Icon name="upload" size={32} className="text-[#2e7d3c]" />
          {/* Phones tap; bigger screens can also drag the file in. */}
          <span className="mt-3 text-[17px]">
            {uploads.busy ? (
              "Uploading…"
            ) : (
              <>
                <span className="sm:hidden">Upload your payment screenshot</span>
                <span className="hidden sm:inline">Drop your payment screenshot</span>
              </>
            )}
          </span>
          <span className="jd-note mt-1">
            <span className="sm:hidden">Tap to choose a photo or PDF</span>
            <span className="hidden sm:inline">or click to choose a file</span>
          </span>
        </button>
      )}
      {uploads.error || error ? (
        <p role="alert" className="mt-2 text-sm text-[#a32d2d]">
          {uploads.error || error}
        </p>
      ) : null}
    </div>
  );
}

function AdminActions({ invoice }: { invoice: Invoice }) {
  const [notice, setNotice] = useState("");
  const [sure, setSure] = useState(false);
  const [pending, start] = useTransition();
  const run = (status: "sent" | "paid" | "void") =>
    start(async () => {
      setNotice("");
      const result = await setInvoiceStatus(invoice.id, status);
      if (!result.ok) setNotice(result.error);
    });
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-2">
        {invoice.status === "draft" ? (
          <button type="button" disabled={pending} onClick={() => run("sent")} className={primaryButton}>
            <Icon name="send" size={16} />
            Send to the client
          </button>
        ) : null}
        {invoice.status === "sent" ? (
          <button type="button" disabled={pending} onClick={() => run("paid")} className={primaryButton}>
            <Icon name="check" size={16} />
            Mark paid
          </button>
        ) : null}
        {invoice.status === "draft" || invoice.status === "sent" ? (
          <button type="button" disabled={pending} onClick={() => (sure ? run("void") : setSure(true))} className="jd-btn s grey">
            {sure ? "Yes, cancel it" : "Cancel invoice"}
          </button>
        ) : null}
      </div>
      <Notice text={notice} />
    </div>
  );
}

/** One invoice as a receipt: the amount first, then each paid job's fee. */
function InvoiceCard({ invoice, side, isAdmin, base, showClient }: { invoice: Invoice; side: "team" | "client"; isAdmin: boolean; base: string; showClient: boolean }) {
  const paidJobs = invoice.lines.reduce((sum, line) => sum + (line.baseCents ?? 0), 0);
  const pct = invoice.lines[0]?.feePercent;
  return (
    <article className="jd-card jd-receipt" aria-label={`Invoice ${invoice.number}`}>
      <div className="flex items-center justify-between gap-3">
        {showClient ? (
          <Link href={`${base}/clients/${invoice.clientId}?tab=invoices`} className="-my-2.5 min-w-0 truncate py-2.5 text-[16px] hover:text-[#2e7d3c]">{invoice.clientName}</Link>
        ) : (
          <p className="text-[16px]">{monthName(invoice.period)}</p>
        )}
        <StatusPill invoice={invoice} />
      </div>
      <p className="jd-big mt-3">{money(invoice.totalCents, invoice.currency)}</p>
      <p className="jd-note mt-1.5">{pct !== undefined ? `${pct}% of ${money(paidJobs, invoice.currency)} in paid jobs` : "Fees on paid jobs"}</p>
      <div className="jd-notch !my-3" aria-hidden="true"><span /></div>
      {invoice.lines.map((line, index) => (
        <p key={line.resultId ?? index} className="jd-kv">
          <span className="!shrink">{line.description.replace(/\d{4}-\d{2}-\d{2}/, (day) => shortDate(day))}</span>
          <span className="shrink-0">{money(line.amountCents, invoice.currency)}</span>
        </p>
      ))}
      <p className="jd-note mt-3">
        {[invoice.number, invoice.issuedOn ? `sent ${shortDate(invoice.issuedOn)}` : "not sent yet", invoice.dueOn && invoice.status === "sent" ? `due ${shortDate(invoice.dueOn)}` : null, invoice.paidOn ? `paid ${shortDate(invoice.paidOn)}` : null].filter(Boolean).join(" · ")}
      </p>
      {invoice.proofs?.length ? (
        <div className="mt-3">
          <p className="jd-note">Payment screenshot</p>
          <div className="mt-1.5 flex flex-wrap gap-2">{invoice.proofs.map((proof) => <FileLink key={proof.id} file={proof} />)}</div>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <a href={`/api/invoices/${invoice.id}/pdf`} target="_blank" rel="noopener noreferrer" className={secondaryButton}>
          <Icon name="receipt" size={18} />
          PDF with bank details
        </a>
      </div>
      {side === "team" && isAdmin ? <AdminActions key={invoice.status} invoice={invoice} /> : null}
    </article>
  );
}

const TABS = [
  { key: "sent", label: "To collect", empty: "Nothing to collect. Every sent invoice is paid." },
  { key: "draft", label: "Drafts", empty: "No drafts to check." },
  { key: "paid", label: "Paid", empty: "No paid invoices yet." },
] as const;

export function InvoiceList({ invoices, side, isAdmin, base, showClient = false }: { invoices: Invoice[]; side: "team" | "client"; isAdmin: boolean; base: string; showClient?: boolean }) {
  const of = (status: string) => invoices.filter((i) => i.status === status);
  const [tab, setTab] = useState<string>((TABS.find((t) => of(t.key).length) ?? TABS[0]).key);
  if (!invoices.length) return <p className="jd-card jd-empty !px-5">No invoices yet. They’re made from paid jobs only.</p>;

  if (side === "client") {
    // What needs paying comes first, with the place for the screenshot beside it.
    const due = of("sent");
    const rest = invoices.filter((i) => i.status !== "sent");
    return (
      <div className="jd-stack">
        {due.map((invoice) => (
          <div key={invoice.id} className="grid gap-4 lg:grid-cols-2">
            <InvoiceCard invoice={invoice} side={side} isAdmin={isAdmin} base={base} showClient={false} />
            <ProofDrop invoice={invoice} />
          </div>
        ))}
        {rest.length ? (
          <div className="grid items-start gap-4 lg:grid-cols-2">
            {rest.map((invoice) => <InvoiceCard key={invoice.id} invoice={invoice} side={side} isAdmin={isAdmin} base={base} showClient={false} />)}
          </div>
        ) : null}
      </div>
    );
  }

  const shown = of(tab);
  return (
    <div className="jd-stack">
      <div role="group" aria-label="Show" className="jd-seg">
        {TABS.map((t) => (
          <button key={t.key} type="button" aria-pressed={tab === t.key} onClick={() => setTab(t.key)}>
            {t.label} <em>{of(t.key).length}</em>
          </button>
        ))}
      </div>
      {shown.length ? (
        <div className="grid items-start gap-4 xl:grid-cols-2">
          {shown.map((invoice) => <InvoiceCard key={invoice.id} invoice={invoice} side={side} isAdmin={isAdmin} base={base} showClient={showClient} />)}
        </div>
      ) : (
        <p className="jd-card jd-empty !px-5">{TABS.find((t) => t.key === tab)?.empty}</p>
      )}
    </div>
  );
}

export function BillingForm({ billing }: { billing: BillingSettings | null }) {
  const [form, setForm] = useState({
    accountTitle: billing?.accountTitle ?? "",
    bankName: billing?.bankName ?? "",
    iban: billing?.iban ?? "",
    accountNumber: billing?.accountNumber ?? "",
    swift: billing?.swift ?? "",
    branch: billing?.branch ?? "",
    notes: billing?.notes ?? "",
    registration: billing?.registration ?? "",
    paymentTermsDays: String(billing?.paymentTermsDays ?? 14),
  });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();
  const input = (key: keyof typeof form, label: string, placeholder = "") => (
    <label className="block text-sm text-[#4a544a]">
      {label}
      <input value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} placeholder={placeholder} className={cn(field, "mt-1.5")} />
    </label>
  );
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        start(async () => {
          const result = await saveBilling({ ...form, paymentTermsDays: Number(form.paymentTermsDays) || 14 });
          setNotice(result.ok ? "Saved. New invoices show these details." : result.error);
        });
      }}
      className="space-y-3"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {input("accountTitle", "Account title")}
        {input("bankName", "Bank")}
        {input("iban", "IBAN")}
        {input("accountNumber", "Account number (optional)")}
        {input("swift", "SWIFT / BIC (optional)")}
        {input("branch", "Branch (optional)")}
        {input("paymentTermsDays", "Days to pay", "14")}
        {input("registration", "Registration line on invoices (optional)")}
      </div>
      <label className="block text-sm text-[#4a544a]">
        Note on invoices (optional)
        <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={2} maxLength={600} placeholder="e.g. International transfers: please cover the sending bank's fee." className={cn(field, "mt-1.5")} />
      </label>
      <button type="submit" disabled={pending} className={primaryButton}>
        {pending ? "Saving…" : "Save bank details"}
      </button>
      <Notice text={notice} tone={notice.startsWith("Saved") ? "good" : "neutral"} />
    </form>
  );
}
