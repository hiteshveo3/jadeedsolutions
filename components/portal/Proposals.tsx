"use client";

import { useState, useTransition, type ReactNode } from "react";
import { decideProposal, saveProposal, sendProposal } from "@/app/app/(dash)/portal-actions";
import { partnership } from "@/lib/partnership";
import { Icon } from "@/components/system/Icon";
import { Label } from "@/components/system/Page";
import { Sheet } from "@/components/system/Sheet";
import { Notice, RichText, field, iconButton, primaryButton, secondaryButton } from "@/components/system/ui";
import { PROPOSAL_STATUS_LABEL, type Proposal } from "@/lib/system/types";
import { cn } from "@/lib/utils";

/* Proposals in the portal (from Jadeed Marketing): the team writes and sends; the client
   owner reads and approves or declines, and approval records the typed name and the time.
*/

const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
const dayTime = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso));

type Draft = { id: string; title: string; summary: string; sections: { heading: string; body: string }[]; keyTerms: { label: string; value: string }[]; price: string; terms: string };

const STARTER: Draft["sections"] = [
  { heading: "Where you are today", body: "" },
  { heading: "What we'll do", body: "" },
  { heading: "How we'll measure it", body: "" },
];

/** The Growth Partnership's standard terms (lib/partnership.ts), ready to edit. */
const STARTER_TERMS: Draft["keyTerms"] = [
  { label: "Upfront", value: "No upfront fee" },
  { label: "Fee", value: `${partnership.feePercent}% of each paid invoice` },
  { label: "Term", value: `${partnership.minimumTermMonths} months, then monthly` },
  { label: "Territory", value: "" },
];

export function ProposalEditor({ clientId, proposal }: { clientId: string; proposal?: Proposal }) {
  const [form, setForm] = useState<Draft>({
    id: proposal?.id ?? "",
    title: proposal?.title ?? "",
    summary: proposal?.summary ?? "",
    sections: proposal?.sections.length ? proposal.sections : STARTER,
    keyTerms: proposal?.keyTerms?.length ? proposal.keyTerms : STARTER_TERMS,
    price: proposal?.price ?? "",
    terms: proposal?.terms ?? "",
  });
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();
  const setSection = (index: number, key: "heading" | "body", value: string) => setForm((current) => ({ ...current, sections: current.sections.map((s, i) => (i === index ? { ...s, [key]: value } : s)) }));
  const setTerm = (index: number, key: "label" | "value", value: string) => setForm((current) => ({ ...current, keyTerms: current.keyTerms.map((t, i) => (i === index ? { ...t, [key]: value } : t)) }));

  const save = (thenSend: boolean) =>
    start(async () => {
      setNotice("");
      const result = await saveProposal(clientId, {
        ...form,
        sections: form.sections.filter((s) => s.heading.trim() && s.body.trim()),
        keyTerms: form.keyTerms.filter((t) => t.label.trim() && t.value.trim()),
      });
      if (!result.ok) return setNotice(result.error);
      setForm((current) => ({ ...current, id: result.proposalId }));
      if (thenSend) {
        const sent = await sendProposal(clientId, result.proposalId);
        setNotice(sent.ok ? "Sent. The client gets an email and can approve it in the portal." : sent.error);
      } else setNotice("Draft saved. The client can't see it until you send it.");
    });

  return (
    <form onSubmit={(event) => event.preventDefault()} className="space-y-3">
      <input aria-label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} maxLength={140} placeholder="Proposal title, e.g. Growth partnership for Croydon" className={field} />
      <textarea aria-label="Summary" value={form.summary} onChange={(e) => setForm({ ...form, summary: e.target.value })} rows={3} maxLength={1500} placeholder="Two or three sentences: what you propose and why." className={field} />

      <div className="rounded-[14px] bg-[#f4f6ef] p-3 sm:p-4">
        <Label>Key terms</Label>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {form.keyTerms.map((term, index) => (
            <div key={index} className="flex gap-2">
              <input aria-label={`Term ${index + 1} label`} value={term.label} onChange={(e) => setTerm(index, "label", e.target.value)} maxLength={40} placeholder="Label" className={cn(field, "w-28 shrink-0")} />
              <input aria-label={`Term ${index + 1} value`} value={term.value} onChange={(e) => setTerm(index, "value", e.target.value)} maxLength={120} placeholder="e.g. Plumbing · Croydon" className={field} />
            </div>
          ))}
        </div>
        {form.keyTerms.length < 8 ? (
          <button type="button" onClick={() => setForm({ ...form, keyTerms: [...form.keyTerms, { label: "", value: "" }] })} className={cn(secondaryButton, "mt-2.5")}>
            <Icon name="plus" size={15} />
            Add a term
          </button>
        ) : null}
      </div>

      {form.sections.map((section, index) => (
        <div key={index} className="space-y-2 rounded-[14px] bg-[#f4f6ef] p-3 sm:p-4">
          <div className="flex gap-2">
            <input aria-label={`Section ${index + 1} heading`} value={section.heading} onChange={(e) => setSection(index, "heading", e.target.value)} maxLength={120} className={field} />
            <button type="button" aria-label={`Remove section ${index + 1}`} onClick={() => setForm({ ...form, sections: form.sections.filter((_, i) => i !== index) })} className={iconButton}>
              <Icon name="trash" size={16} />
            </button>
          </div>
          <textarea aria-label={`Section ${index + 1} text`} value={section.body} onChange={(e) => setSection(index, "body", e.target.value)} rows={4} maxLength={6000} placeholder="Plain words. Use - for lists." className={field} />
        </div>
      ))}
      <button type="button" onClick={() => setForm({ ...form, sections: [...form.sections, { heading: "", body: "" }] })} className={secondaryButton}>
        <Icon name="plus" size={15} />
        Add a section
      </button>
      <input aria-label="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} maxLength={300} placeholder="Price in plain words, e.g. no upfront fee, 10% of each paid invoice" className={field} />
      <textarea aria-label="Terms" value={form.terms} onChange={(e) => setForm({ ...form, terms: e.target.value })} rows={4} maxLength={4000} placeholder="Full terms: start, term, notice, territory…" className={field} />
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={pending} onClick={() => save(false)} className={secondaryButton}>
          {pending ? "Saving…" : "Save draft"}
        </button>
        <button type="button" disabled={pending} onClick={() => save(true)} className={primaryButton}>
          <Icon name="send" size={16} />
          Save and send to the client
        </button>
      </div>
      <Notice text={notice} tone={notice.startsWith("Sent") || notice.startsWith("Draft") ? "good" : "neutral"} />
    </form>
  );
}

export function ProposalStatus({ proposal, team = false }: { proposal: Proposal; team?: boolean }) {
  const label = team && proposal.status === "sent" ? "Sent" : PROPOSAL_STATUS_LABEL[proposal.status];
  return <span className={cn("jd-pill", proposal.status === "approved" ? "full" : proposal.status !== "sent" && "grey")}>{label}</span>;
}

/** The proposal as the client reads it: the terms on a receipt, then the sections. */
export function ProposalView({ proposal, decision, team = false }: { proposal: Proposal; decision?: ReactNode; team?: boolean }) {
  return (
    <article className="jd-stack">
      <section className="jd-card jd-receipt lg:!p-8" aria-label="The offer">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="jd-note">{proposal.sentAt ? `Sent ${day(proposal.sentAt)}` : "Not sent yet"}</p>
          <ProposalStatus proposal={proposal} team={team} />
        </div>
        <h1 className="mt-2 text-[24px] !leading-tight [overflow-wrap:anywhere] lg:text-[28px]">{proposal.title}</h1>
        <p className="mt-2 max-w-[66ch] text-[15px] leading-relaxed text-[#4a544a]">{proposal.summary}</p>
        {proposal.keyTerms?.length || proposal.price ? (
          <>
            <div className="jd-notch !my-3 lg:!-mx-8" aria-hidden="true"><span /></div>
            {proposal.keyTerms?.map((term) => (
              <p key={term.label} className="jd-kv"><span>{term.label}</span><span>{term.value}</span></p>
            ))}
            {proposal.price ? <p className="jd-kv"><span>Price</span><span>{proposal.price}</span></p> : null}
          </>
        ) : null}
        {decision ? <div className="mt-5">{decision}</div> : null}
        {proposal.decidedAt && proposal.decidedBy ? (
          <p role="status" className="jd-say mt-5">
            {proposal.status === "approved" ? "Approved" : "Declined"} by {proposal.decidedBy.name} ({proposal.decidedBy.email}) on {dayTime(proposal.decidedAt)}
            {proposal.declineReason ? `: ${proposal.declineReason}` : "."}
            {proposal.status === "approved" ? " Sameer will be in touch about next steps." : ""}
          </p>
        ) : null}
      </section>
      {proposal.sections.length || proposal.terms ? (
        <section className="jd-card jd-pad space-y-7 lg:!p-8" aria-label="Details">
          {proposal.sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-[18px]">{section.heading}</h2>
              <RichText text={section.body} allowExternal className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#4a544a]" />
            </div>
          ))}
          {proposal.terms ? (
            <div>
              <h2 className="text-[18px]">Terms</h2>
              <RichText text={proposal.terms} className="mt-2 max-w-[68ch] text-[15px] leading-relaxed text-[#4a544a]" />
            </div>
          ) : null}
        </section>
      ) : null}
    </article>
  );
}

/** Approve or decline: the chosen one asks for the owner's typed name. */
export function ProposalDecision({ proposalId }: { proposalId: string }) {
  const [choice, setChoice] = useState<"approved" | "declined" | null>(null);
  const [name, setName] = useState("");
  const [reason, setReason] = useState("");
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const decide = () =>
    choice &&
    start(async () => {
      const outcome = await decideProposal(proposalId, choice, name, reason);
      setResult(outcome.ok ? { ok: true, text: choice === "approved" ? "Approved. Thank you, Sameer will be in touch about next steps." : "Declined. Sameer will see your reason." } : { ok: false, text: outcome.error });
    });

  if (result?.ok) return <p role="status" className="jd-say">{result.text}</p>;

  return (
    <>
      <div className="jd-btns">
        <button type="button" onClick={() => setChoice("declined")} className="jd-btn grey">Decline</button>
        <button type="button" onClick={() => setChoice("approved")} className="jd-btn">Approve</button>
      </div>
      {choice ? (
        <Sheet title={choice === "approved" ? "Approve this proposal" : "Decline this proposal"} place="mid" onClose={() => { setChoice(null); setResult(null); }}>
          <form className="jd-stack" onSubmit={(event) => { event.preventDefault(); decide(); }}>
            <div className="jd-f">
              <label htmlFor="decide-name">Your full name</label>
              <input id="decide-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" />
            </div>
            {choice === "declined" ? (
              <div className="jd-f">
                <label htmlFor="decide-reason">What would make it work for you? (optional)</label>
                <textarea id="decide-reason" value={reason} onChange={(e) => setReason(e.target.value)} rows={3} maxLength={1000} />
              </div>
            ) : null}
            <p className="jd-note">Your name, email and the time are recorded.{choice === "approved" ? " Approval is the go-ahead; the signed agreement follows." : ""}</p>
            {result && !result.ok ? <p role="alert" className="jd-say bad">{result.text}</p> : null}
            <button type="submit" disabled={pending || name.trim().length < 2} className="jd-btn l">{pending ? "Saving…" : choice === "approved" ? "Approve" : "Send my decision"}</button>
          </form>
        </Sheet>
      ) : null}
    </>
  );
}
