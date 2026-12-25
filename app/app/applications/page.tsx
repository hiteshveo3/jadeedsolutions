import { Wordmark } from "@/components/Wordmark";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { applicationReceipts } from "@/lib/system/application-receipts";
import { appBase } from "@/lib/system/session";
import { siteUrl } from "@/lib/system/urls";
import { receiptTime } from "@/components/apply/application";
import { SwitchAccount } from "./SwitchAccount";

export const metadata: Metadata = { title: "Application receipts" };

// A private page shared by all roles. Keep account profiles, lead records and
// dashboard data out of the receipt and preserve the return path for stale cookies.
export default async function ApplicationReceipts() {
  const [base, receipts] = await Promise.all([appBase(), applicationReceipts()]);
  const login = `${base}/login?next=/applications`;
  if (!receipts) redirect(login);

  return (
    <main className="jd-app">
      <div className="mx-auto flex max-w-[520px] flex-col gap-4 px-4 py-8 sm:py-14">
        <a href={siteUrl()} aria-label="Jadeed Solutions, home" className="mb-2 flex min-h-11 items-center self-center">
          <Wordmark size={22} />
        </a>
        <section className="jd-card jd-receipt sm:!p-8">
          <h1 className="text-[24px]">Application receipts</h1>
          {receipts.length ? (
            <>
              <p className="jd-note mt-1">Quote the reference if you contact us about a project.</p>
              <div className="jd-notch !my-3 sm:!-mx-8" aria-hidden="true"><span /></div>
              <ul className="jd-rows">
                {receipts.map((receipt, i) => (
                  <li key={receipt.reference || i} className="py-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[16px]">
                      <span>{receipt.service}</span>
                      {receipt.reference ? <span className="text-[15px]">{receipt.reference}</span> : null}
                    </div>
                    <div className="jd-note mt-0.5 flex flex-wrap justify-between gap-x-3">
                      <span>Application received</span>
                      {receipt.receivedAt ? <time dateTime={receipt.receivedAt}>{receiptTime(receipt.receivedAt)}</time> : "Date unavailable"}
                    </div>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="jd-note mt-2">No applications found for this account. If you used a different email to apply, sign in with that address.</p>
          )}
          <Link prefetch={false} href={base || "/"} className="jd-btn l mt-5">Open your account</Link>
          <SwitchAccount login={login} />
        </section>
        <div className="jd-choice gap-x-5">
          <a className="jd-text" href={siteUrl("/contact/details")}>Get help</a>
          <a className="jd-text" href={siteUrl()}>Back to website</a>
        </div>
      </div>
    </main>
  );
}
