import type { Metadata } from "next";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { GlobalFooter } from "@/components/jadeed-global/GlobalFooter";
import { AfsEstimator } from "@/components/home-afs/AfsEstimator";
import { HomeAfs } from "@/components/home-afs/HomeAfs";
import { homeFaqGroups } from "@/components/home-afs/faqGroups";
import { SaasHeader } from "@/components/home-saas/SaasHeader";
import { SaasTop } from "@/components/home-saas/SaasTop";
import { homeFaqs } from "@/components/home/HomeSections";
import s from "@/components/home/v3.module.css";
import { bookedJobsText, heroFilmText } from "@/lib/film-transcripts";
import { siteConfig } from "@/lib/site";

/* Homepage, SaaS direction (dark version, owner approved 19 Dec 2026). The top (hero and the deep
   green chapter of product cards) lives in components/home-saas; the sections below it come from
   components/home-afs. The previous homepage (V3.1) is kept in backups/homepage-before-saas-2026-12-19.
   "/" renders its own header, <main> and footer (lib/own-chrome.ts), so the root layout adds no
   legacy chrome here. Preview route stays at /course-practice/hero-lab/home-saas (dev only). */

const title = "Marketing for Local Service Businesses | Jadeed Solutions";
const description =
  "We build and run your website, SEO, social media and AI as one system. No setup or monthly fee: we take an agreed share of paid jobs. Terms apply.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    title,
    description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    images: [{ url: "/performance-marketing-local-businesses.webp", width: 1920, height: 840, alt: "Jadeed Solutions growth partnership for service businesses" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/performance-marketing-local-businesses.webp"] },
};

const film = (id: string, name: string, about: string, src: string, poster: string, seconds: number, added: string, text: string[]) => ({
  "@type": "VideoObject", "@id": `${siteConfig.url}/#${id}`, name, description: about, thumbnailUrl: [`${siteConfig.url}${poster}`], contentUrl: `${siteConfig.url}${src}`,
  uploadDate: `${added}T09:00:00+05:00`, duration: `PT${Math.floor(seconds / 60)}M${seconds % 60}S`, inLanguage: "en-GB", transcript: text.join(" "), publisher: { "@id": `${siteConfig.url}/#organization` },
});

export default function Home() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${siteConfig.url}/#webpage`, url: siteConfig.url, name: title, description, about: { "@id": `${siteConfig.url}/#organization` }, isPartOf: { "@id": `${siteConfig.url}/#website` }, inLanguage: "en-GB", video: [{ "@id": `${siteConfig.url}/#film-how-it-works` }, { "@id": `${siteConfig.url}/#film-booked-jobs` }] },
      { "@type": "WebSite", "@id": `${siteConfig.url}/#website`, url: siteConfig.url, name: siteConfig.name, publisher: { "@id": `${siteConfig.url}/#organization` } },
      film("film-how-it-works", "How a Jadeed Solutions partnership works", "From the first form to the first statement: applying, the written agreement, building, which jobs count, and how the share works.", "/films/1-16x9.mp4", "/films/1-16x9.jpg", 245, "2026-12-20", heroFilmText),
      film("film-booked-jobs", "From application to booked jobs", "How an application becomes booked and paid work, and when our share applies.", "/hero/booked-jobs-v2/film-16x9.mp4", "/hero/booked-jobs-v2/poster-16x9.webp", 129, "2026-12-22", bookedJobsText),
      /* The schema lists the same questions the FAQ section shows. */
      { "@type": "FAQPage", mainEntity: homeFaqGroups.flatMap((g) => g.items).map(([n]) => ({ "@type": "Question", name: homeFaqs[n][0], acceptedAnswer: { "@type": "Answer", text: homeFaqs[n][1] } })) },
    ],
  };

  return (
    <div className={s.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <a href="#main" className={s.skip}>Skip to content</a>
      <SaasHeader home="/" />
      <main id="main" tabIndex={-1}>
        <HomeAfs top={<SaasTop><AfsEstimator /></SaasTop>} calculator={false} />
      </main>
      <GlobalFooter home="/" />
      {/* Room for the phone action bar (Jadeed AI + written assessment), as in app/layout.tsx. */}
      <div className="h-[84px] md:hidden" aria-hidden="true" />
      <ChatWidget />
    </div>
  );
}
