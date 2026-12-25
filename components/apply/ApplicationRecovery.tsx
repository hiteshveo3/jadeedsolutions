"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CircleCheck, RefreshCw } from "lucide-react";
import { checkApplicationAttempt, pendingApplicationAttempt, receiptTime, type ApplicationReceipt } from "./application";
import s from "./recovery.module.css";

export function ReceiptSummary({ receipt }: { receipt?: ApplicationReceipt | null }) {
  if (!receipt) return null;
  return <div className={s.summary}>
    <strong>{receipt.service}</strong>
    <span>{receipt.reference}</span>
    <time dateTime={receipt.receivedAt}>{receiptTime(receipt.receivedAt)}</time>
  </div>;
}

type Props = { signedIn: boolean; failed: boolean; onStartAnother: () => void };
type Outcome = Awaited<ReturnType<typeof checkApplicationAttempt>> | "checking";

export function ApplicationRecovery({ signedIn, failed, onStartAnother }: Props) {
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [request, repeat] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const initial = useRef(true);
  const mountedAttempt = useRef("");
  const [restored, setRestored] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const id = pendingApplicationAttempt();
    if (initial.current) {
      mountedAttempt.current = id;
      initial.current = false;
    }
    if (!id || !signedIn || (!failed && mountedAttempt.current !== id && !request)) {
      setOutcome(null);
      return;
    }
    const fromPreviousPage = mountedAttempt.current === id;
    setRestored(fromPreviousPage);
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => controller.abort(), 6500);
    setOutcome("checking");
    checkApplicationAttempt(id, controller.signal).catch(() => "unavailable" as const).then(result => {
      if (!active || pendingApplicationAttempt() !== id) return;
      if (typeof result === "object") setDismissed(false);
      setOutcome(result);
    }).finally(() => clearTimeout(timer));

    // A session-expiry sign-in opens in a second tab. Check the result as
    // soon as this tab is active again, before the applicant resends.
    const resume = () => { if (pendingApplicationAttempt() === id) repeat(n => n + 1); };
    window.addEventListener("focus", resume);
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
      window.removeEventListener("focus", resume);
    };
  }, [signedIn, failed, request]);

  const receipt = outcome && typeof outcome === "object" ? outcome : null;
  const open = !!outcome && !dismissed && (restored || !!receipt);
  useEffect(() => {
    const node = dialog.current;
    if (!open || !node) return;
    node.showModal();
    return () => node.close();
  }, [open]);

  if (!outcome || !signedIn) return null;
  const check = <button type="button" className={s.check} disabled={outcome === "checking"} onClick={() => repeat(n => n + 1)}>
    <RefreshCw aria-hidden="true" size={16}/> {outcome === "checking" ? "Checking receipt…" : "Check receipt"}
  </button>;
  const history = <a href="/app/applications" target="_blank" rel="noopener noreferrer">View receipts <ArrowUpRight size={16} aria-hidden="true"/></a>;
  if (!open) {
    if (!failed && !receipt) return null;
    return <div className={s.inline}>
      {receipt ? <button type="button" onClick={() => setDismissed(false)}>View saved receipt</button> : check}
      <a href="/contact/details" target="_blank" rel="noopener noreferrer">Contact us</a>
    </div>;
  }
  return <dialog ref={dialog} className={s.dialog} aria-labelledby="recovery-title"
    onCancel={() => setDismissed(true)} onClick={event => { if (event.target === dialog.current) setDismissed(true); }}>
    <section>
      <h2 id="recovery-title">{receipt ? "Application received" : "Check your last application"}</h2>
      <div role="status">
        {receipt ? <>
          <p><CircleCheck aria-hidden="true" size={20}/> Saved to your verified account.</p>
          <ReceiptSummary receipt={receipt}/>
          <p>We found this receipt. You don’t need to submit the same application again.</p>
        </> : <p>{outcome === "checking" ? "Checking for a saved application…" :
          outcome === "login" ? "Sign in with the same verified account to check this receipt." :
          outcome === "missing" ? "No receipt has been confirmed for this account yet. You can check again or re-enter your details." :
          "We couldn’t check your receipt. Please try again when you’re connected."}</p>}
        {restored && !receipt && <p>Your previous answers were kept only on the original page. This tab can check the result, but can’t restore those answers.</p>}
      </div>
      <div className={s.links}>
        {receipt ? <>{history}<button type="button" onClick={() => {
          setOutcome(null);
          mountedAttempt.current = "";
          onStartAnother();
        }}>Start another application</button></> :
          outcome === "login" ? <a href="/app/login?next=/applications&resume=1" target="_blank" rel="noopener noreferrer">Sign in again</a> : check}
        <button type="button" onClick={() => setDismissed(true)}>Close</button>
      </div>
    </section>
  </dialog>;
}
