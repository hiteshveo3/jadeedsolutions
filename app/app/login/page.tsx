import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { applicationReturnHref, readApplicationEntry } from "@/components/apply/entry";
import { services, getPackage } from "@/components/apply/catalog";
import { LoginForm } from "@/components/system/LoginForm";
import { Icon } from "@/components/system/Icon";
import { Wordmark } from "@/components/Wordmark";
import { siteConfig } from "@/lib/site";
import { safeNext } from "@/lib/system/safe-next";
import { appBase, getSessionUser, serverRead } from "@/lib/system/session";

export const metadata: Metadata = { title: "Sign in" };

/* The public website: the configured domain on a live build (the portal may sit on app.<domain>),
   this same server while developing, so a local click never jumps to another port. */
const site = siteConfig.url.includes("localhost") ? "" : siteConfig.url;

// Rebuild the public return path from the catalogue. No arbitrary destinations,
// form answers, email addresses or unrecognised query parameters go through login.
function applicationPath(raw?: string) {
  if (typeof raw !== "string" || !/^\/(apply|contact)(?:\?|$)/.test(raw)) return;
  const [route, query] = raw.split("?", 2);
  const placement = route === "/contact" ? "contact" : "apply";
  const params = new URLSearchParams(query);
  if (!["partnership", "software", "package"].includes(params.get("service") ?? "")) return route;
  const { data } = readApplicationEntry(params, placement);
  return applicationReturnHref(params, data.need, data.package, placement);
}

const code = (value: unknown) => (typeof value === "string" && /^[\w-]{10,400}$/.test(value) ? value : undefined);

type Query = { next?: string; resume?: string; reset?: string; verify?: string; new?: string };

/* One centred column (owner, 22 Dec 2026: IHR Dream's sign-in), used for the team, clients, visitors
   and people part-way through an application. */
export default async function LoginPage({ searchParams }: { searchParams: Promise<Query> }) {
  const [base, signedIn, query] = await Promise.all([
    appBase(),
    serverRead(async () => {
      const user = await getSessionUser();
      return !user ? null : user.emailVerified && user.email ? "verified" : "unverified";
    }),
    searchParams,
  ]);
  const next = safeNext(query.next);
  const reset = code(query.reset);
  const verify = reset ? undefined : code(query.verify);
  const application = base ? applicationPath(next) : undefined;
  const resume = query.resume === "1" && (next === "/applications" || Boolean(application));

  if (!reset && !verify && !resume) {
    // Applications and receipts need a proven email, so an old unverified session signs in afresh.
    if (application || next === "/applications") {
      if (signedIn === "verified") redirect(application ?? `${base}/applications`);
    } else if (signedIn) redirect(`${base}${next ?? ""}` || "/");
  }

  // The sanitised public choice only. Never carry entered business details through login.
  const selection = application?.includes("?") ? readApplicationEntry(new URLSearchParams(application.split("?")[1])).data : undefined;
  const choice = selection && getPackage(selection.package);

  return (
    <main data-login className="jd-signin">
      <div className="jd-sign">
        <Link href={`${site}/`} prefetch={false} className="logo">
          <Wordmark size={22} />
        </Link>
        {selection ? (
          <p className="jd-meta" style={{ justifyContent: "center" }}>
            <span className="jd-pill">{services[selection.need].name}</span>
            {choice ? <span className="jd-pill grey">{choice.name}</span> : null}
          </p>
        ) : null}
        <LoginForm base={base} next={application ? undefined : next} returnTo={application} resume={resume} resetCode={reset} verifyCode={verify} startNew={query.new === "1"} />
      </div>
      <nav className="jd-signfoot" aria-label="Help and legal">
        {application && !resume ? <a href={application}>Back to services</a> : null}
        <a href={siteConfig.whatsappHref} target="_blank" rel="noopener noreferrer">
          <Icon name="whatsapp" size={18} />
          Help on WhatsApp
        </a>
        <a href={`${site}/privacy`} target="_blank" rel="noopener noreferrer">Privacy</a>
        <a href={`${site}/terms`} target="_blank" rel="noopener noreferrer">Terms</a>
      </nav>
    </main>
  );
}
