"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  HugeiconsIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  WhatsappIcon,
} from "@/components/icons";
import { siteConfig } from "@/lib/site";
import {
  growthQuestions,
  growthServiceMeta,
  rankGrowth,
  fixedQuoteHref,
  type GrowthServiceKey,
} from "@/lib/growth-check";

export function GrowthCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  /* On phones the AI launcher steps aside while a question is showing (chat.css, body.quiz-live). */
  useEffect(() => {
    document.body.classList.toggle("quiz-live", !done);
    return () => document.body.classList.remove("quiz-live");
  }, [done]);

  const total = growthQuestions.length;
  const current = growthQuestions[step];
  const progress = done ? 100 : Math.round((step / total) * 100);

  /* Ranked by fit with the visitor's own goal first (lib/growth-check.ts). Someone who chose fixed packages
     is shown fixed services, not the revenue share; "Not sure" is shown both routes. */
  const ranked = useMemo(() => rankGrowth(answers), [answers]);
  const fixed = answers.model === "fixed";
  const unsure = answers.model === "unsure";
  const top = ranked.filter((r) => r.score > 0).slice(0, 3);
  const quoteKey = top.find((r) => r.key !== "partnership")?.key;

  function pick(answerId: string) {
    if (!current) return;
    const nextAnswers = { ...answers, [current.id]: answerId };
    setAnswers(nextAnswers);
    if (step + 1 >= total) {
      setDone(true);
    } else {
      setStep(step + 1);
    }
  }

  function restart() {
    setStep(0);
    setAnswers({});
    setDone(false);
  }

  const waText = [
    `Hi Jadeed — I completed the free Growth Check.`,
    ``,
    ...growthQuestions.map((q) => {
      const a = q.answers.find((x) => x.id === answers[q.id]);
      return `${q.prompt}\n→ ${a?.label ?? "—"}`;
    }),
    ``,
    `Suggested focus: ${top.map((t) => growthServiceMeta[t.key].label).join(", ") || "General growth"}`,
    ``,
    `I'd like a free plan for my business.`,
  ].join("\n");

  const waHref = `${siteConfig.whatsappHref}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="md:rounded-[16px] md:border md:border-white/12 md:bg-white/[0.05] md:p-10">
      <div>
        <div className="flex items-center justify-between text-xs font-medium">
          <span className="text-[#0b1f10]">{done ? "Your results" : `Question ${step + 1} of ${total}`}</span>
          <span className="text-white/53">{progress}%</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#0b1f10]/[0.06]">
          <div className="h-full rounded-full bg-white/[0.05] transition-[width] duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-8 md:mt-10">
        {!done && current && (
          <div>
            <h3 className="font-sans text-[28px] font-semibold leading-[1.1] tracking-[-.04em] sm:text-4xl">{current.prompt}</h3>
            {current.hint && <p className="mt-3 leading-7 text-white/68">{current.hint}</p>}
            <ul className="mt-8 space-y-3">
              {current.answers.map((a) => (
                <li key={a.id}>
                  <button
                    type="button"
                    onClick={() => pick(a.id)}
                    className="group flex w-full items-center justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.05] px-5 py-4 text-left font-semibold transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10]"
                  >
                    <span>{a.label}</span>
                    <HugeiconsIcon icon={ArrowRightIcon} size={18} className="shrink-0 text-[#0b1f10] transition-transform group-hover:translate-x-1" />
                  </button>
                </li>
              ))}
            </ul>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/63 transition-colors hover:text-[#0b1f10]"
              >
                <HugeiconsIcon icon={ArrowLeftIcon} size={16} />
                Back
              </button>
            )}
          </div>
        )}

        {done && (
          <div>
            <h3 className="font-sans text-[28px] font-semibold leading-[1.1] tracking-[-.04em] sm:text-4xl">Your suggested focus</h3>
            <p className="mt-3 max-w-2xl leading-7 text-white/68">
              {fixed ? "Based on your answers. You chose fixed packages, so these are separate fixed-price services, quoted before any work starts." : unsure ? "Based on your answers. You can have this as one Growth Partnership, paid from the revenue it helps bring in, or as fixed-price services quoted before any work starts." : "Based on your answers. We deliver it as one Growth Partnership, paid from the revenue it helps bring in."}
            </p>

            <ol className="mt-8 border-t border-white/[0.08]">
              {top.map((item, i) => {
                const meta = growthServiceMeta[item.key as GrowthServiceKey];
                return (
                  <li key={item.key} className="flex gap-5 border-b border-white/[0.08] py-6">
                    <span className="text-3xl font-semibold leading-none tracking-[-.05em] text-[#0b1f10]" aria-hidden={item.tied || undefined}>{item.tied ? "=" : String(i + 1).padStart(2, "0")}</span>
                    <div>
                      {item.tied && <p className="text-xs font-medium text-white/63">Equal fit</p>}
                      <Link href={meta.href} className="text-lg font-semibold transition-colors hover:text-[#0b1f10]">{meta.label}</Link>
                      <p className="mt-1 leading-7 text-white/68">{meta.blurb}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-[#a6e22e] px-5 text-sm font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420]"
              >
                <HugeiconsIcon icon={WhatsappIcon} size={18} />
                WhatsApp my results
              </a>
              {!fixed && (
                <Link href="/apply?service=partnership"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-[#c9d4c5] px-5 text-sm font-semibold text-[#0b1f10] transition-colors hover:bg-white/10">
                  Apply for the partnership
                </Link>
              )}
              {(fixed || unsure) && (
                <Link href={fixedQuoteHref(quoteKey)}
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-[#c9d4c5] px-5 text-sm font-semibold text-[#0b1f10] transition-colors hover:bg-white/10">
                  {quoteKey === "app" ? "Get an app quote" : "Get a fixed quote"}
                </Link>
              )}
            </div>
            <button
              type="button"
              onClick={restart}
              className="mt-6 text-sm font-semibold text-white/63 transition-colors hover:text-[#0b1f10]"
            >
              Start over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
