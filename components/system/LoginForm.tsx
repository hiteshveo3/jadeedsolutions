"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  GoogleAuthProvider,
  applyActionCode,
  confirmPasswordReset,
  createUserWithEmailAndPassword,
  inMemoryPersistence,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  updateProfile,
  verifyPasswordResetCode,
  type User,
} from "firebase/auth";
import { GoogleMark } from "@/components/system/GoogleMark";
import { Icon, type IconName } from "@/components/system/Icon";
import { PasswordField } from "@/components/system/PasswordField";
import { firebaseAuth } from "@/lib/firebase/client";
import { MIN_PASSWORD, NeedsVerification, authMessage, emailSuggestion, openSession } from "./authShared";

/* The whole sign-in system on one quiet screen (owner, 22 Dec 2026: IHR Dream's centred sign-in,
   in Jadeed's look). One step shows at a time:
     sign in · create account · forgot password · check your inbox · choose a new password ·
     confirm your email · email confirmed · link not working · signed in (application tab)
   The browser only proves who someone is; the server decides the role and sets the httpOnly
   session cookie. Firebase's own sign-in stays in memory and is gone when the page closes. */

type Step = "signin" | "signup" | "forgot" | "sent" | "newPassword" | "confirm" | "confirmed" | "badLink" | "resumed";
type Where = "name" | "email" | "password" | null;

type LoginProps = {
  base: string;
  /** Sanitised dashboard path to open afterwards. */
  next?: string;
  /** Sanitised public application path from the server. */
  returnTo?: string;
  resume?: boolean;
  /** Codes from our own emails: /login?reset=… and /login?verify=… */
  resetCode?: string;
  verifyCode?: string;
  /** Opens on "Create your account" (?new=1). */
  startNew?: boolean;
};

const looksLikeEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

export function LoginForm({ base, next, returnTo, resume = false, resetCode, verifyCode, startNew = false }: LoginProps) {
  const receipts = next === "/applications";
  const application = Boolean(returnTo || resume);
  /** Applications and receipts always need a proven email, even for a returning visitor. */
  const strict = application || receipts;

  const [step, setStep] = useState<Step>(startNew && !resume ? "signup" : "signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<"" | "google" | "form" | "link">(resetCode || verifyCode ? "link" : "");
  const [error, setError] = useState("");
  const [where, setWhere] = useState<Where>(null);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState<User | null>(null);
  const [wait, setWait] = useState(0);
  const title = useRef<HTMLHeadingElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const finishing = useRef(false);
  // Signed in, and the next page is loading: the button stays busy until it shows.
  const leaving = useRef(false);

  const go = useCallback((to: Step) => {
    setStep(to);
    setError("");
    setWhere(null);
    setNotice("");
    setPassword("");
    // The heading takes focus, so a screen reader hears the new step.
    requestAnimationFrame(() => title.current?.focus());
  }, []);

  const problem = (text: string, field: Where = null) => {
    setError(text);
    setWhere(field);
    if (field) requestAnimationFrame(() => form.current?.querySelector<HTMLInputElement>(`#login-${field}`)?.focus());
  };

  useEffect(() => {
    if (!wait) return;
    const timer = window.setTimeout(() => setWait(wait - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [wait]);

  /** Asks our server for the email; where our email isn't set up, Firebase sends its own. */
  const askEmail = async (body: object, viaFirebase: () => Promise<void>) => {
    const response = await fetch("/api/auth/email", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const data = (await response.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
    if (data.fallback) await viaFirebase();
    else if (!data.ok) throw new Error(data.error ?? "Couldn't send the email. Please try again.");
    setWait(60);
  };
  const sendConfirm = async (user: User) => askEmail({ kind: "verify", idToken: await user.getIdToken(), next }, () => sendEmailVerification(user));
  const sendReset = () =>
    askEmail({ kind: "reset", email: email.trim() }, async () => {
      try {
        await sendPasswordResetEmail(firebaseAuth(), email.trim());
      } catch (cause) {
        // Never say whether an address has an account.
        if (!/user-not-found|email-not-found/.test((cause as { code?: string }).code ?? "")) throw cause;
      }
    });

  const enter = useCallback(
    async (user: User, fresh = false) => {
      await openSession(user, fresh);
      if (resume) {
        setPending(null);
        go("resumed");
        return;
      }
      leaving.current = true;
      window.location.assign(returnTo ?? (`${base}${next ?? ""}` || "/"));
    },
    [base, go, next, resume, returnTo]
  );

  /** Signed in with Firebase: confirm the email if it must be proven, then open the dashboard. */
  const finish = async (user: User, isNew = false) => {
    if (!user.emailVerified && (strict || isNew)) return askToConfirm(user);
    try {
      await enter(user);
    } catch (cause) {
      if (cause instanceof NeedsVerification) return askToConfirm(user);
      throw cause;
    }
  };

  const askToConfirm = async (user: User) => {
    setPending(user);
    go("confirm");
    // Even if sending fails they can ask again here, without making another account.
    try {
      await sendConfirm(user);
    } catch (cause) {
      setError(authMessage(cause));
    }
  };

  const run = async (kind: "google" | "form", task: () => Promise<void>) => {
    if (busy) return;
    setBusy(kind);
    setError("");
    setWhere(null);
    setNotice("");
    try {
      await setPersistence(firebaseAuth(), inMemoryPersistence);
      await task();
    } catch (cause) {
      setError(authMessage(cause));
    } finally {
      if (!leaving.current) setBusy("");
    }
  };

  /** Has the email been confirmed yet? Quiet when nobody asked. */
  const check = useCallback(
    async (asked: boolean) => {
      if (!pending || finishing.current) return;
      finishing.current = true;
      try {
        await pending.reload();
        if (pending.emailVerified) await enter(pending, true);
        else if (asked) setNotice("Not confirmed yet. Open the newest email from us and use the button in it.");
      } catch (cause) {
        if (asked) setError(authMessage(cause));
      } finally {
        finishing.current = false;
      }
    },
    [enter, pending]
  );

  // While "confirm your email" is open, it carries on by itself once the link is used, on any device.
  useEffect(() => {
    if (step !== "confirm" || !pending) return;
    const look = () => document.visibilityState === "visible" && void check(false);
    const timer = window.setInterval(look, 6000);
    window.addEventListener("focus", look);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", look);
    };
  }, [step, pending, check]);

  // A link from one of our emails.
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current || !(resetCode || verifyCode)) return;
    opened.current = true;
    void (async () => {
      try {
        if (resetCode) {
          setEmail(await verifyPasswordResetCode(firebaseAuth(), resetCode));
          go("newPassword");
        } else {
          await applyActionCode(firebaseAuth(), verifyCode!);
          go("confirmed");
        }
      } catch (cause) {
        go("badLink");
        setError(authMessage(cause));
      } finally {
        setBusy("");
        // The code is used up: take it out of the address bar.
        window.history.replaceState(null, "", `${window.location.pathname}${next ? `?next=${encodeURIComponent(next)}` : ""}`);
      }
    })();
  }, [go, next, resetCode, verifyCode]);

  const google = () =>
    run("google", async () => {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      await finish((await signInWithPopup(firebaseAuth(), provider)).user);
    });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step === "newPassword") {
      if (password.length < MIN_PASSWORD) return problem(`Use at least ${MIN_PASSWORD} characters.`, "password");
      return void run("form", async () => {
        await confirmPasswordReset(firebaseAuth(), resetCode!, password);
        await finish((await signInWithEmailAndPassword(firebaseAuth(), email, password)).user);
      });
    }
    if (step === "signup" && !strict && !name.trim()) return problem("Enter your name.", "name");
    if (!email.trim()) return problem("Enter your email address.", "email");
    if (!looksLikeEmail(email)) return problem("That doesn't look like an email address.", "email");
    if (step === "forgot") {
      return void run("form", async () => {
        await sendReset();
        go("sent");
      });
    }
    if (!password) return problem(step === "signup" ? "Choose a password." : "Enter your password.", "password");
    if (step === "signup" && password.length < MIN_PASSWORD) return problem(`Use at least ${MIN_PASSWORD} characters.`, "password");
    void run("form", async () => {
      if (step === "signup") {
        const { user } = await createUserWithEmailAndPassword(firebaseAuth(), email.trim(), password);
        if (name.trim()) await updateProfile(user, { displayName: name.trim().slice(0, 80) }).catch(() => null);
        await finish(user, true);
      } else {
        await finish((await signInWithEmailAndPassword(firebaseAuth(), email.trim(), password)).user);
      }
    });
  };

  const messages = (
    <>
      {error ? <p role="alert" id="login-error" className="jd-say bad">{error}</p> : null}
      {notice ? <p role="status" className="jd-say">{notice}</p> : null}
    </>
  );
  const heading = (text: string, sub?: ReactNode, icon?: IconName) => (
    <>
      {icon ? <span className="badge"><Icon name={icon} size={30} /></span> : null}
      <div>
        <h1 ref={title} tabIndex={-1}>{text}</h1>
        {sub ? <p className="sub">{sub}</p> : null}
      </div>
    </>
  );
  const main = (idle: string, going: string) => (
    <button type="submit" disabled={Boolean(busy)} className="jd-btn l">{busy === "form" ? going : idle}</button>
  );

  if (busy === "link") return heading("One moment", "Opening your link…", "lock");

  if (step === "resumed") return heading("You’re signed in", "Go back to your application tab and choose Try again. You can close this one.", "check");

  if (step === "confirmed")
    return (
      <>
        {heading("Email confirmed", "If your other tab is still open, it carries on by itself. Otherwise sign in here.", "check")}
        <button type="button" className="jd-btn l" onClick={() => go("signin")}>Sign in</button>
      </>
    );

  if (step === "badLink")
    return (
      <>
        {heading("This link doesn’t work", error || "It may have been used already.", "warning")}
        {resetCode ? (
          <button type="button" className="jd-btn l" onClick={() => go("forgot")}>Send me a new link</button>
        ) : (
          <button type="button" className="jd-btn l" onClick={() => go("signin")}>Sign in to get a new link</button>
        )}
      </>
    );

  if (step === "confirm" && pending)
    return (
      <>
        {heading("Confirm your email", <>We sent a link to <b>{pending.email}</b>. Open it, and this page carries on by itself.</>, "mail")}
        {messages}
        <button type="button" disabled={Boolean(busy)} className="jd-btn l" onClick={() => run("form", () => check(true))}>
          {busy === "form" ? "One moment…" : "I’ve confirmed it"}
        </button>
        <div className="jd-choice">
          <button type="button" className="jd-text" disabled={Boolean(busy) || wait > 0} onClick={() => run("google", async () => { await sendConfirm(pending); setNotice("Sent again. Check your spam folder too."); })}>
            {wait ? `Send again in ${wait}s` : "Send again"}
          </button>
          <button type="button" className="jd-text" disabled={Boolean(busy)} onClick={() => { setPending(null); setWait(0); go("signin"); }}>
            Use another email
          </button>
        </div>
      </>
    );

  if (step === "sent")
    return (
      <>
        {heading("Check your inbox", <>If <b>{email.trim()}</b> has an account, a link to choose a new password is on its way. It can land in spam.</>, "mail")}
        {messages}
        <button type="button" className="jd-btn l" onClick={() => go("signin")}>Back to sign in</button>
        <div className="jd-choice">
          <button type="button" className="jd-text" disabled={Boolean(busy) || wait > 0} onClick={() => run("form", async () => { await sendReset(); setNotice("Sent again."); })}>
            {wait ? `Send again in ${wait}s` : "Send again"}
          </button>
          <button type="button" className="jd-text" disabled={Boolean(busy)} onClick={() => go("forgot")}>Use another email</button>
        </div>
      </>
    );

  if (step === "newPassword")
    return (
      <>
        {heading("Choose a new password", <>For <b>{email}</b></>, "lock")}
        <form ref={form} onSubmit={submit} noValidate>
          <input type="email" name="username" autoComplete="username" value={email} readOnly hidden />
          <PasswordField id="login-password" label="New password" value={password} onChange={setPassword} fresh invalid={where === "password"} describedBy={error ? "login-error" : undefined} />
          {messages}
          {main("Save and sign in", "Saving…")}
        </form>
      </>
    );

  const typo = emailSuggestion(email);
  const words = {
    signin: {
      title: resume ? "Sign in again" : application ? "Sign in to apply" : receipts ? "View your application receipt" : "Sign in",
      sub: resume
        ? "Use the same email as your open application. Your answers are still in the original tab."
        : application
          ? "We use your confirmed email to reply and to keep your receipt private."
          : receipts
            ? "Use the email you applied with."
            : "Clients and the Jadeed team both sign in here.",
    },
    signup: {
      title: "Create your account",
      sub: strict ? "Use the email you want our reply on. We’ll send a link to confirm it." : "Invited by Jadeed? Use the email the invitation came to.",
    },
    forgot: { title: "Forgot your password?", sub: "Enter your email and we’ll send a link to choose a new one." },
  }[step as "signin" | "signup" | "forgot"];

  return (
    <>
      {heading(words.title, words.sub)}
      {step !== "forgot" ? (
        <>
          <button type="button" onClick={google} disabled={Boolean(busy)} className="jd-btn grey l">
            <GoogleMark />
            {busy === "google" ? "Opening Google…" : "Continue with Google"}
          </button>
          <p className="jd-or">or with email</p>
        </>
      ) : null}
      <form ref={form} onSubmit={submit} noValidate>
        {step === "signup" && !strict ? (
          <div className="jd-f">
            <label htmlFor="login-name">Your name</label>
            <div>
              <Icon name="profile" size={20} className="ico" />
              <input id="login-name" value={name} maxLength={80} onChange={(event) => setName(event.target.value)} autoComplete="name" aria-invalid={where === "name" || undefined} aria-describedby={error ? "login-error" : undefined} />
            </div>
          </div>
        ) : null}
        <div className="jd-f">
          <label htmlFor="login-email">Email</label>
          <div>
            <Icon name="mail" size={20} className="ico" />
            <input id="login-email" type="email" inputMode="email" value={email} maxLength={200} onChange={(event) => setEmail(event.target.value)} autoComplete="email" autoCapitalize="none" spellCheck={false} aria-invalid={where === "email" || undefined} aria-describedby={error ? "login-error" : undefined} />
          </div>
          {typo ? (
            <button type="button" className="jd-link" onClick={() => setEmail(typo)}>Did you mean {typo}?</button>
          ) : null}
        </div>
        {step !== "forgot" ? (
          <PasswordField id="login-password" label="Password" value={password} onChange={setPassword} fresh={step === "signup"} invalid={where === "password"} describedBy={error ? "login-error" : undefined} />
        ) : null}
        {messages}
        {step === "signup" ? main("Create account", "Creating…") : step === "forgot" ? main("Send the link", "Sending…") : main("Sign in", "Signing in…")}
      </form>
      {step === "signin" ? (
        <>
          <button type="button" className="jd-text" disabled={Boolean(busy)} onClick={() => go("forgot")}>Forgot your password?</button>
          {!resume ? (
            <p className="alt">
              New here?{" "}
              <button type="button" className="jd-text" disabled={Boolean(busy)} onClick={() => go("signup")}>Create an account</button>
            </p>
          ) : null}
        </>
      ) : (
        <p className="alt">
          {step === "signup" ? "Already have an account? " : ""}
          <button type="button" className="jd-text" disabled={Boolean(busy)} onClick={() => go("signin")}>{step === "signup" ? "Sign in" : "Back to sign in"}</button>
        </p>
      )}
    </>
  );
}
