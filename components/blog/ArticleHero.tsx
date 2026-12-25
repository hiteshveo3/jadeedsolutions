import Link from "next/link";
import Image from "next/image";
import { HugeiconsIcon, ZapIcon, type IconSvgElement } from "@/components/icons";
import { ShareRow } from "@/components/blog/ShareRow";

export const cardCls = "surface rounded-2xl";
export const tileCls = "grid h-10 w-10 place-items-center rounded-xl bg-[#e9f5c9] text-[#0b1f10]";

export type HeroStat = { icon: IconSvgElement; n: string; t: string };

/** Two-column article hero (Best One layout): text left, image right, then share row and key numbers. */
export function ArticleHero({
  category,
  title,
  author,
  dateLabel,
  readTime,
  proof,
  shortAnswer,
  image,
  imageAlt,
  imageSize,
  shareUrl,
  stats,
}: {
  category: string;
  title: string;
  author: { name: string; href: string; initials: string; avatar?: string; role?: string };
  dateLabel: string;
  readTime: string;
  proof?: string;
  shortAnswer: string;
  image: string;
  imageAlt: string;
  imageSize?: { width: number; height: number };
  shareUrl: string;
  stats?: HeroStat[];
}) {
  return (
    <div className="mx-auto max-w-[1200px] px-5 pt-6 pb-6 sm:px-6 sm:pt-8">
      <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <h1 className="mb-5 text-balance text-[32px] font-normal leading-[1.1] tracking-tight text-[#0b1f10] sm:text-[38px] md:text-[44px]">{title}</h1>

          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2">
            <Link href={author.href} className="group inline-flex items-center gap-2.5">
              {author.avatar ? (
                <Image src={author.avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2 ring-[#e9f5c9]" />
              ) : (
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e9f5c9] text-[12px] font-semibold text-[#0b1f10]" aria-hidden="true">{author.initials}</span>
              )}
              <span className="leading-tight">
                <span className="block text-[15px] font-medium text-[#0b1f10] group-hover:text-[#2e7d3c]">{author.name}</span>
                <span className="block text-[13px] text-[#5a6156]">
                  {dateLabel}
                  <span aria-hidden="true"> · </span>
                  {readTime}
                  {proof && (
                    <>
                      <span aria-hidden="true"> · </span>
                      {proof}
                    </>
                  )}
                </span>
              </span>
            </Link>
          </div>

          <aside aria-label="Short answer" className="rounded-2xl border border-[#dfe6d6] bg-[#f4f6ef] p-5">
            <div className="mb-2 flex items-center gap-2.5 text-[13px] font-semibold text-[#0b1f10]">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#ffffff]"><HugeiconsIcon icon={ZapIcon} size={16} /></span>
              Short answer
            </div>
            <p className="text-[16px] leading-[1.65] text-[#0b1f10]">{shortAnswer}</p>
          </aside>
        </div>
        {imageSize ? (
          <Image src={image} alt={imageAlt} width={imageSize.width} height={imageSize.height} unoptimized={image.endsWith(".png")} sizes="(min-width: 1024px) 540px, 100vw" className="h-auto w-full rounded-3xl border border-[#dfe6d6]" priority />
        ) : (
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#dfe6d6] bg-[#f4f6ef] lg:aspect-auto lg:h-[440px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" />
          </div>
        )}
      </div>

      <div className="mt-7 flex items-center border-y border-[#dfe6d6] py-3">
        <ShareRow url={shareUrl} title={title} />
      </div>

      {stats && stats.length > 0 && (
        <ul aria-label="Key numbers" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map((s) => (
            <li key={s.n + s.t} className={cardCls + " p-4"}>
              <span className={tileCls}><HugeiconsIcon icon={s.icon} size={20} /></span>
              <div className="mt-4 text-[28px] font-normal leading-none text-[#0b1f10] sm:text-[30px]">{s.n}</div>
              <div className="mt-2 text-[12.5px] leading-snug text-[#5a6156]">{s.t}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
