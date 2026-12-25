import type { Post } from "@/lib/blog";

const art = (name: string, alt: string, caption?: string) =>
  ({ type: "image", src: `/blog/startup-mistakes/${name}.webp`, alt, caption, width: 2304, height: 1536 }) as const;

const sources = [
  {
    title: "Office for National Statistics, Business demography, UK: 2025 (19 November 2026)",
    links: [{ label: "ons.gov.uk", url: "https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/bulletins/businessdemography/2025" }],
  },
  {
    title: "CB Insights, Why startups fail: 431 venture-backed companies that closed since 2023",
    links: [{ label: "cbinsights.com", url: "https://www.cbinsights.com/research/report/startup-failure-reasons-top/" }],
  },
  {
    title: "Brinckmann, Grichnik and Kapsa (2010), Should entrepreneurs plan or just storm the castle? Journal of Business Venturing 25(1)",
    links: [{ label: "ideas.repec.org", url: "https://ideas.repec.org/a/eee/jbvent/v25y2010i1p24-40.html" }],
  },
  {
    title: "Startup Genome, Premature scaling: a deep dive",
    links: [{ label: "startupgenome.com", url: "https://startupgenome.com/insights/premature-scaling-a-deep-dive" }],
  },
  {
    title: "GOV.UK, Employ someone: step by step",
    links: [{ label: "gov.uk", url: "https://www.gov.uk/employ-someone" }],
  },
  {
    title: "GOV.UK, Late commercial payments: charging interest and debt recovery",
    links: [{ label: "gov.uk", url: "https://www.gov.uk/late-commercial-payments-interest-debt-recovery/charging-interest-commercial-debt" }],
  },
  {
    title: "US Small Business Administration, Market research and competitive analysis",
    links: [{ label: "sba.gov", url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis" }],
  },
  {
    title: "National Cyber Security Centre, Small organisations guide to cyber security",
    links: [{ label: "ncsc.gov.uk", url: "https://www.ncsc.gov.uk/collection/small-business-guide" }],
  },
];

/** Footnote marker in the form the sources block understands. */
const ref = (n: number) => ` [[${n}]](#ref-${n} "${sources[n - 1].title}||${sources[n - 1].links[0].url}")`;

export const startupMistakes: Omit<Post, "date"> = {
  slug: "startup-mistakes-to-avoid",
  title: "9 startup mistakes to avoid, and how to fix each one",
  excerpt:
    "Poor research, a weak plan, no focus, bad hiring, cash misuse and four more. What the evidence says about each startup mistake, and one fix you can do this week.",
  shortAnswer:
    "The nine mistakes are poor research, a weak plan, no focus, bad hiring, cash misuse, ignoring the market, weak marketing, tech neglect and no tracking. Start with two of them: check that people will pay, and know how many months your cash will last.",
  reviewed: "2026-12-20",
  readingTime: "7 min read",
  category: "Service Business",
  authorSlug: "sameer-ahmad-basra",
  cover: "/blog/startup-mistakes/cover.webp",
  coverAlt:
    "Top startup mistakes to avoid: poor research, weak plan, no focus, bad hiring, cash misuse, ignoring market, weak marketing, tech neglect and no tracking.",
  coverSize: { width: 2304, height: 1536 },
  stats: [
    { value: "37.6%", label: "of UK businesses born in 2020 were still going in 2025 (ONS)" },
    { value: "70%", label: "of failed startups studied ran out of capital (CB Insights)" },
    { value: "43%", label: "had poor product-market fit (CB Insights)" },
    { value: "19%", label: "had costs their prices could not carry (CB Insights)" },
  ],
  content: [
    {
      type: "paragraph",
      text: `Of the UK businesses that started in 2020, 37.6% were still trading in 2025.${ref(1)} Some of the others closed for reasons nobody could control. Many met a problem they could have seen coming.`,
    },
    {
      type: "paragraph",
      text: "Our picture lists nine of those problems. Do we agree with it? Mostly. All nine are real, but they don't carry equal weight, and one big mistake is missing.",
    },
    { type: "heading", text: "Which mistakes matter most?" },
    {
      type: "paragraph",
      text: `CB Insights studied 431 venture-backed companies that closed since 2023 and found reasons for 385 of them. Running out of capital came first, at 70%. The report calls that the final cause of death and points to earlier trouble behind it.${ref(2)}`,
    },
    {
      type: "figure",
      n: 1,
      title: "Why 385 startups closed",
      takeaway: "Cash runs out last. Weak demand, poor timing and bad pricing come first.",
      chart: {
        kind: "bars",
        groups: [
          {
            label: "Share of companies giving each reason",
            rows: [
              { label: "Ran out of capital", value: 70, display: "70%" },
              { label: "Poor product-market fit", value: 43, display: "43%" },
              { label: "Bad timing", value: 29, display: "29%", tone: "mid" },
              { label: "Costs too high for the price", value: 19, display: "19%", tone: "mid" },
            ],
          },
        ],
        note: "Companies could give more than one reason, so the shares add up to more than 100%.",
      },
      table: {
        headers: ["Reason", "Share of companies"],
        rows: [
          ["Ran out of capital", "70%"],
          ["Poor product-market fit", "43%"],
          ["Bad timing", "29%"],
          ["Costs too high for the price (unit economics)", "19%"],
        ],
      },
      source: "Source: [CB Insights](https://www.cbinsights.com/research/report/startup-failure-reasons-top/). These were venture-backed companies, so treat the figures as a guide if you run a local service.",
    },
    { type: "heading", text: "1. Poor research" },
    {
      type: "paragraph",
      text: "Friends will tell you the idea is great. They are being kind, and they aren't the ones paying. Speak to ten people who have the problem and ask what they did about it last time, who they paid and how much.",
    },
    {
      type: "paragraph",
      text: `The US Small Business Administration suggests checking demand, location, how many similar options exist and what customers pay for them now.${ref(7)} Then sell one small job. A paid invoice tells you more than a survey.`,
    },
    art("ask-before-you-build", "Three steps before you build: ask 10 people who might buy, compare 3 rivals and their prices, sell 1 small job for real money.", "Ten, three and one are our starting points. Do more if the answers disagree."),
    { type: "heading", text: "2. A weak plan" },
    {
      type: "paragraph",
      text: `Does planning help? A review that pooled earlier studies of small firms found that it does, though the benefit depends on things like how new the firm is. Its authors suggest planning and learning side by side.${ref(3)}`,
    },
    {
      type: "paragraph",
      text: "So keep it to one page and change it when a customer proves you wrong. A lender may still ask for a longer version.",
    },
    art("one-page-plan", "A plan that fits one page: who buys, what you sell, what they pay, how they find you and your monthly bills.", "If you can't fill in a line, that is the next thing to find out."),
    { type: "heading", text: "3. No focus" },
    {
      type: "paragraph",
      text: "A new cleaning firm offers homes, offices, carpets, windows and gardens across a whole city. Every job needs different kit, and the van spends its day in traffic. One service in a few nearby postcodes is easier to price, staff and recommend.",
    },
    {
      type: "paragraph",
      text: "Write down what you will turn away for the next three months. Add a second service when the first one fills the diary.",
    },
    { type: "heading", text: "4. Bad hiring" },
    {
      type: "paragraph",
      text: `Hiring the wrong person hurts. So does hiring the right person too soon. Startup Genome looked at more than 3,200 technology startups and named growing too early as the main cause of failure, with 70% of its dataset showing signs of it.${ref(4)}`,
    },
    art("hire-or-wait", "Should you hire yet? Wait if some weeks are quiet, the role is vague or pay relies on luck. Hire if you turn work away, the role is written and three months' pay is saved.", "Three months' pay is our rule of thumb. Choose a figure that lets you sleep."),
    {
      type: "paragraph",
      text: `In the UK you must also check the person's right to work, look at workplace pension duties and tell HMRC on or before the first pay day.${ref(5)} Put those costs in the plan before you advertise the job.`,
    },
    { type: "heading", text: "5. Cash misuse" },
    {
      type: "paragraph",
      text: "A business can be busy and still run dry. You pay for materials today and the customer pays you next month. Divide the money in the bank by what you lose each month, and you have the number of months left.",
    },
    art("cash-runway", "How long will the cash last? £12,000 in the bank divided by £2,000 lost each month equals 6 months.", "Example figures. Use your own bank balance and your last three months."),
    {
      type: "list",
      items: [
        "Keep business and personal money in separate accounts.",
        "Set tax aside when a customer pays you.",
        "Ask for a deposit before you buy materials.",
        `Chase late invoices. UK firms can charge other businesses 8% plus the Bank of England base rate, unless the contract sets its own rate.${ref(6)}`,
      ],
    },
    { type: "heading", text: "6. Ignoring the market" },
    {
      type: "paragraph",
      text: "Research happens before you open. Watching the market happens every month after. Prices move, a rival arrives, and customers start asking for something you don't offer.",
    },
    {
      type: "paragraph",
      text: "Keep a note of every lost quote and the reason the customer gave. If the same reason turns up three times in a month, act on it.",
    },
    { type: "heading", text: "7. Weak marketing" },
    {
      type: "paragraph",
      text: "Good work doesn't announce itself. Many owners post for two weeks, try an advert, then stop. Pick the one place your customers already look and stay there long enough to learn from it.",
    },
    {
      type: "paragraph",
      text: "For most local services that place is Google. Our [local SEO steps](/blog/seo-for-local-service-business-step-by-step) cover the free side, and the [Google Ads ROI guide](/blog/google-ads-roi-fundamentals) shows how to work out what a lead can cost before you spend.",
    },
    { type: "heading", text: "8. Tech neglect" },
    {
      type: "paragraph",
      text: "Of the nine, this one is least likely to close you on its own. It leaks money quietly: a form that stopped sending, a site that breaks on a phone, or customer details on one laptop with no copy.",
    },
    {
      type: "paragraph",
      text: `Once a month, open your site on your phone and send yourself an enquiry. Then follow the National Cyber Security Centre's free guide for small organisations on backups, email and account security.${ref(8)}`,
    },
    { type: "heading", text: "9. No tracking" },
    {
      type: "paragraph",
      text: "Without numbers, every slow week feels like a disaster and every busy one like success. Four figures on a sheet of paper are enough to start.",
    },
    art("four-weekly-numbers", "Four numbers, every week: enquiries, quotes sent, jobs won and cash in the bank.", "Write them down on the same day each week."),
    {
      type: "paragraph",
      text: "Read them in order. Few enquiries points to marketing. Plenty of enquiries and few quotes points to slow replies. Many quotes and few jobs points to price or trust. We explain that gap in [why more enquiries do not mean better conversion](/blog/why-more-enquiries-do-not-mean-better-conversion).",
    },
    { type: "heading", text: "The mistake missing from the picture: price" },
    {
      type: "paragraph",
      text: `We would add a tenth square for pricing. In the CB Insights study, 19% of the companies had costs their prices could not carry.${ref(2)} More customers make that worse.`,
    },
    {
      type: "paragraph",
      text: "Take your last job. Subtract materials, travel, wages, card fees and the cost of winning the customer. If little is left, raise the price or change the job before you look for more work.",
    },
    { type: "heading", text: "What to do this week" },
    {
      type: "numbered",
      items: [
        "Work out how many months your cash will last.",
        "Ring three past customers and ask why they chose you.",
        "Work out what you really earned on your last job.",
        "Write down this week's enquiries, quotes, jobs and bank balance.",
      ],
    },
    { type: "heading", text: "Sources" },
    { type: "sources", reviewed: "2026-12-20", note: "Tap any [n] in the text to see its source without leaving your place.", items: sources },
  ],
  faqs: [
    {
      q: "What is the biggest mistake startups make?",
      a: "Building something too few people will pay for. Running out of cash is the reason given most often, at 70% in the CB Insights study, but the report treats it as the last stage of an earlier problem. Poor product-market fit was the next most common reason, at 43%.",
    },
    {
      q: "How many new businesses survive five years in the UK?",
      a: "37.6% of UK businesses born in 2020 were still going in 2025, according to the Office for National Statistics. The rate was highest in Northern Ireland (43.8%) and lowest in the West Midlands (34.6%).",
    },
    {
      q: "Do I need a business plan to start a small business?",
      a: "You need the thinking more than the document. One page covering who buys, what you sell, what they pay, how they find you and your monthly bills is enough to start. A bank or investor may ask for more detail.",
    },
    {
      q: "When should a startup hire its first employee?",
      a: "When you regularly turn work away, can describe the role in writing and have a few months of their pay saved. Until then, a subcontractor or a part-time helper carries less risk.",
    },
  ],
};
