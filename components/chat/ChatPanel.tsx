"use client";
import { Camera } from "@/components/glyphs";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ChatIcon,
  CheckIcon,
  ChevronLeftIcon,
  ClockIcon,
  CloseIcon,
  CopyIcon,
  DownloadIcon,
  HandshakeIcon,
  HugeiconsIcon,
  LoaderIcon,
  LocationIcon,
  PlusIcon,
  QuestionIcon,
  SeoIcon,
  SendIcon,
  SparklesIcon,
  TagIcon,
  ThumbDownIcon,
  ThumbUpIcon,
  TrashIcon,
  UsersIcon,
  type IconSvgElement,
} from "@/components/icons";
import {
  emptyStore,
  formatWhen,
  newId,
  parseStore,
  plain,
  questionCount,
  removeChat,
  serialise,
  storeKey,
  transcript,
  upsertChat,
  type Chat,
  type Msg,
  type Source,
  type Store,
  type Vote,
} from "@/lib/ai/chat-history";
import type { ProposalChat } from "@/lib/ai/proposals/chat-config";
import { photoFromDataUrl, shrinkImage, type ChatPhoto } from "@/lib/ai/shrink-image";
import { cta, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ChatText } from "./ChatText";
import type { Asked } from "./ChatWidget";

/* Jadeed AI's chat, rebuilt on 19 Dec 2026 after the AFS Removals assistant (owner's request) in
   Jadeed's own greens, Satoshi and Iconsax Linear:
     - bottom sheet on phones, 440px panel on desktop; motion lives in chat.css
     - replies stream in, with Stop, Try again and a slow-answer note
     - follow-up questions, votes, copy, earlier chats on this device and a .txt download
     - a screenshot of a website or Google listing: attach, paste or drop one
   The human handoff stays a short form on the site, not WhatsApp. */

const MAX_CHARS = 600;
const RESUME_MS = 30 * 60 * 1000;
const IMAGE_ONLY = "What do you notice in this screenshot?";
const GREETING = "Ask me about pricing, the Growth Partnership, our services or your area. I answer from this website and pass anything else to Sameer.";

const FEE = "Is there a setup fee?";
const SHARE = "What percentage do you charge?";
const TERM = "How long is the agreement?";
const HOW = "How does the Growth Partnership work?";
const AREA = "Is my area still open?";
const RIVALS = "Do you work with my competitors?";

function promptsFor(path: string) {
  if (/^\/(website-)?pricing|^\/compare/.test(path)) return [FEE, SHARE, TERM, HOW];
  if (path.startsWith("/services")) return [HOW, SHARE, AREA, FEE];
  if (path.startsWith("/industries") || path.startsWith("/interior-design")) return [AREA, RIVALS, HOW, FEE];
  return [HOW, FEE, SHARE, AREA];
}

/* Each suggested question gets an icon that matches what it asks. */
function iconFor(q: string): IconSvgElement {
  if (/competitor/i.test(q)) return UsersIcon;
  if (/area|where/i.test(q)) return LocationIcon;
  if (/leave|month|when|long|ready/i.test(q)) return ClockIcon;
  if (/seo|google/i.test(q)) return SeoIcon;
  if (/fee|cost|price|pricing|pay|percent|charge/i.test(q)) return TagIcon;
  if (/partnership|work/i.test(q)) return HandshakeIcon;
  return QuestionIcon;
}

const isPhone = () => window.matchMedia("(max-width: 767px)").matches;

type Props = { scope: string; pc: ProposalChat | null; open: boolean; asked: Asked | null; onClose: () => void };

export function ChatPanel({ scope, pc, open, asked, onClose }: Props) {
  const pathname = usePathname() ?? "/";
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<"chat" | "history">("chat");
  const [store, setStore] = useState<Store>(emptyStore);
  const [chat, setChat] = useState<{ id: string; serverId?: string }>(() => ({ id: newId() }));
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [photo, setPhoto] = useState<ChatPhoto | null>(null);
  const [photoNote, setPhotoNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [slow, setSlow] = useState(false);
  const [atBottom, setAtBottom] = useState(true); // near the end: hides the button that goes there
  const follow = useRef(true); // the thread follows new words until the reader scrolls up
  const lastTop = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [wantsSameer, setWantsSameer] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const storeRef = useRef<Store>(store);
  const savedMessages = useRef<Msg[]>(messages);
  const handled = useRef(0);
  const unreported = useRef(false);

  const name = pc ? pc.title : "Jadeed AI";
  const last = messages.at(-1);
  const hasQuestion = messages.some((m) => m.role === "user");
  const waiting = busy && last?.role === "assistant" && !last.content;

  /* ---- kept on this device ---- */

  const save = useCallback(
    (next: Store) => {
      storeRef.current = next;
      setStore(next);
      try {
        localStorage.setItem(storeKey(scope), serialise(next));
      } catch {
        /* Full or blocked. */
      }
    },
    [scope]
  );

  useEffect(() => {
    let saved = emptyStore();
    try {
      saved = parseStore(localStorage.getItem(storeKey(scope)));
    } catch {
      /* Storage blocked: start empty. */
    }
    storeRef.current = saved;
    setStore(saved);
    // Carry on with the last chat if it was used in the past half hour.
    const active = saved.chats.find((c) => c.id === saved.activeId);
    if (active && Date.now() - active.updatedAt < RESUME_MS) {
      savedMessages.current = active.messages;
      setChat({ id: active.id, serverId: active.serverId });
      setMessages(active.messages);
    }
    setReady(true);
    return () => abortRef.current?.abort();
  }, [scope]);

  // Saved when a reply settles, not on every streamed word.
  useEffect(() => {
    if (!ready || busy || messages === savedMessages.current) return;
    savedMessages.current = messages;
    save(upsertChat(storeRef.current, chat.id, messages, chat.serverId));
  }, [ready, busy, messages, chat, save]);

  /* Chats are saved for the team's dashboard. When one ends — the panel closes, another chat
     opens or the page is left — a beacon asks for its AI summary. */
  const endChat = useCallback(() => {
    if (!unreported.current) return;
    unreported.current = false;
    try {
      navigator.sendBeacon?.("/api/chat/end");
    } catch {
      /* A missed beacon is caught by the daily job. */
    }
  }, []);
  useEffect(() => {
    window.addEventListener("pagehide", endChat);
    return () => window.removeEventListener("pagehide", endChat);
  }, [endChat]);

  /* ---- panel behaviour ---- */

  const close = useCallback(() => {
    endChat();
    onClose();
  }, [endChat, onClose]);

  useEffect(() => {
    if (!open) return;
    // On a phone, focusing would throw the keyboard over the welcome.
    if (!isPhone()) inputRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    const before = document.body.style.overflow;
    if (isPhone()) document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = before;
    };
  }, [open, close]);

  useEffect(() => {
    const el = threadRef.current;
    if (el && follow.current) el.scrollTop = hasQuestion ? el.scrollHeight : 0;
  }, [messages, open, view, hasQuestion, wantsSameer]);

  useEffect(() => {
    if (!waiting) return;
    const t = window.setTimeout(() => setSlow(true), 6000);
    return () => {
      window.clearTimeout(t);
      setSlow(false);
    };
  }, [waiting]);

  const onNavigate = () => {
    if (isPhone()) close();
  };

  /* ---- asking ---- */

  const patch = (id: string, fn: (m: Msg) => Msg) => setMessages((all) => all.map((m) => (m.id === id ? fn(m) : m)));

  async function ask(history: Msg[], image?: ChatPhoto) {
    const id = newId();
    const { id: chatId, serverId: known } = chat;
    setMessages([...history, { id, role: "assistant", content: "", status: "streaming" }]);
    setBusy(true);
    follow.current = true;
    setAtBottom(true);
    setWantsSameer(false);
    unreported.current = true;
    const controller = new AbortController();
    abortRef.current = controller;
    const settle = () => {
      if (abortRef.current !== controller) return;
      abortRef.current = null;
      setBusy(false);
    };
    const fail = (message: string) => patch(id, (m) => ({ ...m, status: "error", content: m.content || message, handoff: true }));
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history
            .filter((m) => !m.status && m.content)
            .slice(-15)
            .map(({ role, content }) => ({ role, content: content.slice(0, 3000) })),
          page: pathname,
          ...(known ? { chatId: known } : {}),
          ...(image ? { image: image.base64 } : {}),
        }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => ({}));
        fail(data.error ?? "I couldn't answer that just now. Please try again.");
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          const event = JSON.parse(line) as { t: string; v?: string; id?: string; reply?: string; items?: unknown[] };
          if (event.t === "chat" && event.id) {
            const serverId = event.id;
            setChat((c) => (c.id === chatId ? { ...c, serverId } : c));
            patch(id, (m) => ({ ...m, serverId: event.reply }));
          } else if (event.t === "text" && event.v) patch(id, (m) => ({ ...m, content: m.content + event.v }));
          else if (event.t === "sources" && event.items) patch(id, (m) => ({ ...m, sources: event.items as Source[] }));
          else if (event.t === "chips" && event.items) patch(id, (m) => ({ ...m, chips: event.items as string[] }));
          else if (event.t === "handoff") patch(id, (m) => ({ ...m, handoff: true }));
          else if (event.t === "done") {
            // The answer is complete; the server only finishes saving it after this.
            patch(id, (m) => ({ ...m, status: undefined }));
            settle();
          }
        }
      }
      // A stream that ended without "done" was cut off.
      patch(id, (m) => (m.status === "streaming" ? { ...m, status: "error", content: m.content || "I couldn't answer that. Please try again." } : m));
    } catch {
      if (controller.signal.aborted) patch(id, (m) => (m.status === "streaming" ? { ...m, status: "stopped", content: m.content || "Reply stopped." } : m));
      else patch(id, (m) => (m.status === "streaming" ? { ...m, status: "error", content: m.content || "I couldn't answer that just now. Please try again in a moment.", handoff: true } : m));
    } finally {
      settle();
    }
  }

  function send(text: string) {
    const question = text.trim().slice(0, MAX_CHARS) || (photo ? IMAGE_ONLY : "");
    if (!question || busy) return;
    const image = photo ?? undefined;
    setDraft("");
    setPhoto(null);
    setPhotoNote("");
    setView("chat");
    void ask([...messages, { id: newId(), role: "user", content: question, ...(image ? { image: image.dataUrl } : {}) }], image);
  }

  // A question asked by a page button: openChat("…"). Waits if a reply is still being written.
  useEffect(() => {
    if (!ready || busy || !asked || asked.n <= handled.current) return;
    handled.current = asked.n;
    send(asked.question);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per question; send() reads the current chat
  }, [ready, asked, busy]);

  function retry() {
    const at = messages.map((m) => m.role).lastIndexOf("user");
    if (at < 0) return;
    const image = messages[at].image;
    void ask(messages.slice(0, at + 1), image ? photoFromDataUrl(image) : undefined);
  }

  function switchTo(next: Chat | null) {
    if (next?.id !== chat.id) {
      endChat();
      if (busy) {
        // Leaving mid-answer: keep what was written so far.
        abortRef.current?.abort();
        abortRef.current = null;
        setBusy(false);
        const kept = messages.map((m) => (m.status === "streaming" ? { ...m, status: "stopped" as const, content: m.content || "Reply stopped." } : m));
        save(upsertChat(storeRef.current, chat.id, kept, chat.serverId));
      }
      const opened = next?.messages ?? [];
      savedMessages.current = opened;
      setChat(next ? { id: next.id, serverId: next.serverId } : { id: newId() });
      setMessages(opened);
      setDraft("");
      setPhoto(null);
      setPhotoNote("");
      setWantsSameer(false);
    }
    setView("chat");
    follow.current = true;
    setAtBottom(true);
  }

  function remove(id: string) {
    if (id === chat.id) switchTo(null);
    setView("history");
    save(removeChat(storeRef.current, id));
  }

  function vote(m: Msg, v: Vote) {
    const next = m.vote === v ? undefined : v;
    patch(m.id, (x) => ({ ...x, vote: next }));
    if (!chat.serverId || !m.serverId) return;
    void fetch("/api/chat/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chatId: chat.serverId, messageId: m.serverId, vote: next ?? null }),
    }).catch(() => {});
  }

  async function copy(m: Msg) {
    try {
      await navigator.clipboard.writeText(plain(m.content));
      setCopied(m.id);
      window.setTimeout(() => setCopied((c) => (c === m.id ? null : c)), 1600);
    } catch {
      /* Clipboard blocked. */
    }
  }

  function download() {
    const footer = pc ? "The signed agreement is what counts." : "Prices and terms are confirmed in writing.";
    const url = URL.createObjectURL(new Blob([transcript(messages, name, siteConfig.url, footer)], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `jadeed-ai-chat-${new Date().toISOString().slice(0, 10)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function pick(file: File | null | undefined) {
    if (!file) return;
    setPhotoNote("");
    try {
      setPhoto(await shrinkImage(file));
      inputRef.current?.focus();
    } catch (error) {
      setPhotoNote(error instanceof Error ? error.message : "That image couldn't be added.");
    }
  }

  if (!open) return null;

  const pastChats = store.chats.filter((c) => questionCount(c) > 0);
  const lastQuestion = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";
  const settled = hasQuestion && !busy && last?.role === "assistant" && last.status !== "stopped";

  return (
    <>
      <button type="button" aria-label="Close the chat" tabIndex={-1} onClick={close} className="fixed inset-0 z-[70] bg-[#0b1f10]/30 md:hidden" />
      <section
        role="dialog"
        aria-labelledby="jadeed-chat-title"
        onDragOver={(e) => {
          if (pc || view !== "chat" || !e.dataTransfer.types.includes("Files")) return;
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(e) => {
          if (!dragging) return;
          e.preventDefault();
          setDragging(false);
          void pick(e.dataTransfer.files?.[0]);
        }}
        className="jai-sheet fixed inset-x-0 bottom-0 z-[71] flex h-[92dvh] flex-col overflow-hidden rounded-t-[28px] bg-[#ffffff] pb-[env(safe-area-inset-bottom)] text-[#0b1f10] print:hidden md:inset-x-auto md:bottom-4 md:right-4 md:top-4 md:h-auto md:w-[440px] md:rounded-[28px] md:border md:border-[#e3e7dc] md:pb-0"
      >
        <span aria-hidden="true" className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-[#0b1f10]/15 md:hidden" />
        <header className="flex shrink-0 items-center gap-1 border-b border-[#e3e7dc] px-4 py-3 md:px-5">
          {view === "history" ? <RoundButton label="Back to the chat" icon={ChevronLeftIcon} onClick={() => setView("chat")} /> : <Mark size="md" />}
          <div className="ml-2 min-w-0 flex-1">
            <h2 id="jadeed-chat-title" className="truncate text-[17px] font-medium leading-tight">
              {view === "history" ? "Earlier chats" : name}
            </h2>
            <p className="mt-1 flex items-center gap-2 pl-0.5 text-[14px] leading-tight text-[#5a6156]">
              {view === "history" ? (
                "Listed in this browser"
              ) : (
                <>
                  <span aria-hidden="true" className="jai-online h-2 w-2 shrink-0 rounded-full bg-[#2e7d3c]" />
                  <span className="truncate">{pc ? pc.subtitle : "Online · AI assistant"}</span>
                </>
              )}
            </p>
          </div>
          {view === "chat" && <RoundButton label="Earlier chats" icon={ClockIcon} onClick={() => setView("history")} />}
          {(hasQuestion || view === "history") && <RoundButton label="New chat" icon={PlusIcon} onClick={() => switchTo(null)} />}
          <RoundButton label="Close the chat" icon={CloseIcon} onClick={close} />
        </header>

        {view === "history" ? (
          <div className="custom-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 py-4 md:px-5">
            {hasQuestion && (
              <button type="button" onClick={download} className="mb-4 flex min-h-14 w-full items-center gap-3 rounded-[14px] border border-[#e3e7dc] px-4 text-left text-base transition-colors hover:border-[#2e7d3c]">
                <Tile icon={DownloadIcon} />
                Download the open chat
              </button>
            )}
            {pastChats.length ? (
              <ul className="divide-y divide-[#e3e7dc] border-y border-[#e3e7dc]">
                {pastChats.map((c) => (
                  <li key={c.id} className="flex items-center">
                    <button type="button" onClick={() => switchTo(c)} className="flex min-h-16 min-w-0 flex-1 items-center gap-3 py-3 pr-2 text-left">
                      <Tile icon={ChatIcon} />
                      <span className="min-w-0">
                        <span className="block truncate text-base">{c.title}</span>
                        <span className="block text-[14px] text-[#5a6156]">
                          {formatWhen(c.updatedAt)} · {questionCount(c)} {questionCount(c) === 1 ? "question" : "questions"}
                          {c.id === chat.id ? " · open now" : ""}
                        </span>
                      </span>
                    </button>
                    <RoundButton label={`Delete “${c.title}” from this browser`} icon={TrashIcon} onClick={() => remove(c.id)} />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="pt-2 text-base text-[#4a544a]">No earlier chats in this browser yet.</p>
            )}
            <p className="mt-5 text-[14px] leading-relaxed text-[#5a6156]">
              Deleting a chat removes it from this browser. The team&apos;s copy is kept for 24 months so we can follow up and improve answers; screenshots are never saved.
            </p>
          </div>
        ) : (
          <div
            ref={threadRef}
            onScroll={(e) => {
              const el = e.currentTarget;
              const left = el.scrollHeight - el.scrollTop - el.clientHeight;
              if (el.scrollTop < lastTop.current - 1 && left > 4) follow.current = false;
              else if (left <= 4) follow.current = true;
              lastTop.current = el.scrollTop;
              setAtBottom(left < 80);
            }}
            className="custom-scrollbar flex-1 overflow-y-auto overscroll-contain px-4 py-5 md:px-5"
            aria-live="polite"
            aria-busy={busy}
          >
            {!hasQuestion ? (
              <div className="jai-enter pt-3">
                <span aria-hidden="true" className="jai-orb jai-mark relative grid h-14 w-14 place-items-center rounded-[18px]">
                  <span className="jai-spark">
                    <HugeiconsIcon icon={SparklesIcon} size={28} />
                  </span>
                </span>
                <h3 className="mt-5 text-[26px] font-normal leading-[1.15] tracking-[-0.01em]">
                  Hi there, <span className="block text-[#2e7d3c]">how can we help?</span>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#4a544a]">{pc ? pc.greeting : GREETING}</p>
                <p className="mt-6 text-[14px] text-[#5a6156]">Popular questions</p>
                <ul className="mt-2 divide-y divide-[#e3e7dc] border-y border-[#e3e7dc]">
                  {(pc ? pc.suggested : promptsFor(pathname)).map((q) => (
                    <PromptRow key={q} icon={iconFor(q)} onClick={() => send(q)}>
                      {q}
                    </PromptRow>
                  ))}
                  {!pc && (
                    <PromptRow icon={Camera} onClick={() => fileRef.current?.click()}>
                      Send a screenshot of your website
                    </PromptRow>
                  )}
                </ul>
              </div>
            ) : (
              <div className="space-y-6">
                {messages.map((m) => {
                  if (m.role === "user")
                    return (
                      <div key={m.id} className="jai-enter flex flex-col items-end gap-1.5">
                        {m.image ? (
                          // eslint-disable-next-line @next/next/no-img-element -- a local data URL; nothing to optimise
                          <img src={m.image} alt="Screenshot you sent" className="max-h-56 max-w-[70%] rounded-[20px] rounded-br-[6px] border border-[#e3e7dc] object-cover" />
                        ) : m.photo ? (
                          <span className="rounded-full bg-[#f4f6ef] px-3 py-1.5 text-[14px] text-[#5a6156]">Screenshot sent (not saved)</span>
                        ) : null}
                        <p className="max-w-[85%] whitespace-pre-wrap break-words rounded-[20px] rounded-br-[6px] bg-[#143c1f] px-4 py-2.5 text-base leading-relaxed text-[#f4f7ee]">{m.content}</p>
                      </div>
                    );
                  if (m.status === "streaming" && !m.content) return null;
                  const failed = m.status === "error" || m.status === "stopped";
                  return (
                    <div key={m.id} className="jai-enter flex gap-3">
                      <Mark size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className={cn("break-words text-base leading-relaxed", failed && "text-[#4a544a]")}>
                          <ChatText text={m.content} onNavigate={onNavigate} caret={m.status === "streaming"} />
                        </div>
                        {!!m.sources?.length && (
                          <p className="mt-3 flex flex-wrap items-center gap-x-3 text-[14px] text-[#5a6156]">
                            From
                            {m.sources.map((s) => (
                              <Link key={`${s.path}-${s.title}`} href={s.path} onClick={onNavigate} className="inline-flex min-h-11 items-center text-[#1f5a2c] underline decoration-[#2e7d3c]/40 underline-offset-[3px] hover:decoration-[#1f5a2c]">
                                {s.title}
                              </Link>
                            ))}
                          </p>
                        )}
                        {failed && m.id === last?.id && !busy && (
                          <button type="button" onClick={retry} className={cn(secondary, "mt-3")}>
                            <HugeiconsIcon icon={LoaderIcon} size={18} />
                            Try again
                          </button>
                        )}
                        {!m.status && (
                          <div className="-ml-3 mt-1 flex text-[#5a6156]">
                            <RoundButton label={copied === m.id ? "Copied" : "Copy this answer"} icon={copied === m.id ? CheckIcon : CopyIcon} size={18} onClick={() => void copy(m)} />
                            <RoundButton label="Helpful" icon={ThumbUpIcon} size={18} pressed={m.vote === "up"} onClick={() => vote(m, "up")} />
                            <RoundButton label="Not helpful" icon={ThumbDownIcon} size={18} pressed={m.vote === "down"} onClick={() => vote(m, "down")} />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {waiting && (
                  <div className="flex items-center gap-3" role="status">
                    <Mark size="sm" thinking />
                    <span className="jai-shimmer text-base">{slow ? "Still working on your answer…" : "Thinking…"}</span>
                  </div>
                )}

                {settled && last && (
                  <div className="jai-enter space-y-4 pl-11">
                    {!!last.chips?.length && (
                      <div className="flex flex-wrap gap-2">
                        {last.chips.map((c) => (
                          <button key={c} type="button" onClick={() => send(c)} className="inline-flex min-h-11 items-center rounded-full border border-[#2e7d3c]/25 bg-[#f4f6ef] px-4 py-2 text-left text-[15px] leading-snug text-[#143c1f] transition-colors hover:border-[#2e7d3c]">
                            {c}
                          </button>
                        ))}
                      </div>
                    )}
                    {last.handoff || wantsSameer ? (
                      <Handoff key={last.id} question={lastQuestion} page={pathname} />
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {!pc && (
                          <Link href="/contact" onClick={close} className="inline-flex min-h-11 items-center rounded-[10px] bg-[#a6e22e] px-4 text-[15px] font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420]">
                            {cta.fit}
                          </Link>
                        )}
                        <button type="button" onClick={() => setWantsSameer(true)} className={secondary}>
                          Ask Sameer
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {view === "chat" && hasQuestion && !atBottom && (
          <button type="button" onClick={() => { follow.current = true; threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight }); }} className="absolute bottom-36 left-1/2 inline-flex h-11 -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#143c1f] px-4 text-[14px] text-[#f4f7ee]">
            <HugeiconsIcon icon={ArrowDownIcon} size={16} />
            Latest
          </button>
        )}

        {dragging && (
          <div className="pointer-events-none absolute inset-3 flex flex-col items-center justify-center gap-3 rounded-[20px] border-2 border-dashed border-[#2e7d3c] bg-[#f4f6ef]/95 text-base">
            <HugeiconsIcon icon={Camera} size={28} className="text-[#2e7d3c]" />
            Drop the screenshot to add it
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(draft);
          }}
          className={cn("shrink-0 px-3 pb-3 pt-2 md:px-4 md:pb-4", view === "history" && "hidden")}
        >
          {photo && (
            <div className="relative mb-3 ml-2 inline-block">
              {/* eslint-disable-next-line @next/next/no-img-element -- a local data URL; nothing to optimise */}
              <img src={photo.dataUrl} alt="Screenshot to send" className="h-16 w-16 rounded-[14px] border border-[#e3e7dc] object-cover" />
              <button type="button" onClick={() => setPhoto(null)} aria-label="Remove the screenshot" className="absolute -right-3 -top-3 grid h-8 w-8 place-items-center rounded-full border border-[#e3e7dc] bg-[#ffffff]">
                <HugeiconsIcon icon={CloseIcon} size={14} />
              </button>
            </div>
          )}
          <div className="flex items-end gap-1 rounded-[24px] border border-[#858f80] bg-[#ffffff] p-1.5 transition-colors focus-within:border-[#2e7d3c]">
            {!pc && (
              <>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  tabIndex={-1}
                  aria-hidden="true"
                  onChange={(e) => {
                    void pick(e.target.files?.[0]);
                    e.target.value = "";
                  }}
                />
                <RoundButton label={photo ? "Choose a different screenshot" : "Add a screenshot"} icon={Camera} onClick={() => fileRef.current?.click()} />
              </>
            )}
            <textarea
              ref={inputRef}
              rows={1}
              value={draft}
              maxLength={MAX_CHARS}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(draft);
                }
              }}
              onPaste={(e) => {
                const file = pc ? null : [...e.clipboardData.files].find((f) => f.type.startsWith("image/"));
                if (!file) return;
                e.preventDefault();
                void pick(file);
              }}
              placeholder={pc ? pc.placeholder : photo ? "Add a note (optional)…" : "Ask about Jadeed…"}
              aria-label="Your question"
              className={cn("max-h-28 min-h-11 flex-1 resize-none bg-transparent py-2.5 pr-1 text-base leading-6 outline-none placeholder:text-[#5a6156] focus-visible:outline-none", pc ? "pl-3" : "pl-1")}
            />
            {busy ? (
              <button type="button" onClick={() => abortRef.current?.abort()} aria-label="Stop the reply" className="jai-stop relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#e6ecdc] text-[#143c1f]">
                <span aria-hidden="true" className="h-3.5 w-3.5 rounded-[4px] bg-current" />
              </button>
            ) : (
              <button type="submit" disabled={!draft.trim() && !photo} aria-label="Send" className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#a6e22e] text-[#0b1f10] transition-colors hover:bg-[#98d420] disabled:cursor-not-allowed disabled:bg-[#f4f6ef] disabled:text-[#5a6156]">
                <HugeiconsIcon icon={SendIcon} size={20} />
              </button>
            )}
          </div>
          {photoNote && (
            <p role="alert" className="mt-2 px-2 text-[14px] text-[#b42318]">
              {photoNote}
            </p>
          )}
          <p className="mt-2 px-2 text-center text-[14px] leading-snug text-[#5a6156]">
            AI can make mistakes. {pc ? "The signed agreement is what counts." : "Prices and terms are confirmed in writing."} Chats are kept for 24 months.{" "}
            <Link href="/privacy" onClick={onNavigate} className="text-[#0b1f10] underline underline-offset-2">
              Privacy
            </Link>
          </p>
        </form>
      </section>
    </>
  );
}

const secondary =
  "inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-[#c9d0c2] bg-[#ffffff] px-4 text-[15px] font-medium text-[#0b1f10] transition-colors hover:border-[#0b1f10]";

/* Jadeed AI's face: the launcher's forest tile with its sparkle. */
function Mark({ size, thinking = false }: { size: "sm" | "md"; thinking?: boolean }) {
  return (
    <span aria-hidden="true" className={cn("jai-mark grid shrink-0 place-items-center", size === "md" ? "h-10 w-10 rounded-[12px]" : "h-8 w-8 rounded-[10px]", thinking && "jai-think")}>
      <HugeiconsIcon icon={SparklesIcon} size={size === "md" ? 22 : 18} />
    </span>
  );
}

function Tile({ icon }: { icon: IconSvgElement }) {
  return (
    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[12px] bg-[#e6ecdc] text-[#2e7d3c]">
      <HugeiconsIcon icon={icon} size={18} />
    </span>
  );
}

function PromptRow({ icon, onClick, children }: { icon: IconSvgElement; onClick: () => void; children: ReactNode }) {
  return (
    <li>
      <button type="button" onClick={onClick} className="group flex min-h-14 w-full items-center gap-3 py-2.5 text-left text-base leading-snug">
        <Tile icon={icon} />
        <span className="min-w-0 flex-1">{children}</span>
        <HugeiconsIcon icon={ArrowRightIcon} size={18} className="text-[#5a6156] transition-transform group-hover:translate-x-0.5" />
      </button>
    </li>
  );
}

function RoundButton({ label, icon, onClick, size = 20, pressed }: { label: string; icon: IconSvgElement; onClick: () => void; size?: number; pressed?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-[#f4f6ef]", pressed && "bg-[#e6ecdc] text-[#1f5a2c] hover:bg-[#e6ecdc]")}
    >
      <HugeiconsIcon icon={icon} size={size} />
    </button>
  );
}

/* The human handoff, on the site: name and a way to reply. Sameer answers himself; no reply time is promised. */
function Handoff({ question, page }: { question: string; page: string }) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  if (state === "sent")
    return (
      <p role="status" className="flex items-center gap-2.5 rounded-[14px] bg-[#f4f6ef] p-4 text-[15px]">
        <HugeiconsIcon icon={CheckIcon} size={18} className="text-[#2e7d3c]" />
        Sent. Sameer reads every message himself.
      </p>
    );
  return (
    <form
      className="rounded-[14px] bg-[#f4f6ef] p-4"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!name.trim() || !contact.trim()) return;
        setState("sending");
        const res = await fetch("/api/lead", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ source: "ai-chat", name, contact, message: question, page }),
        }).catch(() => null);
        setState(res?.ok ? "sent" : "error");
      }}
    >
      <p className="text-base font-medium">Send this to Sameer</p>
      <p className="mt-1 text-[14px] leading-5 text-[#4a544a]">The founder answers himself.</p>
      <div className="mt-3 grid gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" aria-label="Your name" autoComplete="name" required maxLength={80} className="h-11 w-full rounded-[10px] border bg-[#ffffff] px-3.5 text-base" />
        <input value={contact} onChange={(e) => setContact(e.target.value)} placeholder="Email or phone" aria-label="Email or phone" required maxLength={120} className="h-11 w-full rounded-[10px] border bg-[#ffffff] px-3.5 text-base" />
      </div>
      <button type="submit" disabled={state === "sending"} className="mt-3 inline-flex min-h-11 items-center rounded-[10px] bg-[#a6e22e] px-5 text-[15px] font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420] disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send"}
      </button>
      {state === "error" && (
        <p role="alert" className="mt-2 text-[14px] text-[#b42318]">
          That didn&apos;t send. Please try again in a moment.
        </p>
      )}
    </form>
  );
}
