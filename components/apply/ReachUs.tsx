"use client";
/* Two small live touches for the contact details: copy the email address, and the time where we are. */
import { useEffect, useState } from "react";
import { Copy, TickCircle } from "iconsax-react";
import s from "./direct.module.css";

export function CopyEmail({ email, textId }: { email: string; textId?: string }) {
  const [state, setState] = useState<"loading" | "idle" | "copied" | "selected" | "manual">("loading");
  useEffect(() => setState("idle"), []);
  useEffect(() => {
    if (state !== "copied") return;
    const t = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(t);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      // The clipboard may be unavailable or blocked. Select just the address, even in a modal.
      const node = textId && document.getElementById(textId);
      const selection = window.getSelection();
      if (node && selection) {
        const range = document.createRange();
        range.selectNodeContents(node);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setState(selection?.toString() === email ? "selected" : "manual");
    }
  }

  if (state === "loading") return null;
  const done = state === "copied";
  const Icon = done ? TickCircle : Copy;
  return (
    <>
      <button type="button" onClick={copy} className={s.copy} aria-label={done ? "Email copied" : "Copy email address"} title="Copy email address">
        <Icon size={18} variant="Bold" color="currentColor" aria-hidden="true" />
        <span>{done ? "Copied" : "Copy"}</span>
      </button>
      <span role="status" className={state === "selected" || state === "manual" ? s.manual : s.srOnly}>
        {done && "Email copied."}
        {state === "selected" && "Email selected. Use your device’s Copy command."}
        {state === "manual" && "Select the email address above, then choose Copy."}
      </span>
    </>
  );
}

const officeTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Karachi", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function OurTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let timer: number;
    const update = () => {
      window.clearTimeout(timer);
      const current = new Date();
      setNow(current);
      timer = window.setTimeout(update, 60_000 - current.valueOf() % 60_000);
    };
    update();
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  if (!now) return <span className={s.localTime}>Pakistan Standard Time (UTC+5)</span>;
  const parts = officeTime.formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value;
  const hour = Number(part("hour"));
  const open = hour >= 9 && hour < 18 && !["Sat", "Sun"].includes(part("weekday") ?? "");
  return (
    <span className={s.localTime}>
      <time dateTime={now.toISOString()}>{officeTime.format(now)} in Pakistan</time>
      <span className={s.availability} data-open={open}>{open ? "Within office hours" : "Outside office hours"}</span>
    </span>
  );
}
