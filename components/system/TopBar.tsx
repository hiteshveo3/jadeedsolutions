"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { askTeamAI } from "@/app/app/(dash)/actions";
import { askClientAI } from "@/app/app/(dash)/portal-actions";
import { Icon, type IconName } from "@/components/system/Icon";
import { Sheet } from "@/components/system/Sheet";
import { RichText } from "@/components/system/ui";

/* The shell's tools: search, alerts and "Ask Jadeed AI" (from Jadeed Marketing), opened as sheets. */

export function SearchBox({ base, id, onDone }: { base: string; id: string; onDone?: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  return (
    <form
      role="search"
      className="jd-find"
      onSubmit={(event) => {
        event.preventDefault();
        if (!q.trim()) return;
        router.push(`${base}/search?q=${encodeURIComponent(q.trim())}`);
        onDone?.();
      }}
    >
      <label className="sr-only" htmlFor={id}>Search leads, clients, chats and tasks</label>
      <Icon name="search" size={18} />
      <input id={id} type="text" enterKeyHint="search" value={q} onChange={(event) => setQ(event.target.value)} placeholder="Search" />
    </form>
  );
}

type Item = { id: string; kind: "lead" | "call" | "ticket" | "question" | "task" | "message" | "update" | "proposal" | "invoice"; title: string; detail?: string; href: string; at: string };
const KIND_ICON: Record<Item["kind"], IconName> = {
  lead: "leads",
  call: "phone",
  ticket: "mail",
  question: "sparkles",
  task: "tasks",
  message: "message",
  update: "activity",
  proposal: "document",
  invoice: "receipt",
};

const ago = (iso: string) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 0) return "today";
  if (mins < 60) return `${Math.max(1, mins)}m`;
  if (mins < 1440) return `${Math.round(mins / 60)}h`;
  return `${Math.round(mins / 1440)}d`;
};

/** What's new, refreshed on each page change (cheap, no polling). */
export function useAlerts(on: boolean) {
  const pathname = usePathname();
  const [data, setData] = useState<{ items: Item[]; unread: number } | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!on) return;
    void fetch("/api/notifications", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((body) => { setData(body); setFailed(false); })
      .catch(() => setFailed(true));
  }, [pathname, on]);
  const unread = data?.unread ?? 0;
  const seen = useCallback(() => {
    if (unread) void fetch("/api/notifications", { method: "POST" }).then(() => setData((current) => (current ? { ...current, unread: 0 } : current))).catch(() => {});
  }, [unread]);
  return { items: data?.items ?? null, unread, failed, seen };
}

export function AlertsPanel({ base, items, failed, onClose }: { base: string; items: Item[] | null; failed: boolean; onClose: () => void }) {
  return (
    <Sheet title="Alerts" onClose={onClose}>
      {items?.length ? (
        <ul className="jd-rows">
          {items.map((item) => (
            <li key={item.id}>
              <Link href={`${base}${item.href}`} onClick={onClose} className="jd-row">
                <span className="jd-tile"><Icon name={KIND_ICON[item.kind]} size={20} /></span>
                <span className="g">
                  <span className="wrap">{item.title}</span>
                  {item.detail ? <small>{item.detail}</small> : null}
                </span>
                <time dateTime={item.at}>{ago(item.at)}</time>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="jd-empty">{items ? "Nothing new this week." : failed ? "Couldn’t load your alerts. Check your connection." : "Loading…"}</p>
      )}
    </Sheet>
  );
}

export type Answer = { q: string; a: string };

const COPY = {
  team: {
    intro: "It answers from your latest leads, calls, tasks, clients and chats.",
    placeholder: "Ask about leads, calls or chats",
    examples: ["Which A and B leads haven't been contacted yet?", "What calls do I have this week?", "What did people ask about most in chats lately?"],
  },
  client: {
    intro: "It answers from your own results, updates and invoices. Anything it can’t answer goes to Sameer as a message.",
    placeholder: "Ask about your results or invoices",
    examples: ["How many customers did Jadeed bring this month?", "What did the team work on lately?", "How much is due on my invoices?"],
  },
};

/** The team asks about everything; a client only about their own account. */
export function AskPanel({ audience, answers, setAnswers, onClose }: { audience: "team" | "client"; answers: Answer[]; setAnswers: (update: (current: Answer[]) => Answer[]) => void; onClose: () => void }) {
  const [question, setQuestion] = useState("");
  const [asked, setAsked] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const end = useRef<HTMLDivElement>(null);
  const copy = COPY[audience];

  useEffect(() => end.current?.scrollIntoView({ block: "end" }), [answers.length, pending]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q || pending) return;
    setError("");
    setAsked(q);
    setQuestion("");
    start(async () => {
      try {
        const result = audience === "client" ? await askClientAI(q) : await askTeamAI(q);
        if (result.ok) {
          const passed = "passed" in result && result.passed ? "\n\n(Passed to Sameer in Messages.)" : "";
          setAnswers((current) => [...current, { q, a: result.answer + passed }]);
        } else {
          setError(result.error);
          setQuestion(q);
        }
      } catch {
        setError("No connection. Check your internet and try again.");
        setQuestion(q);
      }
    });
  };

  return (
    <Sheet
      title="Ask Jadeed AI"
      onClose={onClose}
      footer={
        <form className="jd-write" onSubmit={(event) => { event.preventDefault(); ask(question); }}>
          <label className="sr-only" htmlFor="ai-question">Your question</label>
          <textarea
            id="ai-question"
            data-first
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                ask(question);
              }
            }}
            rows={1}
            maxLength={500}
            placeholder={copy.placeholder}
          />
          <button type="submit" disabled={pending || !question.trim()} aria-label="Ask"><Icon name="send" size={20} /></button>
        </form>
      }
    >
      {!answers.length && !pending ? (
        <>
          <p className="jd-note pb-3">{copy.intro}</p>
          <ul className="jd-rows">
            {copy.examples.map((example) => (
              <li key={example}>
                <button type="button" className="jd-row slim" onClick={() => ask(example)}>
                  <span className="g"><span className="wrap">{example}</span></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      <div className="jd-stack" aria-live="polite">
        {answers.map((item, index) => (
          <div key={index} className="jd-talk">
            <p className="jd-bub me">{item.q}</p>
            <div className="jd-bub"><RichText text={item.a} /></div>
          </div>
        ))}
        {pending ? (
          <div className="jd-talk">
            <p className="jd-bub me">{asked}</p>
            <p className="jd-note">Looking through your records…</p>
          </div>
        ) : null}
        {error ? <p role="alert" className="jd-say bad">{error}</p> : null}
        <div ref={end} />
      </div>
    </Sheet>
  );
}
