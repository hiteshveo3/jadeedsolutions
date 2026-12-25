import type { Metadata } from "next";
import { HeroBackground } from "@/components/HeroBackground";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects information when you contact us, apply for a partnership or use jadeedsolutions.com.`,
  alternates: { canonical: `${siteConfig.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <section className="relative isolate overflow-hidden bg-transparent pb-20 pt-32 sm:pt-36">
      <HeroBackground />
      <div className="container relative z-10 max-w-3xl">
        <Reveal className="flex flex-col gap-5">
          <span className="eyebrow">Legal</span>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="text-sm text-white/62">Last updated: 19 December 2026</p>
        </Reveal>

        <div className="prose-site mt-10 space-y-8 text-white/80">
          <p>
            {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
            privacy. This policy explains what we collect when you use{" "}
            {siteConfig.url.includes("localhost") ? "jadeedsolutions.com" : siteConfig.url.replace(/^https?:\/\//, "")} or contact us.
          </p>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              What we collect
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>
                Contact details you send us (name, email, phone, business name,
                message) via WhatsApp, forms, email or phone.
              </li>
              <li>
                Basic technical data (IP, browser, pages viewed) if analytics or
                hosting logs are enabled.
              </li>
              <li>
                Business information needed to deliver SEO, websites, apps or
                ads services you hire us for.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              How we use it
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>To reply to enquiries and provide proposals.</li>
              <li>To deliver and improve our services.</li>
              <li>To send project updates you have asked for.</li>
              <li>We do not sell your personal data.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Tracked calls, WhatsApp links and statements for partners
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>
                For clients on a Growth Partnership we use a tracked phone
                number and tracked WhatsApp links so a customer&rsquo;s first
                contact can be shown to come through our work. We keep a
                simple call log: time, channel, duration and the caller&rsquo;s
                number.
              </li>
              <li>
                We do not record calls by default. Recording is only switched
                on if the client asks, with a clear notice and after checking
                the rules for that country.
              </li>
              <li>
                Customer names, the amount paid and the client&rsquo;s own
                invoice or quotation number are kept in the shared record so
                the monthly statement can be checked. We never publish a
                client&rsquo;s customers or invoices and we do not ask for bank
                statements as routine.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Jadeed AI chats, the audit form and calls
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed">
              <li>
                Questions you ask Jadeed AI, and its answers, are saved so the
                team can follow up and improve the answers. Chats are kept for
                24 months after the last message, then set to be deleted
                automatically. Two random IDs are kept in cookies, and neither
                contains your name or details: a chat ID (jadeed_chat) joins the
                questions of one conversation and expires after 2 hours, and a
                visitor ID (jadeed_vid) lets the team see that later chats came
                from the same browser and expires after 12 months. We
                don&rsquo;t ask for your name unless you choose to send a
                question to Sameer.
              </li>
              <li>
                Answers are written by Google&rsquo;s Gemini model from this
                website&rsquo;s own pages. Your question is sent to Google for
                that purpose only. If you add a screenshot, it is sent to Google
                with your question to answer it; we don&rsquo;t save the image.
              </li>
              <li>
                Your recent chats are also listed in your own browser so you can
                reopen them. You can delete them there at any time; that
                doesn&rsquo;t remove the team&rsquo;s saved copy.
              </li>
              <li>
                When you send the free-audit form, we store your answers, a short
                summary written by Jadeed AI, and a private audit page that only
                people with its link can open.
              </li>
              <li>
                When you send a partnership application, we store what you
                enter (name, contact details, business, trade, area and your
                answers about your current website) so we can review it and
                reply. Applications are visible only to the Jadeed team and
                are not shared or sold. Ask us to delete yours at any time.
              </li>
              <li>
                If you book a call, we keep its time and how you&rsquo;d like to
                be called, and add it to our Google Calendar with your email so
                Google can send you the invite.
              </li>
              <li>
                Clients&rsquo; portal data (customers recorded, messages, files,
                proposals and invoices) is visible only to that client&rsquo;s
                people and the Jadeed team.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Sharing
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              We may use trusted tools (hosting, email, analytics, ad platforms,
              Google Firebase for storage and sign-in, Google Gemini for Jadeed
              AI) that process data on our behalf. We only share what is needed
              to run the service you requested.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-semibold text-white">
              Contact
            </h2>
            <p className="mt-3 text-sm leading-relaxed">
              Questions about privacy:{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-semibold text-[#0b1f10]"
              >
                {siteConfig.email}
              </a>
              <br />
              {siteConfig.addressLine}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
