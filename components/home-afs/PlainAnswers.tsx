/* "In plain words" (owner, 22 Dec 2026: the homepage must be SEO-first and AI-first). The films hold most of the
   explanation, and a crawler cannot watch them: this is the same information as short, quotable text with links to
   the page behind each answer. Facts only from the site's own terms; the films' words follow in full. */
import type { ReactNode } from "react";
import { bookedJobsText, heroFilmText } from "@/lib/film-transcripts";
import { section, wrap } from "./ui";

const a = "text-[#2e7d3c] underline underline-offset-4 hover:text-[#1f5a2c]";
const rows: [string, ReactNode][] = [
  ["What we do", <>We build and run your <a className={a} href="/services/web-development">website</a>, <a className={a} href="/services/seo">SEO and AI search</a>, social media, <a className={a} href="/services/digital-advertising">advertising</a>, <a className={a} href="/services/app-development">software</a> and <a className={a} href="/reporting">reporting</a> as one system.</>],
  ["Who it is for", <>Local service businesses, such as <a className={a} href="/industries/seo-for-uk-removals">removal firms</a>, <a className={a} href="/industries/seo-for-cleaners">cleaning companies</a>, <a className={a} href="/industries/seo-for-plumbers">plumbers</a> and <a className={a} href="/interior-design-marketing-london">interior designers</a>.</>],
  ["Where", "The United Kingdom, United States, Canada and United Arab Emirates. Our team works from Narowal, Pakistan."],
  ["What it costs", <>No setup fee and no monthly fee. We take up to 10% of eligible collected revenue from small and new businesses, and 5% from larger, established ones. <a className={a} href="/pricing">See pricing</a>. Terms apply and may change.</>],
  ["What we cannot promise", <>Rankings, bookings or revenue. Nobody honestly can. We promise the agreed work and open reporting. <a className={a} href="/why-partnership">Why we work this way</a>.</>],
  ["How to start", <><a className={a} href="/apply?from=home&service=partnership">Send a short application</a>. If we can help, you get a written assessment, then we both decide.</>],
];

function Words({ title, text }: { title: string; text: string[] }) {
  return (
    <details className="border-t border-[#d6dccd]">
      <summary className="flex min-h-14 cursor-pointer items-center text-[17px] font-medium text-[#0b1f10]">{title}</summary>
      <div className="max-w-[44rem] pb-6">{text.map((p) => <p key={p} className="mt-3 text-[16px] leading-[1.65] text-[#4a544a]">{p}</p>)}</div>
    </details>
  );
}

export function PlainAnswers() {
  return (
    <section id="about-jadeed" className={section} aria-labelledby="h-plain">
      <div className="bg-[#f4f6ef] py-14 lg:py-20">
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 id="h-plain" className="text-[30px] leading-[1.15] sm:text-[36px] lg:text-[40px]">What is Jadeed Solutions?</h2>
              <p className="mt-4 text-[18px] leading-[1.6] text-[#2f3a2f]">Jadeed Solutions is a marketing and technology partner for local service businesses. We build and run your digital side, and we are paid an agreed share of the paid jobs it helps bring in.</p>
            </div>
            <dl className="m-0">
              {rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-t border-[#d6dccd] py-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-[17px] font-medium text-[#0b1f10]">{k}</dt>
                  <dd className="m-0 text-[17px] leading-[1.6] text-[#4a544a]">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-8 border-b border-[#d6dccd]">
            <Words title="Read the film “How a partnership works”" text={heroFilmText} />
            <Words title="Read the film “From application to booked jobs”" text={bookedJobsText} />
          </div>
        </div>
      </div>
    </section>
  );
}
