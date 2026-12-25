/* Global footer (19 Dec 2026, rebuilt on the Ultahost footer structure at the owner's request).

   Top row: the brand on the left, round social marks in their own brand
   colours on the right, then a fine rule. Below: five link columns with a strong heading and plain
   links, a small pill badge beside a link where one helps. Then the founder panel with the latest
   articles beside it, the
   office and Trustpilot line, and the legal line.
   `home` is the homepage path, as in GlobalHeader. A server component: only the phone accordion
   (FooterColumn) hydrates. */
import { Wordmark } from "@/components/Wordmark";
import Image from "next/image";
import { ArrowRight, Clock, Location, Sms, Star1 } from "@/components/glyphs";
import { applyCta, footerGroups } from "@/lib/global-nav";
import { siteConfig } from "@/lib/site";
import { trustpilotAggregate } from "@/lib/reviews";
import { industries } from "@/lib/industries";
import { plumbersGuide } from "@/lib/guide-content/plumbers";
import { cleanersGuide } from "@/lib/guide-content/cleaners";
import { choosingGuide } from "@/lib/guide-content/choosing";
import { FooterColumn } from "./FooterColumn";
import { FooterInsights } from "./FooterInsights";
import f from "./footer.module.css";

type FootLink = { label: string; href: string; badge?: string; callout?: string };

/* Official marks (Simple Icons, CC0) set white on a circle of the platform's colour. */
const SOCIAL = [
  {
    name: "Facebook",
    url: siteConfig.social.facebook,
    bg: "#0866FF",
    glyph: <path fill="#fff" d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.03.28-1.73 1.76-1.73Z" />,
  },
  {
    name: "LinkedIn",
    url: siteConfig.social.linkedin,
    bg: "#0A66C2",
    glyph: <path fill="#fff" d="M7.2 9.4H4.6V18h2.6V9.4ZM5.9 5.2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM19.4 13.3c0-2.4-.5-4.1-3.3-4.1-1.3 0-2.2.7-2.6 1.4h-.03V9.4H11V18h2.6v-4.3c0-1.1.2-2.2 1.6-2.2s1.4 1.3 1.4 2.3V18h2.7l.1-4.7Z" />,
  },
  {
    name: "Instagram",
    url: siteConfig.social.instagram,
    bg: "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
    glyph: (
      <g fill="none" stroke="#fff" strokeWidth="1.8">
        <rect x="5" y="5" width="14" height="14" rx="4.2" />
        <circle cx="12" cy="12" r="3.3" />
        <circle cx="16.4" cy="7.6" r=".6" fill="#fff" stroke="none" />
      </g>
    ),
  },
  {
    name: "YouTube",
    url: siteConfig.social.youtube,
    bg: "#FF0000",
    glyph: <path fill="#fff" d="M9.2 7v10l8.3-5-8.3-5Z" />,
  },
];

export function GlobalFooter({ home = "/" }: { home?: string }) {
  const apply = applyCta(home);
  const [partnerships, capabilities, company] = footerGroups(home);
  const columns: { title: string; links: FootLink[] }[] = [
    partnerships,
    capabilities,
    {
      title: "Industries",
      links: [...industries.slice(0, 6).map((i) => ({ label: i.navLabel, href: `/industries/${i.slug}` })), { label: "All industries", href: "/industries" }],
    },
    {
      title: "Resources",
      links: [
        { label: "Guide for plumbers", href: `/guides/${plumbersGuide.slug}` },
        { label: "Guide for cleaners", href: `/guides/${cleanersGuide.slug}` },
        { label: "Website, SEO or app?", href: `/guides/${choosingGuide.slug}` },
        { label: "Profit-share handbook", href: "/profit-share-handbook" },
        { label: "Case studies", href: "/portfolio" },
        { label: "Free tools", href: "/tools", badge: "2-min check" },
      ],
    },
    { title: "Company", links: [...company.links.filter((l) => l.href !== "/tools"), { label: "Partnership", href: apply.href, callout: "Apply now" }] },
  ];

  return (
    <footer className={f.foot}>
      {/* No JavaScript: the phone accordion cannot open, so show every list. */}
      <noscript><style>{"[data-foot-panel]{display:grid!important}"}</style></noscript>
      <div className={f.wrap}>
        <div className={f.topRow}>
          <div className={f.brandRow}>
            <a href={home} className={f.brand}>
              <Wordmark size={26} />
            </a>
          </div>
          <ul className={f.social} aria-label="Social profiles">
            {SOCIAL.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className={f.socialLink} style={{ background: s.bg }} aria-label={`${s.name} (opens in a new tab)`}>
                  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">{s.glyph}</svg>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className={f.cols}>
          {columns.map((c) => (
            <FooterColumn key={c.title} title={c.title}>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className={f.link}>
                    {l.label}
                    {l.badge && <span className={f.badge}><Clock size={14} color="currentColor" variant="Linear" aria-hidden="true" />{l.badge}</span>}
                    {l.callout && <span className={f.callout}>{l.callout}</span>}
                  </a>
                </li>
              ))}
            </FooterColumn>
          ))}
        </div>

        <div className={f.panels}>
        <section className={f.founder} aria-label="Talk to the founder">
          <a href="/sameer-ahmad-basra" className={f.photo}>
            <Image src="/team/sameer-ahmad-basra-2026.jpg" alt="Sameer Ahmad Basra, founder of Jadeed Solutions" width={224} height={224} />
          </a>
          <div className={f.founderText}>
            <p className={f.founderTitle}>Talk to Sameer, the founder</p>
            <p>Tell us your trade and area. We show you what is holding back your calls and what to fix first.</p>
          </div>
          <div className={f.actions}>
            <a href={apply.href} className={f.primary}>{apply.label}<ArrowRight size={18} color="currentColor" variant="Linear" aria-hidden="true" /></a>
            <a href={`mailto:${siteConfig.email}`} className={f.secondary}><Sms size={18} color="currentColor" variant="Linear" aria-hidden="true" />{siteConfig.email}</a>
          </div>
        </section>
        <FooterInsights />
        </div>

        <div className={f.proof}>
          <address><Location size={18} color="currentColor" variant="Linear" aria-hidden="true" />{siteConfig.address}</address>
          <a href={trustpilotAggregate.url} target="_blank" rel="noopener noreferrer">
            <Star1 size={18} color="currentColor" variant="Linear" aria-hidden="true" />
            {trustpilotAggregate.score}/5 {trustpilotAggregate.label}
            <span className={f.sr}> (opens in a new tab)</span>
          </a>
        </div>

        <div className={f.bottom}>
          <span>© {new Date().getFullYear()} Jadeed Solutions. Founded {siteConfig.founded}.</span>
          <ul>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms</a></li>
            <li><a href="/site-map">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
