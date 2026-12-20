import type { Post } from "@/lib/blog";

const articleDefaults = {
  authorSlug: "sameer-ahmad-basra",
  readingTime: "1 min read",
  coverSize: { width: 3840, height: 2560 },
};

export const placementPosts: Omit<Post, "date">[] = [
  {
    ...articleDefaults,
    slug: "why-website-traffic-is-not-business-growth",
    title: "Why website traffic is not business growth",
    category: "Analytics",
    excerpt: "Follow a visit from the café menu to a reservation and an occupied table. Each step answers a different question about the business.",
    cover: "/blog/placements/empty-tables.webp",
    coverAlt: "A café owner holds a cappuccino beside empty pavement tables.",
    content: [
      {
        type: "paragraph",
        text: "Imagine your menu page has had its busiest week all year. At midday on Friday, half the tables are still empty. Before spending more to bring people to the menu, try booking lunch on your own phone.",
      },
      { type: "heading", text: "Try to book the empty table" },
      {
        type: "paragraph",
        text: "Open the menu from the same link a customer would use. Can you see the lunch hours, find the booking button and select Friday? Check that the reservation appears in the diary the team uses on the floor. A table that looks free in the café may be unavailable online.",
      },
      { type: "heading", text: "Count the people who came in" },
      {
        type: "paragraph",
        text: "For the next few Fridays, record menu visits, completed reservations and how many guests actually sat down. Keep walk-ins in their own column. If customers reserve tables and then cancel, the booking page has done its job. The next useful question is why plans changed.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "why-more-enquiries-do-not-mean-better-conversion",
    title: "Why more enquiries do not mean better conversion",
    category: "Conversions",
    excerpt: "Compare the share of enquiries that reach a quote with the share of quotes that turn into booked moves. The gap tells you where to investigate.",
    cover: "/blog/placements/booked-move.webp",
    coverAlt: "A removals van outside a London house beneath the steps from enquiry to booking.",
    content: [
      {
        type: "paragraph",
        text: "A removals company can answer more calls and still send out fewer vans. Consider two weeks of enquiries, each given the same amount of time to turn into a booking.",
      },
      { type: "heading", text: "Where did the extra work go?" },
      {
        type: "table",
        headers: ["Example week", "Enquiries", "Quotes sent", "Moves booked"],
        rows: [
          ["First", "20", "16", "8"],
          ["Second", "30", "12", "6"],
        ],
        caption: "Illustrative figures for a removals business.",
      },
      {
        type: "paragraph",
        text: "In both weeks, half the quotes turned into bookings. The difference came earlier. The team quoted for 80% of first-week enquiries and 40% of second-week enquiries.",
      },
      { type: "heading", text: "Review the enquiries that missed a quote" },
      {
        type: "paragraph",
        text: "Pick up the enquiries from the second week. Mark the requested date, the collection area and whether the team reached the customer. If most customers wanted a Saturday that was already full, changing the price on the quote would leave that problem untouched.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "connecting-marketing-and-operational-data",
    title: "Connecting marketing and operational data",
    category: "Analytics",
    excerpt: "Give each order a reference that the website, kitchen and till can recognise. Then check which orders customers collected and paid for.",
    cover: "/blog/placements/kitchen-orders.webp",
    coverAlt: "A pizza advert leads to a printed collection order in the kitchen.",
    content: [
      {
        type: "paragraph",
        text: "A family taps a pizza advert, orders dinner and receives a collection time. The kitchen has run out of dough. The manager rings the family and refunds the order. What will the marketing report say about that sale?",
      },
      { type: "heading", text: "Follow one order through the kitchen" },
      {
        type: "numbered",
        items: [
          "Place a test order and note the reference on the confirmation page.",
          "Find that reference on the kitchen ticket and the payment record.",
          "Cancel the test order and check which records show the change.",
        ],
      },
      { type: "heading", text: "Check the exceptions at closing time" },
      {
        type: "paragraph",
        text: "Compare online confirmations with the orders staff marked as collected. Look for refunds, duplicate tickets and orders still waiting on the counter. If the kitchen uses its own numbering system, print the web reference beside the ticket number so staff can match the two without searching by customer name.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "response-time-and-booking-outcomes",
    title: "Response time and booking outcomes",
    category: "Conversions",
    excerpt: "Track when a customer first gets a useful reply. Compare similar requests and check how often each group ends in a booking.",
    cover: "/blog/placements/callback-face.webp",
    coverAlt: "Too late to call back? A man takes a call beside an orange telephone and a clock.",
    content: [
      {
        type: "paragraph",
        text: "A customer asks whether a van is free on Friday. An automatic email arrives immediately. The first person who can confirm a time rings back after lunch. Which reply should count?",
      },
      { type: "heading", text: "Decide when the wait ends" },
      {
        type: "paragraph",
        text: "Record the enquiry time, the first call attempt and the first answer that helps the customer decide. A missed call tells you the team tried. A message offering Friday morning and asking for the collection postcode gives the customer a way forward.",
      },
      { type: "heading", text: "Compare similar requests" },
      {
        type: "paragraph",
        text: "Group enquiries by how long the customer waited. Separate overnight requests from calls during opening hours and flag jobs the team had no capacity to take. Give every group the same time to book. If long waits cluster around lunch, try changing the phone rota and repeat the comparison.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "seasonal-variation-in-local-service-demand",
    title: "Seasonal variation in local service demand",
    category: "Analytics",
    excerpt: "Compare the same weeks across years and record how many days the team could take work. A quiet diary can reflect a change in supply as well as demand.",
    cover: "/blog/placements/seasonal-demand.webp",
    coverAlt: "The same London street in spring blossom and winter snow.",
    content: [
      {
        type: "paragraph",
        text: "Suppose a gardener sees fewer bookings each December. The team also closes for a fortnight and stops advertising once the last available day fills. A chart of completed jobs alone would miss both details.",
      },
      { type: "heading", text: "Keep two dates for each request" },
      {
        type: "paragraph",
        text: "A customer might enquire in February about a garden tidy in April. February tells you when to answer the phone. April tells you when to have a crew available. Keep both dates in the diary, including requests you had to turn away.",
      },
      { type: "heading", text: "Look for a repeatable pattern" },
      {
        type: "paragraph",
        text: "Line up the same weeks from each year you have on record. Mark closures, bank holidays and changes to the areas you cover. If the spring rush starts at a similar time each year, use the enquiry dates to plan office cover and the requested dates to plan the rota.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "quotation-value-and-acceptance",
    title: "Quotation value and acceptance",
    category: "Conversions",
    excerpt: "Compare quotes that cover similar work. Record what the customer accepted, what changed and which quotes still await a reply.",
    cover: "/blog/placements/quote-value.webp",
    coverAlt: "A price tag hangs from a pink sofa packed for a move.",
    content: [
      {
        type: "paragraph",
        text: "Two customers ask for the same sofa to be moved across town. One has it wrapped and ready by the front door. The other needs a crew to dismantle it upstairs and put it back together at the new address. The larger quote includes a different job.",
      },
      { type: "heading", text: "What did the customer agree to?" },
      {
        type: "paragraph",
        text: "Keep the original quote alongside any revisions. If the customer takes packing off the quote and then books, record the change in scope. Otherwise the lower price can look like a discount on the same service.",
      },
      { type: "heading", text: "Compare decisions on similar jobs" },
      {
        type: "paragraph",
        text: "Group moves by distance, access and the help required. Within each group, count accepted and declined quotes after the same follow-up period. Show unanswered quotes separately. Where someone gave a reason for declining, keep their wording so the team can distinguish price concerns from unavailable dates.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "hidden-limits-of-website-analytics",
    title: "The hidden limits of website analytics",
    category: "Analytics",
    excerpt: "A bakery can win a customer online and make the sale at the counter. A simple check at the till can reveal journeys the website report misses.",
    cover: "/blog/placements/walk-ins.webp",
    coverAlt: "Two customers walk through a bakery door after finding it online.",
    content: [
      {
        type: "paragraph",
        text: "Someone looks up the bakery’s opening hours on Saturday morning, puts their phone away and walks in for croissants. The website may record a short visit. The till records a sale. Nothing in those records alone tells you they belong together.",
      },
      { type: "heading", text: "Ask a question at the counter" },
      {
        type: "paragraph",
        text: "For a few comparable shifts, ask new customers, “How did you first hear about us?” Give staff a tally sheet with space for answers in the customer’s own words. Record how many people you asked and how many chose to answer.",
      },
      { type: "heading", text: "Keep each count in context" },
      {
        type: "paragraph",
        text: "Someone who first heard about the bakery from a neighbour might still have checked the website for directions. Report the tally beside website activity and till sales. Adding those counts together would risk counting the same visit twice.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "recorded-lead-events-vs-actual-customers",
    title: "Recorded lead events vs actual customers",
    category: "Analytics",
    excerpt: "A quote request, an email and a booking call can all belong to one piano move. Keep the three contacts together under a single job reference.",
    cover: "/blog/placements/customer-smile.webp",
    coverAlt: "Three leads? One customer. A piano move starts with a quote request, continues by email and ends with a phone booking.",
    content: [
      {
        type: "paragraph",
        text: "On Monday a customer fills in a form to move an upright piano. On Tuesday she emails to ask whether Friday is free. On Wednesday she calls to confirm. If every contact creates a fresh enquiry, the office now has three people to call back. All three are her.",
      },
      { type: "heading", text: "Give the move a reference" },
      {
        type: "paragraph",
        text: "Include the job reference in the first email and keep it in the subject line. When the customer rings, open that job and add the booking confirmation to it. If the reference is missing, check the move details with the caller before combining records.",
      },
      { type: "heading", text: "Count the right thing for each question" },
      {
        type: "list",
        items: [
          "How much work did the office handle? Three contacts.",
          "How many customers asked for a quote? One.",
          "How many moves should the crew expect on Friday? One confirmed job.",
        ],
      },
      {
        type: "paragraph",
        text: "If she comes back next month to move a second piano, open a new job under the same customer record.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "how-online-quote-forms-change-behaviour",
    title: "How online quote forms change behaviour",
    category: "Web Design",
    excerpt: "Ask for the details that change the estimate first. Test the form by checking how many requests the team can quote without a follow-up call.",
    cover: "/blog/placements/form-cover.webp",
    coverAlt: "How long should a quote form be? A moving quote starts with the collection and delivery route.",
    content: [
      {
        type: "paragraph",
        text: "A customer arranging a house move knows roughly where they are going, but the new address is still being confirmed. A form that insists on a house number leaves them with a choice. They can guess, ring the office or leave.",
      },
      { type: "heading", text: "Start with the route" },
      {
        type: "paragraph",
        text: "Ask the estimator whether a town or postcode district is enough for an initial estimate. If it is, let customers supply the exact address later. On the next screen, ask about property size, stairs and any unusually heavy items.",
      },
      { type: "heading", text: "Check what reaches the estimator" },
      {
        type: "paragraph",
        text: "Try the form on a phone with a provisional date and an unknown address. Then open the request as the estimator. Which missing detail would make you pick up the phone? Give that question a clear place in the form and explain why you need the answer.",
      },
    ],
  },
  {
    ...articleDefaults,
    slug: "measuring-ai-referrals-when-referrers-are-stripped",
    title: "Measuring AI referrals when referrers are stripped",
    category: "Analytics",
    excerpt: "A visit marked direct can have an unknown source. Test a known link from an AI answer and keep uncertain visits separate from confirmed referrals.",
    cover: "/blog/placements/ai-direct-blue.webp",
    coverAlt: "Was that visit really direct? A broken blue cord separates an AI speech bubble from a white Direct tag.",
    content: [
      {
        type: "paragraph",
        text: "Imagine a customer tells you an AI assistant suggested your business. The website report shows a direct visit. The customer is describing how they found you. The report describes the information available when they arrived.",
      },
      { type: "heading", text: "Try a visit you can identify" },
      {
        type: "numbered",
        items: [
          "Find a link to your site in an AI answer. Record the destination, device and time of the test.",
          "Open the link in a fresh browser session. Check which source the report records for that test.",
          "Repeat by copying the same address into a separate fresh session. Keep each test labelled so you can exclude it from customer counts.",
        ],
      },
      { type: "heading", text: "Keep the unknowns visible" },
      {
        type: "paragraph",
        text: "A missing source in one test tells you what happened on that route. It cannot tell you how many other direct visits started in an AI answer. Record customer comments in a separate field and keep the original traffic source intact.",
      },
    ],
  },
];
