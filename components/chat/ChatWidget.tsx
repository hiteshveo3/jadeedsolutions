"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { MagicStar } from "iconsax-react";
import { proposalChat } from "@/lib/ai/proposals/chat-config";
import "./chat.css";

/* Jadeed AI's launcher: the only part of the chat every page pays for. The panel (ChatPanel)
   loads the first time someone hovers, focuses or taps it, or when a page calls openChat().
   - desktop: a round forest button bottom-right with a turning halo, a twinkling sparkle and an
     "AI" tag, after the AFS Removals assistant (owner, 19 Dec 2026); it opens out on hover;
   - phones: a bar with two actions — the written assessment and the assistant — that slides
     up once the visitor is past the first screen. */

export type OpenChatDetail = { question?: string };
/** A question handed to the panel; `n` goes up each time so the same one can be asked again. */
export type Asked = { question: string; n: number };

const loadPanel = () => import("./ChatPanel");
const ChatPanel = dynamic(() => loadPanel().then((m) => m.ChatPanel), { ssr: false });
const preload = () => void loadPanel();

/** Opens the chat from anywhere: openChat() or openChat("Is my area open?"). */
export function openChat(question?: string) {
  window.dispatchEvent(new CustomEvent<OpenChatDetail>("open-jadeed-chat", { detail: { question } }));
}

export function ChatWidget() {
  const pathname = usePathname() ?? "/";
  // On a client proposal page the assistant answers only from that proposal.
  const pc = proposalChat(pathname);
  const scope = pc ? pathname : "site";
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState(false);
  const [asked, setAsked] = useState<Asked | null>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  // Go Independent (5% track) has its own phone bar and no assistant: Jadeed AI answers from the
  // standard 10% model, which would contradict that page. Proposals carry their own terms (only
  // those with a proposal assistant show the chat); the design lab has its own bar.
  const hidden = pathname === "/go-independent" || pathname.startsWith("/design-lab") || (pathname.startsWith("/proposal") && !pc);

  const show = useCallback(() => {
    setUsed(true);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setAsked(null);
    window.setTimeout(() => launcherRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const question = (e as CustomEvent<OpenChatDetail | undefined>).detail?.question;
      show();
      if (question) setAsked({ question, n: Date.now() });
    };
    window.addEventListener("open-jadeed-chat", onOpen);
    return () => window.removeEventListener("open-jadeed-chat", onOpen);
  }, [show]);

  /* Phones and tablets: the button steps aside while the reader scrolls down, so it covers nothing,
     and comes back on scrolling up or at the top. */
  useEffect(() => {
    if (hidden) return;
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      document.body.classList.toggle("jai-away", y > last && y > 200);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); document.body.classList.remove("jai-away"); };
  }, [hidden]);

  if (hidden) return null;

  const label = pc ? pc.launcher : "Ask Jadeed AI";
  const opener = { type: "button", onClick: show, onPointerEnter: preload, onFocus: preload, "aria-haspopup": "dialog" } as const;

  return (
    <>
      {used && <ChatPanel key={scope} scope={scope} pc={pc} open={open} asked={asked} onClose={close} />}

      {!open && (
        <div className="jai-fab-wrap print:hidden">
          <button ref={launcherRef} {...opener} aria-label={label} className="jai-fab jai-mark inline-flex">
            <span aria-hidden="true" className="jai-spark">
              <MagicStar size={26} color="currentColor" variant="Linear" />
            </span>
            <span className="jai-fab-label">{label}</span>
            <span aria-hidden="true" className="jai-fab-chip">AI</span>
          </button>
        </div>
      )}

    </>
  );
}
