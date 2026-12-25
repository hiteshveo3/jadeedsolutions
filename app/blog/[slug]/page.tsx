import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UsersIcon, HeartIcon, ZapIcon, TagIcon } from "@/components/icons";
const statIcons = [UsersIcon, TagIcon, HeartIcon, ZapIcon];
import { ArticleHero } from "@/components/blog/ArticleHero";
import { ApplyForm } from "@/components/home/ApplyForm";
import { ProgressCard, TocAccordion, RailCta, BackToTop } from "@/components/blog/ArticleUX";
import { RelatedPosts } from "@/components/blog/RelatedPosts";
import { ContentBlocks } from "@/components/longform/Blocks";
import { InlineMarkdown } from "@/components/longform/Markdown";
import { FaqCards } from "@/components/site/ui";
import { PaintedBanner, bannerButton, motifForTopic } from "@/components/site/PaintedBanner";
import { LongformSection } from "@/components/longform/Layout";
import { getAuthor } from "@/lib/authors";
import { formatDate, getPost, getToc, allPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { blogSeo } from "@/lib/seo-titles";

/** Posts with their own hand-built route under app/blog/<slug>. */
const customRoutes = new Set(["local-seo-google-ads-service-business", "download-public-instagram-photos-without-login"]);

export function generateStaticParams() {
  return allPosts.filter((p) => !customRoutes.has(p.slug)).map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const post = getPost(params.slug);
  if (!post) notFound();
  const url = `${siteConfig.url}/blog/${post.slug}`;
  const author = getAuthor(post.authorSlug);
  const seo = blogSeo[post.slug] ?? {};
  const title = seo.title ?? post.title;
  const description = seo.description ?? post.excerpt;
  return {
    // Long headlines drop the brand suffix, so Google shows the whole title.
    title: title.length > 43 ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    authors: [{ name: author.name, url: `${siteConfig.url}/author/${author.slug}` }],
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: [{ url: absolute(post.cover), alt: post.coverAlt ?? post.title }],
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [author.name],
      section: post.category,
    },
    twitter: { card: "summary_large_image", title, description, images: [absolute(post.cover)] },
  };
}

/** Absolute URL for covers stored under /public, as social cards and schema need. */
function absolute(src: string) {
  return src.startsWith("/") ? `${siteConfig.url}${src}` : src;
}

function plain(markdown: string) {
  return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "");
}

export default async function BlogPostPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const post = getPost(params.slug);
  if (!post || customRoutes.has(post.slug)) notFound();

  const url = `${siteConfig.url}/blog/${post.slug}`;
  const author = getAuthor(post.authorSlug);
    const toc = getToc(post);
  // When the article numbers its own sections, unnumbered ones (introduction, conclusion, FAQs)
  // get a blank marker instead of a list position that would clash with those numbers.
  const ownNumbers = toc.some((item) => /^\d+\.\s/.test(item.label));
  const unnumbered = ownNumbers ? { number: "" } : {};
  const contents = [
    ...toc.map((item) => {
      const numbered = item.label.match(/^(\d+)\.\s+(.*)$/);
      return numbered ? { id: item.id, label: numbered[2], number: numbered[1] } : { id: item.id, label: item.label, ...unnumbered };
    }),
    ...(post.faqs?.length ? [{ id: "faqs", label: "Frequently asked questions", ...unnumbered }] : []),
  ];

  // Sources cited by the post (first link of each), for the article's citation field.
  const citations = post.content.flatMap((b) => (b.type === "sources" ? b.items.map((i) => i.links[0]?.url).filter(Boolean) : []));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.excerpt,
        image: [absolute(post.cover)],
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        ...(citations.length ? { citation: citations } : {}),
        inLanguage: "en",
        articleSection: post.category,
        mainEntityOfPage: url,
        author: { "@type": "Person", name: author.name, url: `${siteConfig.url}/author/${author.slug}`, jobTitle: author.role },
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      ...(post.faqs?.length
        ? [{ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })) }]
        : []),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteConfig.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="relative w-full pb-16">
        <ArticleHero
          category={post.category}
          title={post.title}
          author={{ name: author.name, href: `/author/${author.slug}`, avatar: author.avatar, initials: author.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase() }}
          dateLabel={"Published " + formatDate(post.date)}
          readTime={post.readingTime}
          shortAnswer={post.shortAnswer ?? post.excerpt}
          image={post.cover}
          imageAlt={post.coverAlt ?? post.title}
          imageSize={post.coverSize}
          shareUrl={url}
          stats={post.stats?.slice(0, 4).map((st, i) => ({ icon: statIcons[i % statIcons.length], n: st.value, t: st.label }))}
        />

        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-10 px-5 pt-8 sm:px-6 lg:flex-row lg:gap-12">
          <div id="article-body" className="[&_[id]]:scroll-mt-28 w-full min-w-0 max-w-[780px] flex-1">
            {contents.length > 1 && (
              <TocAccordion links={contents.map((c, i) => ({ id: c.id, title: `${c.number ?? i + 1}. ${c.label}`.replace(/^\.\s*/, "") }))} />
            )}
            <ContentBlocks blocks={post.content} />

            {post.faqs && post.faqs.length > 0 && (
              <div className="mt-14 pt-2">
                <LongformSection id="faqs" title="Frequently asked questions">
                  <FaqCards items={post.faqs.map((faq) => ({ question: faq.q, answer: <InlineMarkdown>{faq.a}</InlineMarkdown> }))} />
                </LongformSection>
              </div>
            )}

            <div className="mt-8 flex gap-4 surface rounded-2xl p-5 sm:p-6">
              <Image src={author.avatar} alt={author.name} width={64} height={64} className="h-16 w-16 shrink-0 rounded-2xl object-cover" />
              <div>
                <p className="text-xs font-medium text-[#5a6156]">Written by</p>
                <Link href={`/author/${author.slug}`} className="mt-1 block text-lg font-semibold tracking-[-.02em] text-[#0b1f10] hover:text-[#2e7d3c]">{author.name}</Link>
                <p className="text-sm text-[#5a6156]">{author.role}</p>
                <p className="mt-2 text-sm leading-6 text-[#0b1f10]">{author.bio}</p>
              </div>
            </div>

            {/* End-of-article call to action, painted banner in the article's topic (19 Dec 2026). */}
            <div className="mt-10">
              <PaintedBanner
                as="h2"
                compact
                motif={motifForTopic(post.category)}
                title="Want this done for your business?"
                lead="We set it up and run it for you as a Growth Partnership. No setup fee. No monthly fee."
                actions={<a href="/apply?from=article" rel="noreferrer" className={bannerButton}>Apply for a partnership</a>}
              />
            </div>
            {/* The one site form at the article end (contact-flow decision B, 20 Dec 2026). */}
            <div id="apply" className="mt-6 scroll-mt-24">
              <ApplyForm placement="article" />
            </div>
          </div>

          <aside className="flex w-full flex-col gap-4 lg:sticky lg:top-[96px] lg:w-[330px] lg:flex-shrink-0">
            <ProgressCard minutes={Math.max(1, parseInt(post.readingTime) || 10)} />
            <RailCta href="/apply?from=article" />
          </aside>
        </div>
      </section>

      <BackToTop />

      <RelatedPosts slug={post.slug} />
    </>
  );
}
