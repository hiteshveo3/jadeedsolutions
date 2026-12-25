import { Wordmark } from "@/components/Wordmark";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "iconsax-react";
import { DirectContact } from "@/components/apply/DirectContact";
import s from "@/components/apply/direct.module.css";
import { defaultOgImage, siteConfig } from "@/lib/site";

const url = new URL("/contact/details", siteConfig.url).href;
const title = "Contact details and office hours";
const description = "Reach Jadeed Solutions by WhatsApp, email or phone. Find our office in Narowal, Pakistan and check our local working hours.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title, description, siteName: siteConfig.name, url, images: [defaultOgImage] },
  twitter: { card: "summary_large_image", title, description, images: [defaultOgImage] },
};

export default function ContactDetailsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url,
    name: title,
    description,
    mainEntity: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <main className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className={s.top}>
        <Link href="/" className={s.brand}>
          <Wordmark size={20} />
        </Link>
        <Link href="/contact#form" className={s.back}>
          <ArrowLeft size={18} variant="Bold" color="currentColor" aria-hidden="true" />
          Back to form
        </Link>
      </div>
      <h1>Reach us <span>directly.</span></h1>
      <DirectContact placement="contact" />
    </main>
  );
}
