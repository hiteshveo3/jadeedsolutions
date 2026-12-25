import Image from "next/image";
import Link from "next/link";

export type PostCardData = {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  cover: string;
  date: string;
  dateLabel: string;
};

/** Article card: one thumbnail, category and reading time, title, date. No excerpt; a soft lift on hover, no border. */
export function PostCard({ post, headingLevel = "h3" }: { post: PostCardData; headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden card-lift surface rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10]"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-[#f4f6ef]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {post.cover.startsWith("/") ? <Image src={post.cover} alt="" fill sizes="(max-width: 767px) 94vw, (max-width: 1024px) 45vw, 380px" className="object-contain" /> : <img src={post.cover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span className="tint-tag rounded-full px-2.5 py-0.5 text-[13px] font-medium">{post.category}</span>
          <time dateTime={post.date} className="text-[13px] text-[#5a6156]">{post.dateLabel}</time>
        </div>
        <H className="mt-3 text-[18px] font-medium leading-snug tracking-[-.01em] text-[#0b1f10] group-hover:text-[#2e7d3c]">{post.title}</H>
        <span className="mt-auto pt-4 text-[13px] text-[#5a6156]">{post.readingTime}</span>
      </div>
    </Link>
  );
}
