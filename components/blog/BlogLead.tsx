import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon, ArrowRightIcon } from "@/components/icons";
import type { PostCardData } from "@/components/blog/PostCard";

const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b1f10]";

/** The blog's first screen: one large picture with a white card resting on it, and the newest
 *  three articles beside it (owner, 19 Dec 2026). */
export function BlogLead({ lead, latest }: { lead: PostCardData; latest: PostCardData[] }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.62fr)_minmax(0,1fr)]">
      <Link href={`/blog/${lead.slug}`} className={`card-lift group relative flex flex-col overflow-hidden rounded-[20px] bg-[#014b15] justify-between ${focusRing}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Image src={lead.cover} alt="" width={1536} height={1024} sizes="(min-width:1024px) 720px, 100vw" priority className="h-auto w-full" />
        <div className="relative z-10 mx-3 mb-3 mt-3 flex items-end justify-between gap-5 rounded-[16px] bg-[#ffffff] p-5 sm:mx-4 sm:mb-4 sm:p-6 lg:mt-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[14px] text-[#5a6156]">
              <span className="tint-tag rounded-full px-2.5 py-0.5 text-[13px] font-medium">Featured</span>
              <span>{lead.category}</span>
              <span aria-hidden="true" className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">{lead.readingTime}</span>
            </div>
            <h2 className="mt-3 text-[24px] leading-[1.18] text-[#0b1f10] [text-wrap:balance] sm:text-[28px]">{lead.title}</h2>
          </div>
          <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#e6ecdc] text-[#0b1f10] transition-colors group-hover:bg-[#143c1f] group-hover:text-[#f4f7ee]">
            <HugeiconsIcon icon={ArrowRightIcon} size={20} />
          </span>
        </div>
      </Link>

      <section aria-labelledby="latest-articles" className="flex flex-col">
        <h2 id="latest-articles" className="sr-only">Latest articles</h2>
        <ul className="grid flex-1 gap-3 md:grid-cols-3 lg:grid-cols-1 lg:gap-4">
          {latest.map((p) => (
            <li key={p.slug} className="flex">
              <Link href={`/blog/${p.slug}`} className={`card-lift surface flex w-full items-center gap-4 rounded-[16px] p-3 md:flex-col md:items-stretch lg:flex-row lg:items-center ${focusRing}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <Image src={p.cover} alt="" width={180} height={120} sizes="(min-width:1024px) 160px, (min-width:768px) 30vw, 112px" className="h-auto w-28 shrink-0 rounded-[10px] md:w-full lg:w-[160px]" />
                <span className="min-w-0 py-1 pr-2">
                  <span className="block text-[13px] text-[#5a6156]">{p.category}</span>
                  <span className="mt-1 line-clamp-3 text-[17px] leading-[1.3] text-[#0b1f10]">{p.title}</span>
                  <span className="mt-2 block text-[13px] text-[#5a6156]"><time dateTime={p.date}>{p.dateLabel}</time></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
