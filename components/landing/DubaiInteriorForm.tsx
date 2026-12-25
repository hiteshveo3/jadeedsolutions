"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { AlertIcon, ArrowRightIcon, CheckCircleIcon, HugeiconsIcon, LoaderIcon } from "@/components/icons";
import { dubaiOffer, projectTypes } from "@/lib/dubai-interior";

type Values = {
  name: string;
  phone: string;
  email: string;
  company: string;
  website?: string;
};

const input =
  "w-full rounded-[14px] border border-white/[0.08] bg-white/[0.05] px-4 py-3 text-[15px] text-white outline-none transition-colors placeholder:text-white/43 focus:border-[#0b1f10]";

/**
 * Short enquiry form for the Dubai interior-design page. It posts to the same /api/contact
 * route as the main form, so the request becomes a scored lead in the dashboard and the
 * owner gets a private audit page. Only five things are asked: name, company, WhatsApp,
 * email and the kind of projects they win.
 */
export function DubaiInteriorForm({ id, className = "", market = "Dubai" }: { id: string; className?: string; market?: "Dubai" | "London" }) {
  const uk = market === "London";
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Values>();
  const [focus, setFocus] = useState<(typeof projectTypes)[number]>("Villas and homes");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [result, setResult] = useState<{ auditUrl?: string; bookable: boolean; summary?: string } | null>(null);

  async function onSubmit(values: Values) {
    setStatus("idle");
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign"]
      .map((key) => (params.get(key) ? `${key}=${params.get(key)}` : ""))
      .filter(Boolean)
      .join("&");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          company: values.company,
          website: values.website ?? "",
          service: `${market} interior design marketing`,
          budget: `${market} interior design offer — ${dubaiOffer.feePercent}% of paid invoices`,
          message: `Interior design company in ${market}, from the landing page. Mainly wins: ${focus}. Wants the written assessment and the ${dubaiOffer.feePercent}% industry rate.`,
          preferredCall: { method: "WhatsApp", day: "", time: "", timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || undefined },
          page: window.location.pathname,
          referrer: document.referrer.slice(0, 300) || undefined,
          utm: utm || undefined,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { auditUrl?: string; bookable?: boolean; summary?: string };
      if (!response.ok) {
        setStatus("error");
        return;
      }
      setResult({ auditUrl: data.auditUrl, bookable: Boolean(data.bookable), summary: data.summary });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div id={id} className={`rounded-[16px] border border-white/[0.08] bg-white/[0.06] p-6 sm:p-8 ${className}`}>
        <HugeiconsIcon icon={CheckCircleIcon} size={40} className="text-[#0b1f10]" />
        <h3 className="mt-4 text-2xl tracking-[-.04em]">Thanks, your request is with Sameer</h3>
        <p className="mt-2 leading-7 text-white/75">
          {result?.summary ?? `We reply within ${dubaiOffer.auditReplyHours} hours with your free ${market} audit, on WhatsApp or email.`}
        </p>
        {result?.auditUrl ? (
          <a
            href={result.auditUrl}
            className="group mt-5 inline-flex h-12 items-center gap-3 rounded-[10px] bg-[#a6e22e] pl-6 pr-1.5 text-sm font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420]"
          >
            {result.bookable ? "Pick your call time" : "Open your audit page"}
            <span className="grid h-9 w-9 place-items-center rounded-[10px] text-[#0b1f10]">
              <HugeiconsIcon icon={ArrowRightIcon} size={16} />
            </span>
          </a>
        ) : null}
        <ol className="mt-6 grid gap-3 text-[15px] text-white/80">
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-[10px] bg-[#e6ecdc] text-xs font-medium text-[#0b1f10]">1</span>We check your website, Google ranking and the studios beating you.</li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-[10px] bg-white/[0.08] text-xs font-medium text-white/70">2</span>You get the findings and a plan within {dubaiOffer.auditReplyHours} hours.</li>
          <li className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-[10px] bg-white/[0.08] text-xs font-medium text-white/70">3</span>A call only if you want one. No pressure either way.</li>
        </ol>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={`scroll-mt-24 surface rounded-[16px] p-5 sm:p-7 ${className}`}
    >
      <p className="text-[13px] font-medium text-[#0b1f10]">Free {market} audit · {dubaiOffer.feePercent}% industry rate</p>
      <h2 className="mt-2 text-2xl tracking-[-.04em] sm:text-[28px]">See where your studio loses enquiries</h2>
      <p className="mt-2 text-sm leading-6 text-white/70">Takes 30 seconds. We reply within {dubaiOffer.auditReplyHours} hours with your audit, on WhatsApp or email.</p>

      <div className="mt-5 grid gap-4">
        <label className="block">
          <span className="text-sm font-semibold">Your name</span>
          <input type="text" autoComplete="name" placeholder="Your full name" className={`${input} mt-1.5 ${errors.name ? "border-[#b42318]" : ""}`} {...register("name", { required: "Please enter your name" })} />
          {errors.name && <span className="mt-1 block text-xs text-[#b42318]">{errors.name.message}</span>}
        </label>
        <label className="block">
          <span className="text-sm font-semibold">Studio or company</span>
          <input type="text" autoComplete="organization" placeholder="Your interior design company" className={`${input} mt-1.5 ${errors.company ? "border-[#b42318]" : ""}`} {...register("company", { required: "Please enter your company" })} />
          {errors.company && <span className="mt-1 block text-xs text-[#b42318]">{errors.company.message}</span>}
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">WhatsApp number</span>
            <input type="tel" autoComplete="tel" inputMode="tel" placeholder={uk ? "+44 7700 900123" : "+971 50 123 4567"} className={`${input} mt-1.5 ${errors.phone ? "border-[#b42318]" : ""}`} {...register("phone", { required: "Please add your WhatsApp number", minLength: { value: 7, message: "That number looks too short" } })} />
            {errors.phone && <span className="mt-1 block text-xs text-[#b42318]">{errors.phone.message}</span>}
          </label>
          <label className="block">
            <span className="text-sm font-semibold">Email</span>
            <input type="email" autoComplete="email" placeholder={uk ? "you@studio.co.uk" : "you@studio.ae"} className={`${input} mt-1.5 ${errors.email ? "border-[#b42318]" : ""}`} {...register("email", { required: "Please add your email", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email" } })} />
            {errors.email && <span className="mt-1 block text-xs text-[#b42318]">{errors.email.message}</span>}
          </label>
        </div>
        <fieldset>
          <legend className="text-sm font-semibold">Projects you want more of</legend>
          <div className="mt-2 flex flex-wrap gap-2" role="radiogroup" aria-label="Projects you want more of">
            {projectTypes.map((type) => (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={focus === type}
                onClick={() => setFocus(type)}
                className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors ${focus === type ? "bg-[#e6ecdc] text-[#0b1f10]" : "bg-white/[0.07] text-white/80 hover:bg-white/[0.12]"}`}
              >
                {type}
              </button>
            ))}
          </div>
        </fieldset>
        {/* Honeypot: hidden from people, so only bots fill it in. */}
        <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />
      </div>

      {status === "error" && (
        <p className="mt-4 flex items-start gap-2 rounded-[14px] bg-[#b42318]/10 px-4 py-3 text-sm text-[#b42318]" role="alert">
          <HugeiconsIcon icon={AlertIcon} size={18} className="mt-0.5" />
          That didn&rsquo;t send. Please try again, or message us on WhatsApp.
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="group mt-5 flex h-14 w-full items-center justify-center gap-3 rounded-[10px] bg-[#a6e22e] pl-6 pr-2 text-[15px] font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420] disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <HugeiconsIcon icon={LoaderIcon} size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Get my free {market} audit
            <span className="grid h-10 w-10 place-items-center rounded-full text-[#0b1f10]">
              <HugeiconsIcon icon={ArrowRightIcon} size={18} />
            </span>
          </>
        )}
      </button>
      <p className="mt-3 text-center text-xs text-white/60">No upfront fee · Charged only after your client pays</p>
    </form>
  );
}
