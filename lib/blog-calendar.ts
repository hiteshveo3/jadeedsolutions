// Publication dates are editorial slots. An article is public from 00:00 on its date, Pakistan time.
// Keep slugs fixed when editing the copy so that earlier articles never move.
// The newest week may hold one post until its Thursday article is written.
const weeks: readonly (readonly [tuesday: string, first: string, second?: string])[] = [
  ["2026-08-11", "google-ads-roi-fundamentals", "why-nextjs-for-marketing-sites"],
  ["2026-08-18", "seo-checklist-2026", "modern-local-seo-roadmap-service-business"],
  ["2026-08-25", "local-seo-google-ads-service-business", "download-public-instagram-photos-without-login"],
  ["2026-09-01", "how-to-use-icons-mobile-apps-websites", "seo-for-local-service-business-step-by-step"],
  ["2026-09-08", "best-icon-libraries-mobile-apps-websites", "how-to-talk-to-app-clients-restaurant-example"],
  ["2026-09-15", "why-website-traffic-is-not-business-growth", "why-more-enquiries-do-not-mean-better-conversion"],
  ["2026-09-22", "connecting-marketing-and-operational-data", "response-time-and-booking-outcomes"],
  ["2026-09-29", "seasonal-variation-in-local-service-demand", "quotation-value-and-acceptance"],
  ["2026-10-06", "hidden-limits-of-website-analytics", "recorded-lead-events-vs-actual-customers"],
  ["2026-10-13", "how-online-quote-forms-change-behaviour", "measuring-ai-referrals-when-referrers-are-stripped"],
  ["2026-10-20", "original-booking-source", "enquiry-channels-job-quality"],
  ["2026-10-27", "staff-visits-and-test-bookings", "referral-fee-booking-credit"],
  ["2026-11-03", "how-long-to-track-ai-referrals", "plumbing-website-emergency-and-planned-work"],
  ["2026-11-10", "end-of-tenancy-cleaning-scope", "weekly-bookings-after-a-first-clean"],
  ["2026-11-17", "short-let-cleaning-schedule", "piano-removals-service-page"],
  ["2026-11-24", "office-move-brief", "neighbourhood-service-pages"],
  ["2026-12-01", "kitchen-fitter-portfolio-photos", "subcontractor-first-direct-enquiry"],
  ["2026-12-08", "beyond-google-ai-customer-discovery", "interior-design-portfolio-homes-and-offices"],
  ["2026-12-15", "beyond-capitalism-socialism-economy-of-abundance", "when-to-ask-for-a-review"],
  ["2026-12-22", "repeat-bookings-app-or-link", "repair-form-photo-uploads"],
  ["2026-12-29", "reschedule-appointments-online", "local-ads-available-appointments"],
  ["2027-01-05", "startup-mistakes-to-avoid"],
];

const dates = new Map<string, string>();
const usedWeeks = new Set<string>();
for (const [index, [tuesday, first, second]] of weeks.entries()) {
  const day = new Date(tuesday + "T00:00:00Z");
  if (day.getUTCDay() !== 2 || usedWeeks.has(tuesday) || dates.has(first) || (second ? dates.has(second) || first === second : index !== weeks.length - 1)) {
    throw new Error(`Invalid or duplicate blog week starting ${tuesday}`);
  }
  usedWeeks.add(tuesday);
  dates.set(first, tuesday);
  if (!second) continue;
  day.setUTCDate(day.getUTCDate() + 2);
  dates.set(second, day.toISOString().slice(0, 10));
}

// These two went public with the 20 December 2026 release, ahead of their slots. They keep that date,
// so a page people and search engines can already open never disappears again.
for (const slug of ["reschedule-appointments-online", "local-ads-available-appointments"]) {
  if (!dates.has(slug)) throw new Error(`Missing publication slot for ${slug}`);
  dates.set(slug, "2026-12-20");
}

export const BLOG_TIME_ZONE = "Asia/Karachi";

/** The one publication rule: listings, the article itself, related posts, archives, search and sitemaps. */
export function isLive(date: string, now: Date = new Date()): boolean {
  return date <= new Intl.DateTimeFormat("en-CA", { timeZone: BLOG_TIME_ZONE }).format(now);
}

export function blogDate(slug: string): string {
  const date = dates.get(slug);
  if (!date) throw new Error(`Missing publication slot for ${slug}`);
  return date;
}

export function schedulePosts<T extends { slug: string }>(entries: T[]): (T & { date: string })[] {
  if (entries.length !== dates.size || new Set(entries.map(p => p.slug)).size !== dates.size) {
    throw new Error("Every Tuesday and Thursday needs exactly one blog post");
  }
  return entries.map(post => ({ ...post, date: blogDate(post.slug) }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
