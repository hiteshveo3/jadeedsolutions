"use client";

import { Fragment, useEffect, useRef, useState, useTransition } from "react";
import { markThreadRead, sendMessage } from "@/app/app/(dash)/portal-actions";
import { Icon } from "@/components/system/Icon";
import type { ClientMessage } from "@/lib/system/types";
import { cn, initials } from "@/lib/utils";
import { FileLink, PickedFile, useUploads } from "./ui";

/* One message thread per client, replacing WhatsApp (from Jadeed Marketing; Design Lab idea
   096 A). On phones it looks and works like a WhatsApp chat (owner, 5 Oct 2026): no card,
   full width, day labels, the time inside each bubble, and the composer pinned at the bottom
   with attach, a growing text box and send. On bigger screens it sits in a card.
   Opening it marks it read and cancels the waiting email for this side. */

const time = (iso: string) => new Intl.DateTimeFormat("en-GB", { hour: "numeric", minute: "2-digit", hour12: true }).format(new Date(iso));
const dayKey = (iso: string) => new Date(iso).toDateString();
function dayLabel(iso: string) {
  const date = new Date(iso);
  const today = new Date();
  const yesterday = new Date(Date.now() - 86_400_000);
  if (date.toDateString() === today.toDateString()) return "Today";
  if (date.toDateString() === yesterday.toDateString()) return "Yesterday";
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", ...(date.getFullYear() !== today.getFullYear() ? { year: "numeric" } : {}) }).format(date);
}

export function MessageThread({
  messages,
  side,
  clientId,
  otherName,
  subtitle,
  layout = "page",
}: {
  messages: ClientMessage[];
  side: "team" | "client";
  /** Required for the team; clients are scoped by their login. */
  clientId?: string;
  otherName: string;
  subtitle?: string;
  /** "page": the screen is the chat (client Messages). "embedded": inside a client's workspace tab. */
  layout?: "page" | "embedded";
}) {
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const uploads = useUploads("message", clientId);
  const scroller = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    void markThreadRead(clientId);
  }, [clientId, messages.length]);

  useEffect(() => {
    const box = scroller.current;
    if (box) box.scrollTop = box.scrollHeight;
  }, [messages.length]);

  /* The text box grows with what's typed, up to about five lines (like WhatsApp). */
  const grow = () => {
    const el = input.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 132)}px`;
    el.style.overflowY = el.scrollHeight > 132 ? "auto" : "hidden";
  };
  useEffect(grow, [body]);

  const send = () => {
    if ((!body.trim() && !uploads.files.length) || pending) return;
    setError("");
    start(async () => {
      const result = await sendMessage(clientId, { body, attachments: uploads.files });
      if (result.ok) {
        setBody("");
        uploads.clear();
      } else setError(result.error);
    });
  };

  let lastDay = "";

  return (
    <section className={cn("jd-thread", layout === "page" && "page")} aria-label={`Messages with ${otherName}`}>
      <header>
        <span className="jd-tile !rounded-full" aria-hidden="true">{initials(otherName)}</span>
        <div className="min-w-0">
          <p className="truncate">{otherName}</p>
          <small className="block truncate">{subtitle ?? (side === "client" ? "Sameer and the team reply here" : "One thread with this client")}</small>
        </div>
      </header>

      <div ref={scroller} className="log" tabIndex={0} role="log" aria-label="Conversation">
        {messages.length ? (
          messages.map((message) => {
            const mine = message.from === side;
            const key = dayKey(message.createdAt);
            const showDay = key !== lastDay;
            lastDay = key;
            const who = mine ? null : message.byName || (message.from === "team" ? "Jadeed" : otherName);
            return (
              <Fragment key={message.id}>
                {showDay ? <p className="day">{dayLabel(message.createdAt)}</p> : null}
                <div className={cn("jd-bub whitespace-pre-wrap", mine ? "me" : "self-start")}>
                  {message.viaAi ? (
                    <span className="who"><Icon name="sparkles" size={14} />Passed on by Jadeed AI</span>
                  ) : who ? (
                    <span className="who">{who}</span>
                  ) : null}
                  {message.body}
                  {message.attachments?.length ? (
                    <span className="mt-2 flex flex-wrap gap-1.5">
                      {message.attachments.map((file) => <FileLink key={file.id} file={file} />)}
                    </span>
                  ) : null}
                  <time className="at" dateTime={message.createdAt} suppressHydrationWarning>{time(message.createdAt)}</time>
                </div>
              </Fragment>
            );
          })
        ) : (
          <p className="jd-empty m-auto">No messages yet. Write the first one below.</p>
        )}
      </div>

      <form onSubmit={(event) => { event.preventDefault(); send(); }}>
        {uploads.files.length || uploads.error ? (
          <div className="mb-2 flex flex-wrap gap-1.5">
            {uploads.files.map((file) => <PickedFile key={file.id} name={file.name} onRemove={() => uploads.remove(file.id)} />)}
            {uploads.error ? <p role="alert" className="jd-err basis-full">{uploads.error}</p> : null}
          </div>
        ) : null}
        <div className="jd-write">
          {uploads.picker}
          <button type="button" onClick={uploads.open} disabled={uploads.busy} aria-label={uploads.busy ? "Uploading…" : "Attach a file"}>
            <Icon name={uploads.busy ? "clock" : "attach"} size={21} />
          </button>
          <label className="sr-only" htmlFor="message-body">Message</label>
          <textarea
            id="message-body"
            ref={input}
            value={body}
            onChange={(event) => setBody(event.target.value)}
            onKeyDown={(event) => {
              // Computers: Enter sends, Shift+Enter is a new line. Phones: Enter is a new line, like WhatsApp.
              if (event.key === "Enter" && !event.shiftKey && !window.matchMedia("(pointer: coarse)").matches) {
                event.preventDefault();
                send();
              }
            }}
            rows={1}
            maxLength={5000}
            placeholder="Message"
          />
          <button type="submit" disabled={pending || uploads.busy || (!body.trim() && !uploads.files.length)} aria-label="Send">
            <Icon name="send" size={20} />
          </button>
        </div>
        {error ? <p role="alert" className="jd-err mt-2">{error}</p> : null}
      </form>
    </section>
  );
}
