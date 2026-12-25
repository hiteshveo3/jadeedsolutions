"use client";

import { useId } from "react";
import { ArrowRight } from "lucide-react";
import { Call, Clock, ExportSquare, Location, Sms, Whatsapp } from "iconsax-react";
import { siteConfig } from "@/lib/site";
import { CopyEmail, OurTime } from "./ReachUs";
import s from "./direct.module.css";

const mapUrl = `https://www.google.com/maps?q=${siteConfig.geo.latitude},${siteConfig.geo.longitude}&z=15`;
const routes = [
  { label: "WhatsApp", icon: Whatsapp, value: siteConfig.phone, href: siteConfig.whatsappHref },
  { label: "Email", icon: Sms, value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { label: "Phone", icon: Call, value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
] as const;

export function DirectContact({ placement }: { placement: "contact" | "apply" }) {
  const emailId = useId();
  const recordWhatsApp = () => {
    try {
      (window.dataLayer ||= []).push({ event: "whatsapp_tap", placement });
    } catch {
      // Analytics must never interrupt a visitor's contact link.
    }
  };

  return (
    <div className={s.direct}>
      <p className={s.intro}>Have a question or an existing project? Message us or call our office.</p>
      <div className={s.grid}>
        <ul className={s.rows}>
          {routes.map(({ label, icon: Icon, value, href }) => {
            const whatsapp = label === "WhatsApp";
            const email = label === "Email";
            return (
              <li key={label}>
                <a
                  href={href}
                  target={whatsapp ? "_blank" : undefined}
                  rel={whatsapp ? "noopener noreferrer" : undefined}
                  onClick={whatsapp ? recordWhatsApp : undefined}
                  className={s.channel}
                >
                  <span className={s.disc}><Icon size={22} variant="Bold" color="currentColor" aria-hidden="true" /></span>
                  <span className={s.identity}>
                    <span className={s.label}>{label}</span>
                    <span id={email ? emailId : undefined}>{value}</span>
                  </span>
                  {!email && <ArrowRight className={s.arrow} size={19} strokeWidth={2.3} aria-hidden="true" />}
                  {whatsapp && <span className={s.srOnly}>Opens in a new tab</span>}
                </a>
                {email && <CopyEmail email={siteConfig.email} textId={emailId} />}
              </li>
            );
          })}
        </ul>
        <div className={s.office}>
          <div>
            <p className={s.place}><Location size={23} variant="Bold" color="currentColor" aria-hidden="true" /> Narowal, Pakistan</p>
            <address>{siteConfig.address}</address>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={s.map}>
              View office map <ExportSquare size={17} variant="Bold" color="currentColor" aria-hidden="true" />
              <span className={s.srOnly}>Opens Google Maps in a new tab</span>
            </a>
          </div>
          <div className={s.hours}>
            <p><Clock size={18} variant="Bold" color="currentColor" aria-hidden="true" /> Monday to Friday, 9 am to 6 pm</p>
            <OurTime />
          </div>
        </div>
      </div>
    </div>
  );
}
