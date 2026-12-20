import type { Post } from "@/lib/blog";

export const beyondGoogle: Omit<Post, "date"> = {
  slug: "beyond-google-ai-customer-discovery",
  title: "Beyond Google: How AI Is Changing the Way Customers Discover Businesses",
  category: "Local SEO",
  authorSlug: "sameer-ahmad-basra",
  readingTime: "1 min read",
  cover: "/blog/beyond-google-cover.webp",
  coverSize: { width: 3840, height: 2560 },
  coverAlt: "A London removals van and a map pin beside the question “Who can help me move in London?”",
  excerpt: "A customer can build a shortlist in a chat, check a route on a map and call from a website. How do you tell which part of the journey earned the booking?",
  content: [
    { type: "paragraph", text: "Imagine a customer moving from a third-floor flat in London. There is no lift and the van cannot stop outside. When they ask an AI assistant for a shortlist, the useful question is who can handle those stairs and where the crew can park." },
    { type: "heading", text: "Answer the question behind the search" },
    { type: "paragraph", text: "Open the removals page and try to plan that move. Does the page explain how the crew checks access? Can the customer send a picture of the staircase? A short example of a similar job can answer both questions before anyone picks up the phone." },
    { type: "heading", text: "Check what someone can verify" },
    { type: "paragraph", text: "Compare the service area, phone number and opening hours on your website and business listings. Try the same detailed question in search and in a chat. Follow any links in the answers to see whether the suggested service is actually offered." },
    { type: "heading", text: "Ask how you made the shortlist" },
    { type: "paragraph", text: "A visitor who types your name into a browser may have heard about you elsewhere. Ask what first brought the company to mind and record that answer separately from the last visit. Our [guide to booking sources](/blog/original-booking-source) shows how to keep both details." },
  ],
};
