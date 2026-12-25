/**
 * Local SEO + Google Ads guide, on the shared article layout (components/article).
 * The words come unchanged from articleContent.ts; this file only groups the 61 sections into parts.
 */
import { blogDate } from "@/lib/blog-calendar";
import Image from "next/image";
import { FaqCards } from "@/components/site/ui";
import { ArticleLayout, type ArticlePart, type ArticleSection } from "@/components/article/ArticleLayout";
import { ArticleMarkdown } from "@/components/article/ArticleMarkdown";
import { countWords, splitSections, type MdSection } from "@/components/article/content";
import { getAuthor } from "@/lib/authors";
import { siteConfig } from "@/lib/site";
import { localSeoAdsCover } from "@/lib/blog-cover-art";
import { articleFaqs, articlePart1, articlePart2 } from "./articleContent";

const SLUG = "local-seo-google-ads-service-business";

const one = splitSections(articlePart1);
const two = splitSections(articlePart2);
const all: MdSection[] = [...one.sections, ...two.sections];

const toSection = (m: MdSection): ArticleSection => ({
  id: m.id,
  title: m.num ? `${m.num}. ${m.title}` : m.title,
  nav: m.title,
  words: countWords(m.title + " " + m.body),
  content: (
    <>
      {m.num === 2 && (
        <Image
          src="/blog/local-seo-and-google-ads-cover.webp"
          unoptimized
          alt="A Google removals search with sponsored and local results and an enlarged search detail"
          width={1600}
          height={1067}
          sizes="(min-width: 1000px) 880px, 100vw"
          className="mb-6 h-auto w-full rounded-xl"
        />
      )}
      <ArticleMarkdown>{m.body}</ArticleMarkdown>
    </>
  ),
});

const range = (from: number, to: number) => all.filter((m) => m.num && m.num >= from && m.num <= to).map(toSection);

const faqWords = countWords(articleFaqs.map((f) => `${f.question} ${f.answer}`).join(" "));
const faqSection: ArticleSection = {
  id: "section-59",
  title: "59. Frequently Asked Questions",
  nav: "Frequently Asked Questions",
  words: faqWords,
  content: <FaqCards items={articleFaqs} openFirst={false} />,
};

const quick = all.find((m) => m.id === "quick-summary");

const parts: ArticlePart[] = [
  {
    id: "introduction",
    title: "Introduction",
    lead: <ArticleMarkdown>{one.intro}</ArticleMarkdown>,
    leadWords: countWords(one.intro),
    sections: quick ? [toSection(quick)] : [],
  },
  { id: "part-1", number: 1, title: "How local customers search", summary: "Why local marketing works differently, and the path from a search to a booked job.", sections: range(1, 2) },
  { id: "part-2", number: 2, title: "Local SEO and your Business Profile", summary: "The profile, service pages, landing pages and keyword intent that earn steady visibility.", sections: range(3, 11) },
  { id: "part-3", number: 3, title: "Google Ads with precision", summary: "Match types, campaign structure, negative keywords and geographic targeting.", sections: range(12, 18) },
  { id: "part-4", number: 4, title: "Conversion, trust and reviews", summary: "Turning visits into calls: testing, friction, mobile, trust and the review flywheel.", sections: range(19, 25) },
  { id: "part-5", number: 5, title: "Tracking and unit economics", summary: "Call tracking, offline conversions and the move from cost per click to cost per customer.", sections: range(26, 35) },
  { id: "part-6", number: 6, title: "SEO and Ads working together", summary: "Sharing data between channels, local content, internal links, structured data and reporting.", sections: range(36, 46) },
  { id: "part-7", number: 7, title: "Planning and decisions", summary: "The 90-day framework, common mistakes, the core equation and when to change ad spend.", sections: range(47, 58) },
  { id: "part-8", number: 8, title: "Questions and checklist", summary: "Answers to common questions, the full checklist and the final takeaway.", sections: [faqSection, ...range(60, 61)] },
];

export default function SingleBlogPage() {
  const url = `${siteConfig.url.replace(/\/$/, "")}/blog/${SLUG}`;
  return (
    <main className="min-h-screen bg-[#ffffff]">
      <ArticleLayout
        title="How to Scale Your Local Service Business With Precision Marketing"
        category="Local SEO & Ads"
        author={getAuthor()}
        published={blogDate("local-seo-google-ads-service-business")}
        shortAnswer="Local customers search with intent. Win them with a complete Business Profile, one landing page per service and area, tightly matched Google Ads, and call tracking so you know what each lead costs. Ads can bring leads in days. Local SEO takes three to six months."
        image={{ ...localSeoAdsCover, preserveAspectRatio: true }}
        parts={parts}
        shareUrl={url}
      />
    </main>
  );
}
