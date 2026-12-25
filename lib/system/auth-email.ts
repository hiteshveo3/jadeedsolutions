import { adminAuth } from "@/lib/firebase/admin";
import { mailConfigured, noticeEmail, sendMail } from "@/lib/mail";
import { appUrl } from "./urls";

/* The two sign-in emails, in Jadeed's own look, with links that open our own sign-in page
   instead of Firebase's (server only). When email isn't set up on this server the caller lets
   Firebase send its own email instead. */

const FOOTER = "If you didn't ask for this, you can ignore this email. Nothing changes until the link is used.";

function link(firebaseLink: string, param: "reset" | "verify", next?: string) {
  const code = new URL(firebaseLink).searchParams.get("oobCode");
  if (!code) throw new Error("No code in the link");
  const query = new URLSearchParams({ [param]: code, ...(next ? { next } : {}) });
  return appUrl(`/login?${query}`);
}

export const authEmailReady = () => mailConfigured();

/** Sends a link to choose a new password. An unknown address is not an error: nobody learns who has an account. */
export async function sendResetEmail(email: string): Promise<boolean> {
  let url: string;
  try {
    url = link(await adminAuth().generatePasswordResetLink(email), "reset");
  } catch (error) {
    const code = (error as { code?: string }).code ?? "";
    if (/user-not-found|email-not-found|invalid-email/.test(code)) return true;
    console.error("[auth-email] reset link failed", code || "unknown");
    return false;
  }
  const mail = noticeEmail({
    subject: "Choose a new Jadeed password",
    preheader: "The link works once and only for a short time.",
    heading: "Choose a new password",
    paragraphs: ["Someone asked to reset the password for this email address. Use the button to choose a new one. The link works once."],
    button: { label: "Choose a new password", href: url },
    footer: FOOTER,
  });
  return (await sendMail(email, mail)).sent;
}

export async function sendVerifyEmail(email: string, next?: string): Promise<boolean> {
  const url = link(await adminAuth().generateEmailVerificationLink(email), "verify", next);
  const mail = noticeEmail({
    subject: "Confirm your email for Jadeed",
    preheader: "One tap and you're in.",
    heading: "Confirm your email",
    paragraphs: ["Use the button to confirm that this email address is yours. Then go back to the page where you were signing in; it carries on by itself."],
    button: { label: "Confirm my email", href: url },
    footer: FOOTER,
  });
  return (await sendMail(email, mail)).sent;
}
