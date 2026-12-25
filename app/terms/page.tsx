import type { Metadata } from "next";
import Link from "next/link";
import { HeroBackground } from "@/components/HeroBackground";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";
import { partnership, partnershipCopy } from "@/lib/partnership";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for working with ${siteConfig.name}: the Growth Partnership, websites, SEO, software and the rules for using this site.`,
  alternates: { canonical: `${siteConfig.url}/terms` },
};

export default function TermsPage() {
  return (
    <section className="relative isolate overflow-hidden bg-transparent pb-20 pt-32 sm:pt-36">
      <HeroBackground />
      <div className="container relative z-10 max-w-3xl">
        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow">Legal</span>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-white">
            Terms of Service
          </h1>
          <p className="text-sm text-white/62">Last updated: 14 November 2026</p>
        </Reveal>

        <div className="mt-10 space-y-8 text-white/80">
          <p className="text-sm leading-relaxed">
            By hiring {siteConfig.name} or using this website, you agree to
            these terms. Detailed project scopes are confirmed in writing
            (WhatsApp, email or contract) before work starts.
          </p>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Services
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              We provide digital marketing, SEO, website and app development,
              and related growth services for local businesses. Scope, pricing
              and deliverables are agreed per engagement.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Pricing &amp; commitment
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>{partnershipCopy.upfront}</li>
              <li>{partnershipCopy.percentageRule}</li>
              <li>{partnershipCopy.commitment}</li>
              <li>Clients who signed earlier agreements keep the terms in those agreements.</li>
              <li>{partnershipCopy.attributionWindow}</li>
              <li>{partnershipCopy.existingCustomers}</li>
              <li>{partnershipCopy.repeatCustomers}</li>
              <li>{partnershipCopy.refunds}</li>
              <li>{partnershipCopy.territoryRule}</li>
              <li>{partnershipCopy.regulated}</li>
              <li>{partnershipCopy.ownership}</li>
              <li>
                Paid ads spend is funded by you. We may manage campaigns; we do
                not charge a separate ads management fee unless agreed in
                writing.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              How a paid result is counted
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>{partnershipCopy.qualified}</li>
              <li>{partnershipCopy.notBillable}</li>
              <li>{partnershipCopy.untracked}</li>
              <li>{partnershipCopy.proof}</li>
              <li>{partnershipCopy.tracking}</li>
              <li>{partnershipCopy.callLog}</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Statements, invoices and payment
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>{partnershipCopy.statement}</li>
              <li>{partnershipCopy.invoicing}</li>
              <li>{partnershipCopy.officialInvoices}</li>
              <li>{partnershipCopy.refunds}</li>
              <li>{partnershipCopy.disputes}</li>
              <li>
                If an invoice is not paid within 7 days of the due date we send
                a reminder. After 14 days we may pause new work until it is
                paid. Your website, domain and accounts stay in your name and
                nothing is deleted.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Large orders, custom agreements and ending the partnership
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>{partnershipCopy.bigTicket}</li>
              <li>{partnershipCopy.customVariant}</li>
              <li>{partnershipCopy.endingTail}</li>
              <li>
                A proposal is not a contract. Nothing is owed until a separate
                agreement is signed, and we suggest a lawyer in your country
                reads it first.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Results
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              SEO and marketing outcomes depend on competition, your market and
              how quickly assets can be published. We work for measurable
              progress; we do not guarantee specific rankings or booking volumes
              unless a written guarantee says otherwise. {partnershipCopy.noPromise}
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0b1f10]"
              >
                {siteConfig.email}
              </a>{" "}
              ·{" "}
              <Link href="/privacy" className="font-semibold text-[#0b1f10]">
                Privacy Policy
              </Link>{" "}
              ·{" "}
              <Link href="/pricing" className="font-semibold text-[#0b1f10]">
                Pricing and partnership questions
              </Link>
              <br />
              {siteConfig.addressLine}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
