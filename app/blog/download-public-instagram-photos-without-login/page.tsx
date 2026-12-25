"use client";

import { blogDate } from "@/lib/blog-calendar";
import { FaqCards } from "@/components/site/ui";
import React from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { articlePart1, articleFaqs, articlePart2 } from "./articleContent";
import { Screenshot } from "@/components/blog/Screenshot";
import { ArticleHero } from "@/components/blog/ArticleHero";
import { ProgressCard, TocAccordion, RailCta, BackToTop } from "@/components/blog/ArticleUX";
import { siteConfig } from "@/lib/site";
import { instagramFruitCover } from "@/lib/blog-cover-art";


const markdownComponents = {
  h2: ({ node, ...props }: any) => {
    const text = String(props.children);
    const match = text.match(/^(\d+)\.\s+(.*)/);
    if (match) {
      const sectionId = "section-" + match[1];
      return (
        <h2 id={sectionId} className="text-[25px] md:text-[27px] mt-16 mb-7 flex items-center gap-4 border-b border-white/[0.08] pb-4 font-semibold text-white scroll-mt-32">
          <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[#e6ecdc] text-[#0b1f10] text-[17px] font-semibold">
            {match[1]}
          </span>
          <span>{match[2]}</span>
        </h2>
      );
    }
    const cleanId = text.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return (
      <h2 id={cleanId} className="text-[25px] md:text-[27px] mt-16 mb-7 font-semibold text-white border-b border-white/[0.08] pb-4 scroll-mt-32" {...props} />
    );
  },
  h3: ({ node, ...props }: any) => (
    <h3 className="text-[20px] md:text-[21px] font-semibold text-white mt-10 mb-4" {...props} />
  ),
  p: ({ node, ...props }: any) =>
    node?.children?.some((child: any) => child.type === "element" && child.tagName === "img") ? (
      <div className="mb-6 leading-[1.8] text-white/83 font-normal text-[16.5px]" {...props} />
    ) : (
      <p className="mb-6 leading-[1.8] text-white/83 font-normal text-[16.5px]" {...props} />
    ),
  a: ({ node, ...props }: any) => (
    <a className="font-medium text-[#2e7d3c] underline-offset-4 hover:text-[#1f5a2c] hover:underline focus-visible:underline" {...props} />
  ),
  ul: ({ node, ...props }: any) => (
    <ul className="flex flex-col gap-3.5 mb-8 mt-3 pl-1" {...props} />
  ),
  li: ({ node, ...props }: any) => (
    <li className="flex items-start gap-3.5 text-white/83 text-[16px] leading-relaxed">
      <span className="flex-shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-white/[0.05] mt-1">
        <svg className="w-3 h-3 text-[#0b1f10]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </span>
      <span className="flex-1 font-normal" {...props} />
    </li>
  ),
  strong: ({ node, ...props }: any) => (
    <strong className="font-semibold text-white" {...props} />
  ),
  blockquote: ({ node, ...props }: any) => (
    <blockquote className="my-8 py-5 px-6 rounded-[16px] bg-[#f4f6ef] text-white/92 text-[17px] italic leading-relaxed" {...props} />
  ),
  table: ({ node, ...props }: any) => (
    <div className="jt-wrap my-8">
      <table className="jt jt-band" {...props} />
    </div>
  ),
  thead: ({ node, ...props }: any) => <thead {...props} />,
  th: ({ node, ...props }: any) => <th {...props} />,
  td: ({ node, ...props }: any) => <td {...props} />,
  tr: ({ node, ...props }: any) => <tr {...props} />,
  code: ({ node, className, children, ...props }: any) => (
    <code className={className || "bg-[#0b1f10]/[0.06] text-[#0b1f10] font-mono text-xs px-1.5 py-0.5 rounded font-semibold"} {...props}>
      {children}
    </code>
  ),
  pre: ({ node, children }: any) => (
    <div className="my-6 rounded-xl overflow-hidden border border-white/[0.08] bg-white/[0.05] text-white not-prose shadow-sm">
      <div className="p-4 overflow-x-auto text-xs md:text-sm font-mono leading-relaxed text-[#0b1f10] [&_code]:bg-transparent [&_code]:p-0 [&_code]:font-normal [&_code]:text-inherit">
        <pre>{children}</pre>
      </div>
    </div>
  ),
  img: ({ node, ...props }: any) =>
    props.src?.startsWith("/screenshots/") ? (
      <Screenshot id={props.src.slice(13, -5)} />
    ) : (
    <figure className="my-12 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.05] shadow-sm">
      <div className="relative w-full h-[280px] sm:h-[420px] bg-[#0b1f10]/[0.06] overflow-hidden">
        <img className="w-full h-full object-cover" {...props} alt={props.alt || "Article graphic"} />
      </div>
      {props.alt && (
        <figcaption className="py-3 px-5 text-[13.5px] text-white/68 font-medium bg-[#0b1f10]/[0.06] border-t border-white/[0.08] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#2e7d3c] flex-shrink-0" />
          <span>{props.alt}</span>
        </figcaption>
      )}
    </figure>
  )
};

const tocLinks = [
  { title: "Quick Summary", id: "quick-summary" },
  { title: "1. Why This Problem Happens", id: "section-1" },
  { title: "2. Public vs Rights to Reuse", id: "section-2" },
  { title: "3. Bulk vs Manual Downloading", id: "section-3" },
  { title: "4. The Tool: Instaloader", id: "section-4" },
  { title: "5. Installing Python on Windows", id: "section-5" },
  { title: "6. Anonymous Profile Download", id: "section-6" },
  { title: "7. Saved Folder Architecture", id: "section-7" },
  { title: "8. Downloading Reels", id: "section-8" },
  { title: "9. Business Profile HTTP 400", id: "section-9" },
  { title: "10. The Temporary Patch", id: "section-10" },
  { title: "11. Windows Py Launcher Fix", id: "section-11" },
  { title: "12. Images Are Only 20%", id: "section-12" },
  { title: "13. Build an Image Inventory", id: "section-13" },
  { title: "14. AI Coding Tools Workflow", id: "section-14" },
  { title: "15. Convert Heavy Images to WebP", id: "section-15" },
  { title: "16. Authentic Image SEO", id: "section-16" },
  { title: "17. Keyword Research First", id: "section-17" },
  { title: "18. Map Images to Pages", id: "section-18" },
  { title: "19. Give Every Image a Purpose", id: "section-19" },
  { title: "20. Image Selection Scoring", id: "section-20" },
  { title: "21. Build a Media Manifest", id: "section-21" },
  { title: "22. AI Works From Manifests", id: "section-22" },
  { title: "23. Complete Local SEO System", id: "section-23" },
  { title: "24. 800-Photo Real Project Example", id: "section-24" },
  { title: "25. AI Vision for Alt Text", id: "section-25" },
  { title: "26. Context from Captions", id: "section-26" },
  { title: "27. Case Studies from Sequences", id: "section-27" },
  { title: "28. Avoiding Thin Gallery Pages", id: "section-28" },
  { title: "29. Repeatable Media Pipeline", id: "section-29" },
  { title: "30. Updating Archives", id: "section-30" },
  { title: "31. Common Problems", id: "section-31" },
  { title: "32. AI-Assisted SEO Model", id: "section-32" },
  { title: "33. The Complete Workflow", id: "section-33" },
  { title: "34. Frequently Asked Questions", id: "section-34" },
  { title: "35. Final Takeaway", id: "section-35" },
];




export default function SingleBlogPage() {
  const url = `${siteConfig.url.replace(/\/$/, "")}/blog/download-public-instagram-photos-without-login`;
  return (
    <main className="min-h-screen bg-transparent">
      <section className="relative w-full pb-24 bg-transparent">
        <ArticleHero
          category="Development & SEO"
          title="How to Bulk Download Public Instagram Photos Without Login, and Turn Them Into an SEO-Ready Image Library"
          author={{ name: "Sameer Ahmad Basra", href: "/author/sameer-ahmad-basra", initials: "SB", avatar: "/team/sameer-ahmad-basra-2026.jpg" }}
          dateLabel={"Published " + new Date(blogDate("download-public-instagram-photos-without-login")).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
          readTime="20 min read"
          shortAnswer="Public Instagram media can be downloaded in bulk with a free open-source tool, no login needed. Only reuse photos you have the rights to. Then convert them to WebP, name and describe them properly, and map each one to a page so they help your local SEO."
          image={instagramFruitCover.src}
          imageAlt={instagramFruitCover.alt}
          imageSize={instagramFruitCover}
          shareUrl={url}
        />

        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-10 px-5 pt-8 sm:px-6 lg:flex-row lg:gap-12">
          <div id="article-body" className="[&_[id]]:scroll-mt-28 w-full min-w-0 max-w-[780px] flex-1">
            <TocAccordion links={tocLinks} />

            <div className="text-[16.5px] leading-relaxed text-white/88 font-normal">
              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {articlePart1}
              </ReactMarkdown>

              <h2 id="section-34" className="text-[25px] md:text-[27px] mt-16 mb-7 flex items-center gap-4 border-b border-white/[0.08] pb-4 font-semibold text-white scroll-mt-32">
                <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-[#e6ecdc] text-[#0b1f10] text-[17px] font-semibold">34</span>
                <span>Frequently Asked Questions</span>
              </h2>
              <div className="mb-12">
                <FaqCards items={articleFaqs} openFirst={false} />
              </div>

              <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
                {articlePart2}
              </ReactMarkdown>
            </div>
          </div>

          <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-[96px] lg:w-[330px] lg:flex-shrink-0">
            <ProgressCard minutes={20} />
            <RailCta />
          </aside>
        </div>
      </section>

      <BackToTop />


    </main>
  );
}
