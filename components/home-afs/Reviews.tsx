/* Reviews (owner, 22 Dec 2026: "make it fully modern"). One quote leads, large; the others stand beside it; the
   ratings close it with each platform's own logo. Every quote is the client's wording, unchanged from the earlier
   version: the marks only point at words already in it. Nothing rotates or hides, so all of it can be read. */
import { ClutchLogo, FacebookLogo, TrustpilotLogo } from "@/components/BrandLogos";
import { ExportSquare } from "@/components/glyphs";
import { trustpilotAggregate } from "@/lib/reviews";
import { siteConfig } from "@/lib/site";
import { SectionHead, Stars, ic, section, wrap } from "./ui";
import s from "./reviews.module.css";

export type Quote = { text: [string, string, string]; by: string; where: string; note?: string; Logo?: typeof ClutchLogo };
export const quotes: Quote[] = [
  { text: ["Monthly SEO fees were hard for us. ", "Paying 10% after bookings was the model that made sense,", " and Jadeed delivered the full stack: website, app, SEO and ads."], by: "Abdullah Bin Mustafa", where: "Client testimonial, Alpha Movers, London", note: "Joined on our earlier terms (10% of each paid invoice)." },
  { text: ["Their SEO work is excellent and ", "helped bring my business to the first page", " despite strong competition in Abu Dhabi."], by: "Just Shine Cleaning Services", where: "The client's own words, public review on Trustpilot", Logo: TrustpilotLogo },
  { text: ["They developed my website ", "exactly how I wanted.", " Their technical skills are strong, and the way they handle UI/UX is outstanding."], by: "Ather Javed", where: "Shortened excerpt, public review on Trustpilot", Logo: TrustpilotLogo },
  { text: ["The team managed the project ", "professionally and efficiently.", " Their technical expertise, creativity and responsiveness stood out."], by: "CEO, Kamboh Tech Solutions", where: "Review summary, not a direct quote, from Clutch", Logo: ClutchLogo },
];
export const ratings = [
  { name: "Trustpilot", Logo: TrustpilotLogo, score: trustpilotAggregate.score, detail: `from ${trustpilotAggregate.count} reviews`, href: trustpilotAggregate.url },
  { name: "Clutch", Logo: ClutchLogo, score: "5.0", detail: "from 1 review", href: siteConfig.clutchUrl },
  { name: "Facebook", Logo: FacebookLogo, score: "", detail: "Recommendations", href: siteConfig.facebookReviewsUrl },
];

export function Reviews() {
  return (
    <section id="reviews" className={section} aria-labelledby="h-reviews">
      <div className={wrap}>
        <SectionHead id="h-reviews" eyebrow="Reviews" title="What owners say after" accent="working with us." link={{ href: trustpilotAggregate.url, label: "Read on Trustpilot", external: true }} />
        <ul className={s.grid}>
          {quotes.map(({ text, by, where, note, Logo }) => (
            <li key={by}>
              <figure>
                <blockquote>{text[0]}<mark>{text[1]}</mark>{text[2]}</blockquote>
                <figcaption>
                  {Logo && <Logo className={s.logo} />}
                  <span><b>{by}</b><small>{where}</small>{note && <small>{note}</small>}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <ul className={s.ratings} aria-label="Read more reviews">
          {ratings.map(({ name, Logo, score, detail, href }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noopener">
                <Logo className={s.mark} />
                <span className={s.name}><b>{name}</b><small>{detail}</small></span>
                {score && <span className={s.score}><b>{score}</b><Stars value={Number(score)} size={16} /></span>}
                <ExportSquare size={18} {...ic} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
