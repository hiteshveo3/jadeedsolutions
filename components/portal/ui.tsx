"use client";

import { useRef, useState } from "react";
import { Icon } from "@/components/system/Icon";
import { secondaryButton } from "@/components/system/ui";
import type { FileRef } from "@/lib/system/types";
import { cn } from "@/lib/utils";

/* Shared pieces for the client portal and the team's client workspace (from Jadeed
   Marketing's components/portal/ui.tsx). */

export const fileSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/** A link that opens a stored file through the access-checked /api/files route. */
export function FileLink({ file, className }: { file: FileRef; className?: string }) {
  return (
    <a
      href={`/api/files/${file.id}`}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex min-h-11 max-w-full items-center gap-2 rounded-[12px] border border-[#cbdcb9] bg-[#ffffff] px-3 text-[14px] transition-colors hover:bg-[#eaf1df]", className)}
    >
      <Icon name={file.type.startsWith("image/") ? "eye" : "document"} size={18} className="text-[#2e7d3c]" />
      <span className="truncate">{file.name}</span>
      <span className="shrink-0 text-[#5a6156]">{fileSize(file.size)}</span>
    </a>
  );
}

/** Upload state for a form: pick files, they upload straight away, and the refs come back. */
export function useUploads(purpose: "message" | "update" | "payment" | "proposal", clientId?: string) {
  const [files, setFiles] = useState<FileRef[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const upload = async (list: FileList | File[] | null) => {
    if (!list || !list.length) return;
    setBusy(true);
    setError("");
    for (const file of Array.from(list).slice(0, 10)) {
      const body = new FormData();
      body.set("file", file);
      body.set("purpose", purpose);
      if (clientId) body.set("clientId", clientId);
      try {
        const response = await fetch("/api/files", { method: "POST", body });
        const json = (await response.json()) as { file?: FileRef; error?: string };
        if (!response.ok || !json.file) setError(json.error ?? "That file couldn't be uploaded.");
        else setFiles((current) => [...current, json.file!]);
      } catch {
        setError("The upload failed. Check your connection and try again.");
      }
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  };

  const picker = (
    <input
      ref={input}
      type="file"
      multiple={purpose !== "payment"}
      accept={purpose === "payment" ? "image/*,application/pdf" : "image/*,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.csv,.txt"}
      className="sr-only"
      tabIndex={-1}
      onChange={(event) => void upload(event.target.files)}
    />
  );

  return {
    files,
    busy,
    error,
    upload,
    clear: () => setFiles([]),
    remove: (id: string) => setFiles((current) => current.filter((file) => file.id !== id)),
    open: () => input.current?.click(),
    picker,
  };
}

/** A file that's been picked, with a cross to take it off again. */
export function PickedFile({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <span className="inline-flex max-w-full items-center rounded-[12px] bg-[#eaf1df] pl-3 text-[14px]">
      <span className="truncate">{name}</span>
      <button type="button" aria-label={`Remove ${name}`} onClick={onRemove} className="grid h-11 w-10 shrink-0 place-items-center text-[#5a6156] hover:text-[#0b1f10]">
        <Icon name="x" size={16} />
      </button>
    </span>
  );
}

/** The "Attach" button plus chips for what's attached. */
export function Attachments({ uploads, label = "Attach a file" }: { uploads: ReturnType<typeof useUploads>; label?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {uploads.picker}
      <button type="button" onClick={uploads.open} disabled={uploads.busy} className={secondaryButton}>
        <Icon name="attach" size={16} />
        {uploads.busy ? "Uploading…" : label}
      </button>
      {uploads.files.map((file) => (
        <PickedFile key={file.id} name={file.name} onRemove={() => uploads.remove(file.id)} />
      ))}
      {uploads.error ? (
        <p role="alert" className="jd-err basis-full">
          {uploads.error}
        </p>
      ) : null}
    </div>
  );
}
