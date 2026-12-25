"use client";
/* A row of CTA library cards for live pages. Each card's button goes to hrefFor(n) unless an href is given.
   Usage: <CardSection kicker="Pricing" title="..." cards={[2, 36, 20]} /> */
import { CtaCardNumber, hrefFor, type themes } from "./CtaLibrary";
import v from "@/components/home/v3.module.css";
import c from "./section.module.css";

type Card = number | { n: number; href?: string; theme?: (typeof themes)[number] };

/* `here`: the page this row sits on. A button that would only reopen it is left out (brief F15). */
export function CardSection({ kicker, title, lead, cards, tone = "white", id, here }: { kicker?: string; title?: string; lead?: string; cards: Card[]; tone?: "white" | "sage"; id?: string; here?: string }) {
  return (
    <section id={id} className={`${c.root} ${v.section} ${tone === "sage" ? v.sage : ""}`}>
      <div className={v.wrap}>
        {(title || kicker) && (
          <div className={v.sHead}>
            {kicker && <p className={v.kicker}>{kicker}</p>}
            {title && <h2>{title}</h2>}
            {lead && <p className={v.lead}>{lead}</p>}
          </div>
        )}
        <div className={c.grid} data-count={cards.length}>
          {cards.map((x) => {
            const it: { n: number; href?: string; theme?: (typeof themes)[number] } = typeof x === "number" ? { n: x } : x;
            const href = it.href ?? hrefFor(it.n);
            return <CtaCardNumber key={it.n} n={it.n} href={here && href.split("#")[0] === here ? "" : href} theme={it.theme} />;
          })}
        </div>
      </div>
    </section>
  );
}
