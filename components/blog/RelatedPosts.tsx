import Link from "next/link";
import { HugeiconsIcon, ArrowRightIcon } from "@/components/icons";
import { getRelatedPosts } from "@/lib/blog";
import { BlogCover } from "@/components/blog/BlogCover";

export function RelatedPosts({ slug }: { slug: string }) {
  const related = getRelatedPosts(slug);
  if (!related.length) return null;
  return (
    <section className="bg-transparent py-14 sm:py-20" aria-labelledby="related-heading">
      <div className="container max-w-[1200px]">
        <div className="flex items-end justify-between gap-4">
          <h2 id="related-heading" className="text-[28px] font-semibold tracking-[-.035em] sm:text-4xl">Keep reading</h2>
          <Link href="/blog" className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#BEF70A]">
            All articles <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {related.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group flex flex-col rounded-[24px] border border-white/[0.08] bg-white/[0.05] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[0.09]">
              <BlogCover post={p} className="mb-4 rounded-xl" />
              <span className="text-xs font-bold uppercase tracking-[.12em] text-[#BEF70A]">{p.category} · {p.readingTime}</span>
              <h3 className="mt-3 text-lg font-semibold leading-snug tracking-[-.02em]">{p.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/68">{p.excerpt}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-[#BEF70A]">
                Read article <HugeiconsIcon icon={ArrowRightIcon} size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
