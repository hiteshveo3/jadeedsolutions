"use client";

import Link from "next/link";
import { useState, useTransition, type FormEvent } from "react";
import { inMemoryPersistence, setPersistence, signInWithEmailAndPassword, updatePassword } from "firebase/auth";
import { emailMePasswordLink, saveMyName, signOutEverywhere } from "@/app/app/(dash)/account-actions";
import { GoogleMark } from "@/components/system/GoogleMark";
import { Icon } from "@/components/system/Icon";
import { PageHeader } from "@/components/system/Page";
import { PasswordField } from "@/components/system/PasswordField";
import { Sheet } from "@/components/system/Sheet";
import { firebaseAuth } from "@/lib/firebase/client";
import { initials } from "@/lib/utils";
import { MIN_PASSWORD, authMessage, openSession } from "./authShared";

/* "Your account" (IHR Dream's profile screen): who you are on a receipt card, then the few things
   you can change, each in a small sheet. */

type Props = { base: string; name: string; email: string; role: string; business?: string; hasPassword: boolean; hasGoogle: boolean; since?: string; receipts: boolean };

export function AccountPanel({ base, name, email, role, business, hasPassword, hasGoogle, since, receipts }: Props) {
  const [open, setOpen] = useState<"" | "name" | "password" | "everywhere">("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const show = (which: typeof open) => {
    setNote("");
    setError("");
    setOpen(which);
  };
  const leave = () => window.location.assign(`${base}/login`);
  const signOut = () =>
    start(async () => {
      const done = await fetch("/api/auth/session", { method: "DELETE" }).then((r) => r.ok).catch(() => false);
      if (done) leave();
      else setError("Couldn't sign out. Check your connection and try again.");
    });

  return (
    <div className="mx-auto max-w-[680px]">
      <PageHeader title="Your account" />
      {note ? <p role="status" className="jd-say mb-4">{note}</p> : null}
      {error && !open ? <p role="alert" className="jd-say bad mb-4">{error}</p> : null}
      <div className="jd-stack">
        <section className="jd-card jd-receipt" aria-label="Your details">
          <div className="flex items-center gap-4">
            <span className="jd-avatar" aria-hidden="true">{initials(name)}</span>
            <div className="min-w-0">
              <h2 className="text-[19px] [overflow-wrap:anywhere]">{name}</h2>
              <p className="jd-note">{business ?? role}</p>
            </div>
          </div>
          <div className="jd-notch" aria-hidden="true"><span /></div>
          <div>
            <p className="jd-kv"><span>Email</span><span>{email}</span></p>
            {business ? <p className="jd-kv"><span>Access</span><span>{role}</span></p> : null}
            <p className="jd-kv">
              <span>You sign in with</span>
              <span className="inline-flex items-center gap-2">
                {hasGoogle ? <GoogleMark size={16} /> : null}
                {[hasGoogle ? "Google" : "", hasPassword ? "a password" : ""].filter(Boolean).join(" or ") || "—"}
              </span>
            </p>
            {since ? <p className="jd-kv"><span>Since</span><span>{since}</span></p> : null}
          </div>
        </section>

        <section className="jd-card jd-list" aria-label="Change something">
          <ul className="jd-rows">
            <li>
              <button type="button" className="jd-row slim" onClick={() => show("name")}>
                <Icon name="profile" className="lead" />
                <span className="g"><span>Change your name</span></span>
                <Icon name="chevronRight" size={18} className="end" />
              </button>
            </li>
            <li>
              {hasPassword ? (
                <button type="button" className="jd-row slim" onClick={() => show("password")}>
                  <Icon name="lock" className="lead" />
                  <span className="g"><span>Change your password</span></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </button>
              ) : (
                <button
                  type="button"
                  className="jd-row slim"
                  disabled={pending}
                  onClick={() => {
                    show("");
                    start(async () => {
                      const result = await emailMePasswordLink();
                      if (result.ok) setNote(result.note ?? "Sent.");
                      else setError(result.error);
                    });
                  }}
                >
                  <Icon name="lock" className="lead" />
                  <span className="g"><span>Add a password</span><small className="wrap">We email you a link to choose one</small></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </button>
              )}
            </li>
            {receipts ? (
              <li>
                <Link href={`${base}/applications`} prefetch={false} className="jd-row slim">
                  <Icon name="receipt" className="lead" />
                  <span className="g"><span>Application receipts</span></span>
                  <Icon name="chevronRight" size={18} className="end" />
                </Link>
              </li>
            ) : null}
          </ul>
        </section>

        <section className="jd-card jd-list" aria-label="Sign out">
          <ul className="jd-rows">
            <li>
              <button type="button" className="jd-row slim" disabled={pending} onClick={signOut}>
                <Icon name="logout" className="lead" />
                <span className="g"><span>Sign out</span></span>
              </button>
            </li>
            <li>
              <button type="button" className="jd-row slim" onClick={() => show("everywhere")}>
                <Icon name="monitor" className="lead" />
                <span className="g"><span>Sign out on every device</span></span>
                <Icon name="chevronRight" size={18} className="end" />
              </button>
            </li>
          </ul>
        </section>
      </div>

      {open === "name" ? <NameSheet name={name} onClose={() => show("")} onSaved={(text) => { show(""); setNote(text); }} /> : null}
      {open === "password" ? <PasswordSheet email={email} onClose={() => show("")} onSaved={() => { show(""); setNote("Your password is changed. Other devices have been signed out."); }} /> : null}
      {open === "everywhere" ? (
        <Sheet title="Sign out on every device?" onClose={() => show("")} place="mid">
          <p className="jd-note">You’ll be signed out here too, and can sign straight back in.</p>
          {error ? <p role="alert" className="jd-say bad mt-3">{error}</p> : null}
          <div className="jd-btns mt-5">
            <button type="button" className="jd-btn grey" onClick={() => show("")}>Stay signed in</button>
            <button
              type="button"
              className="jd-btn"
              disabled={pending}
              onClick={() =>
                start(async () => {
                  const result = await signOutEverywhere();
                  if (result.ok) leave();
                  else setError(result.error);
                })
              }
            >
              {pending ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </Sheet>
      ) : null}
    </div>
  );
}

function NameSheet({ name, onClose, onSaved }: { name: string; onClose: () => void; onSaved: (note: string) => void }) {
  const [value, setValue] = useState(name);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  return (
    <Sheet title="Your name" onClose={onClose} place="mid">
      <form
        className="jd-stack"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          setError("");
          start(async () => {
            const result = await saveMyName(value);
            if (result.ok) onSaved(result.note ?? "Saved.");
            else setError(result.error);
          });
        }}
      >
        <div className="jd-f">
          <label htmlFor="my-name">Shown on your messages and in the menu</label>
          <input id="my-name" value={value} maxLength={80} autoComplete="name" onChange={(event) => setValue(event.target.value)} aria-invalid={Boolean(error) || undefined} />
        </div>
        {error ? <p role="alert" className="jd-say bad">{error}</p> : null}
        <button type="submit" className="jd-btn l" disabled={pending || !value.trim() || value.trim() === name}>{pending ? "Saving…" : "Save"}</button>
      </form>
    </Sheet>
  );
}

function PasswordSheet({ email, onClose, onSaved }: { email: string; onClose: () => void; onSaved: () => void }) {
  const [current, setCurrent] = useState("");
  const [fresh, setFresh] = useState("");
  const [bad, setBad] = useState<"" | "current" | "fresh">("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const stop = (where: "current" | "fresh", text: string) => {
      setBad(where);
      setError(text);
    };
    if (!current) return stop("current", "Enter the password you use now.");
    if (fresh.length < MIN_PASSWORD) return stop("fresh", `Use at least ${MIN_PASSWORD} characters.`);
    if (fresh === current) return stop("fresh", "Choose a different password from the one you use now.");
    setBusy(true);
    setBad("");
    setError("");
    try {
      const auth = firebaseAuth();
      await setPersistence(auth, inMemoryPersistence);
      const { user } = await signInWithEmailAndPassword(auth, email, current);
      // Changing it ends every other session; this one gets a new cookie straight away.
      await updatePassword(user, fresh);
      await openSession(user, true);
      onSaved();
    } catch (cause) {
      const wrong = /invalid-(login-)?credential|wrong-password/.test((cause as { code?: string }).code ?? "");
      stop(wrong ? "current" : "fresh", wrong ? "That isn't the password you use now." : authMessage(cause));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Sheet title="Change your password" onClose={onClose} place="mid">
      <form className="jd-stack" onSubmit={submit} noValidate>
        <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
        <PasswordField id="pw-now" label="Password now" value={current} onChange={setCurrent} invalid={bad === "current"} />
        <PasswordField id="pw-new" label="New password" value={fresh} onChange={setFresh} fresh invalid={bad === "fresh"} />
        {error ? <p role="alert" className="jd-say bad">{error}</p> : null}
        <button type="submit" className="jd-btn l" disabled={busy}>{busy ? "Saving…" : "Save new password"}</button>
      </form>
    </Sheet>
  );
}
