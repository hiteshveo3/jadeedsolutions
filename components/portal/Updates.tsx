"use client";

import { useState, useTransition } from "react";
import { postUpdate } from "@/app/app/(dash)/portal-actions";
import { Icon } from "@/components/system/Icon";
import { Notice, RichText, Select, field, primaryButton } from "@/components/system/ui";
import type { WorkUpdate } from "@/lib/system/types";
import { cn } from "@/lib/utils";
import { Attachments, FileLink, useUploads } from "./ui";

/* Work updates and reports (from Jadeed Marketing): written by the team, never by AI, read by
   the client in "Updates". Design Lab idea 098 B: every update in three plain parts — what we
   did, why, what's next — so an owner understands it in twenty seconds. */

const AREAS = ["SEO", "Website", "Google Business Profile", "Ads", "Reviews", "App", "Reporting", "Other"];
const day = (iso: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));

export function UpdateComposer({ clientId }: { clientId: string }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [why, setWhy] = useState("");
  const [next, setNext] = useState("");
  const [area, setArea] = useState("SEO");
  const [kind, setKind] = useState<"update" | "report">("update");
  const [notice, setNotice] = useState("");
  const [pending, start] = useTransition();
  const uploads = useUploads("update", clientId);
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setNotice("");
        start(async () => {
          const result = await postUpdate(clientId, { title, body, why, next, area, kind, attachments: uploads.files });
          if (result.ok) {
            setTitle("");
            setBody("");
            setWhy("");
            setNext("");
            uploads.clear();
            setNotice("Posted. The client gets an email.");
          } else setNotice(result.error);
        });
      }}
      className="space-y-3"
    >
      <div className="flex flex-wrap items-center gap-2">
        <div role="group" aria-label="Type" className="jd-seg min-w-[260px] flex-1 sm:flex-none">
          {(["update", "report"] as const).map((value) => (
            <button key={value} type="button" aria-pressed={kind === value} onClick={() => setKind(value)}>{value === "update" ? "Work update" : "Monthly report"}</button>
          ))}
        </div>
        <Select label="Area" hideLabel value={area} options={AREAS.map((a) => ({ value: a, label: a }))} onChange={setArea} className="w-52" />
      </div>
      <label className="sr-only" htmlFor="update-title">
        Title
      </label>
      <input id="update-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={140} placeholder="e.g. Two new area pages are live" className={field} />
      <div className="grid gap-3 lg:grid-cols-3">
        <label className="block text-sm text-[#4a544a]">
          What we did
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={4} maxLength={8000} placeholder="Built pages for Bromley and Sutton." className={cn(field, "mt-1.5")} />
        </label>
        <label className="block text-sm text-[#4a544a]">
          Why
          <textarea value={why} onChange={(e) => setWhy(e.target.value)} rows={4} maxLength={2000} placeholder="People search by area, and you had no page for either." className={cn(field, "mt-1.5")} />
        </label>
        <label className="block text-sm text-[#4a544a]">
          What&apos;s next
          <textarea value={next} onChange={(e) => setNext(e.target.value)} rows={4} maxLength={2000} placeholder="Add photos from local jobs there." className={cn(field, "mt-1.5")} />
        </label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Attachments uploads={uploads} />
        <button type="submit" disabled={pending || uploads.busy || title.trim().length < 3 || body.trim().length < 10} className={primaryButton}>
          <Icon name="send" size={16} />
          {pending ? "Posting…" : "Post to the client"}
        </button>
      </div>
      <p className="jd-note">Plain words, written by you. Jadeed AI never writes client updates.</p>
      <Notice text={notice} tone={notice.startsWith("Posted") ? "good" : "neutral"} />
    </form>
  );
}

function Parts({ update }: { update: WorkUpdate }) {
  const parts = [
    ["What we did", update.body],
    ["Why", update.why],
    ["What’s next", update.next],
  ].filter((part): part is [string, string] => Boolean(part[1]));
  return (
    <>
      <ol className="jd-flow">
        {parts.map(([heading, text], index) => (
          <li key={heading} data-s={heading === "What we did" ? "done" : undefined}>
            <i>{heading === "What we did" ? <Icon name="check" size={14} /> : index + 1}</i>
            <div>
              <h3>{heading}</h3>
              <RichText text={text} allowExternal className="mt-1 max-w-[68ch] text-[15px] leading-relaxed text-[#4a544a]" />
            </div>
          </li>
        ))}
      </ol>
      {update.attachments?.length ? (
        <div className="mt-5 flex flex-wrap gap-2">{update.attachments.map((file) => <FileLink key={file.id} file={file} />)}</div>
      ) : null}
    </>
  );
}

const meta = (update: WorkUpdate) => [update.area, update.kind === "report" ? "Monthly report" : null, update.createdByName].filter(Boolean).join(" · ");

/** The newest update in full, as three steps; earlier ones open in place. */
export function UpdateList({ updates, empty }: { updates: WorkUpdate[]; empty: string }) {
  const [open, setOpen] = useState<string | null>(null);
  if (!updates.length) return <p className="jd-card jd-empty !px-5">{empty}</p>;
  const [latest, ...earlier] = updates;
  return (
    <div className="jd-stack">
      <article className="jd-card jd-pad">
        <p className="jd-meta"><span className="g">{meta(latest)}</span><time dateTime={latest.createdAt}>{day(latest.createdAt)}</time></p>
        <h2 className="mb-5 mt-1 text-[20px] !leading-snug lg:text-[22px]">{latest.title}</h2>
        <Parts update={latest} />
      </article>
      {earlier.length ? (
        <section className="jd-card jd-list" aria-label="Earlier updates">
          <ul className="jd-rows">
            {earlier.map((update) => {
              const isOpen = open === update.id;
              return (
                <li key={update.id}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : update.id)} className="jd-row">
                    <span className="g"><span className="wrap">{update.title}</span><small>{meta(update)}</small></span>
                    <time dateTime={update.createdAt}>{day(update.createdAt)}</time>
                    <Icon name="chevronDown" size={18} className={cn("end transition-transform", isOpen && "rotate-180")} />
                  </button>
                  {isOpen ? <div className="pb-5 pt-2"><Parts update={update} /></div> : null}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
