import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  HugeiconsIcon,
  ArrowRightIcon,
  CalendarIcon,
  ClockIcon,
  MailIcon,
} from "@/components/icons";
import { authors, getAuthor, allAuthors } from "@/lib/authors";
import { getPostsByAuthor, formatDate } from "@/lib/blog";
import { CategoryTile } from "@/components/blog/CategoryTile";
import { siteConfig } from "@/lib/site";
import { Breadcrumbs } from "@/components/site/ui";

export function generateStaticParams() {
  return allAuthors().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  const author = authors[params.slug];
  if (!author) return {};
  const title = `${author.name}: articles`;
  const description = `Articles by ${author.name}, founder of Jadeed Solutions, on SEO, websites, software and growth for service businesses.`;
  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/author/${author.slug}` },
    openGraph: {
      type: "profile",
      title,
      description,
      images: [author.avatar],
    },
  };
}

export default async function AuthorPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const author = authors[params.slug];
  if (!author) notFound();

  const posts = getPostsByAuthor(author.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/author/${author.slug}/#person`,
    name: author.name,
    url: `${siteConfig.url}/author/${author.slug}`,
    jobTitle: author.role,
    image: `${siteConfig.url}${author.avatar}`,
    description: author.longBio,
    sameAs: author.socials?.filter((social) => social.label === "LinkedIn").map((social) => social.href),
    knowsAbout: ["Technical SEO", "Local SEO", "Google Search Console", "Conversion websites", "AI-first content strategy"],
    homeLocation: { "@type": "Place", name: author.location },
    worksFor: { "@id": `${siteConfig.url}/#organization`, name: siteConfig.name },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Breadcrumb for Google only; the visible trail was removed (19 Dec 2026). */}
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: author.name }]} />

      <div className="bg-transparent pb-20 pt-28 text-white">
        <div className="container py-10 md:py-14">

          {/* Profile header */}
          <div className="grid overflow-hidden rounded-[18px] bg-white/[0.05] text-white lg:grid-cols-[.7fr_1.3fr]">
            <div className="relative min-h-[380px] bg-[#e6ecdc]">
            <Image
              src={author.avatar}
              alt={`${author.name}, Founder and CEO of Jadeed Solutions`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-top"
            />
            </div>
            <div className="p-7 sm:p-10 lg:p-12">
              <span className="inline-flex items-center rounded-[10px] tint-tag px-3 py-1 text-xs font-medium">
                Founder profile
              </span>
              <h1 className="mt-4 font-sans text-4xl font-medium tracking-[-.045em] md:text-6xl">
                Articles by {author.name}
              </h1>
              <p className="mt-2 font-medium text-[#0b1f10]">{author.role}</p>
              <p className="mt-5 max-w-2xl leading-7 text-white/70">{author.longBio}</p>

              {author.highlights && author.highlights.length > 0 && (
                <ul className="mt-6 grid gap-3 text-left text-sm text-white/75 sm:grid-cols-2">
                  {author.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[10px] bg-[#2e7d3c]" />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href="/sameer-ahmad-basra"
                  className="inline-flex items-center gap-1.5 rounded-[10px] bg-[#a6e22e] px-4 py-2 text-sm font-medium text-[#0b1f10] transition-colors hover:bg-[#98d420]"
                >
                  Read Full Founder Story →
                </Link>
                {author.socials && author.socials.length > 0 && author.socials.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    target={s.label === "LinkedIn" ? "_blank" : undefined}
                    rel={s.label === "LinkedIn" ? "noreferrer" : undefined}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-white/10 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/[0.08] hover:text-[#0b1f10]"
                  >
                    {s.label === "Email" && (
                      <HugeiconsIcon icon={MailIcon} size={15} />
                    )}
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Posts */}
          <section className="mt-12">
            <div className="mb-6 flex items-end justify-between">
              <h2 className="font-sans text-3xl font-medium tracking-[-.035em] text-white">
                Articles by {author.name.split(" ")[0]}
              </h2>
              <span className="text-sm text-white/62">
                {posts.length} {posts.length === 1 ? "article" : "articles"}
              </span>
            </div>

            {posts.length === 0 ? (
              <p className="rounded-[10px] border border-white/[0.08] bg-white/[0.05] p-8 text-center text-white/62">
                No articles yet — check back soon.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((p) => (
                  <Link
                    key={p.slug}
                    href={`/blog/${p.slug}`}
                    className="group overflow-hidden rounded-2xl card-lift surface"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden">
                      <CategoryTile cover={p.cover} category={p.category} readingTime={p.readingTime} fill />
                    </div>
                    <div className="p-5">
                      <span className="inline-flex rounded-full tint-tag px-2.5 py-0.5 text-xs font-semibold">
                        {p.category}
                      </span>
                      <h3 className="mt-3 font-display text-base font-semibold leading-snug text-white group-hover:text-[#0b1f10]">
                        {p.title}
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/62">
                        <span className="inline-flex items-center gap-1.5">
                          <HugeiconsIcon icon={CalendarIcon} size={14} />
                          <time dateTime={p.date}>{formatDate(p.date)}</time>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <HugeiconsIcon icon={ClockIcon} size={14} />
                          {p.readingTime}
                        </span>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#0b1f10]">
                        Read article
                        <HugeiconsIcon
                          icon={ArrowRightIcon}
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}
