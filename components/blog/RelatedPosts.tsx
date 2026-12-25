import Link from "next/link";
import { HugeiconsIcon, ArrowRightIcon } from "@/components/icons";
import { PostCard } from "@/components/blog/PostCard";
import { formatDate, getRelatedPosts } from "@/lib/blog";

/** Posts with their own hand-built route under app/blog/<slug>. */
const customRoutes = new Set(["local-seo-google-ads-service-business", "download-public-instagram-photos-without-login"]);

/** "Keep reading": three real related posts as thumbnail cards. Server-rendered. */
export function RelatedPosts({ slug }: { slug: string }) {
  const related = getRelatedPosts(slug)
    .filter((p) => p.content.length > 1 || customRoutes.has(p.slug))
    .slice(0, 3);
  if (related.length === 0) return null;
  return (
    <section className="bg-[#f4f6ef] py-14 sm:py-20" aria-labelledby="related-heading">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="related-heading" className="text-[28px] font-normal tracking-[-.02em] text-[#0b1f10] sm:text-[34px]">Keep reading</h2>
          <Link href="/blog" className="group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-[#0b1f10]">
            All articles <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <PostCard
              key={p.slug}
              post={{ slug: p.slug, title: p.title, category: p.category, readingTime: p.readingTime, cover: p.cover, date: p.date, dateLabel: formatDate(p.date) }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
