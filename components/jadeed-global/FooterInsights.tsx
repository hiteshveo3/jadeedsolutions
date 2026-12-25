/* Footer art tile (19 Dec 2026): the two newest articles as white cards on painted bands in our own
   greens. Tag, date and title only; every value comes from lib/blog. A server component. */
import { livePosts } from "@/lib/blog";
import f from "./footer.module.css";

/** "15 Dec 2026": short, so the tag and the date share one line on a phone. Fixed to UTC. */
const shortDate = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function FooterInsights() {
  const latest = livePosts().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 2);
  return (
    <section className={f.art} aria-label="Latest articles">
      <svg className={f.artBg} viewBox="0 0 480 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="480" height="280" fill="#2e7d3c" />
        <path fill="#143c1f" d="M0 0h300C250 62 150 70 92 128 52 168 40 214 0 236Z" />
        <path fill="#a6e22e" d="M480 0v92c-70 8-112 52-186 66-84 16-140 52-176 122H44c34-92 104-140 184-166C304 90 340 42 356 0Z" />
        <path fill="#d9e3cc" d="M480 128v56c-66 4-104 30-142 96h-62c36-92 112-146 204-152Z" />
        <g fill="none" stroke="#f7f9ef" strokeWidth="1.5">
          <path d="M150-10 330 290M270-10 490 130M-10 120 190 290" />
        </g>
      </svg>
      {latest.map((p) => (
        <a key={p.slug} href={`/blog/${p.slug}`} className={f.note}>
          <span className={f.noteTop}>
            <span className="tint-tag whitespace-nowrap rounded-full px-2.5 py-0.5 text-[13px] font-medium">{p.category}</span>
            <time dateTime={p.date}>{shortDate(p.date)}</time>
          </span>
          <span className={f.noteTitle}>{p.title}</span>
        </a>
      ))}
    </section>
  );
}
