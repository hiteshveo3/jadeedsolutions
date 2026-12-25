import { furniturePage } from "@/lib/furniture-page";
import type { IndustryId, Place } from "./industrySearch";

// Each example starts with an actual decision the owner needs to make before booking.
export const examples = {
  furniture: {
    name: "Furniture & joinery",
    request: "Can you build cabinets either side of our fireplace?",
    reply: "We add a photo upload and a space for rough measurements to your quote form. You can check the fit before arranging a home visit.",
    next: "Book a measuring visit",
  },
  interior: {
    name: "Interior design",
    request: "Could you turn our spare room into a home office?",
    reply: "We put a consultation link beside each project in your portfolio. Customers can share their floor plan and budget when they pick a time.",
    next: "Book a design consultation",
  },
  removals: {
    name: "Moving & removals",
    request: "Can you move a two-bed flat next Friday?",
    reply: "We ask for both addresses, the moving date and any stairs on your website. Your team can check the route and send a quote in one reply.",
    next: "Confirm the moving date",
  },
  cleaning: {
    name: "Cleaning",
    request: "Can you clean our flat before we hand back the keys?",
    reply: "We set up a booking form that asks for the room count, any extras and the handover date. Customers see the cleaning slots that fit.",
    next: "Reserve a cleaning slot",
  },
  plumbing: {
    name: "Plumbing",
    request: "There’s a leak under the sink. Can you come today?",
    reply: "We add a short callout form to your local pages. A photo, the address and a phone number help you decide how quickly to respond.",
    next: "Agree an arrival time",
  },
  curtains: {
    name: "Curtains & blinds",
    request: "Can you fit blackout blinds in three bedrooms?",
    reply: "We let customers choose a fabric and count their windows online. They can then book a home visit so you can measure up and bring samples.",
    next: "Schedule a home survey",
  },
  beauty: {
    name: "Hair & beauty",
    request: "Do you have time for a cut and colour on Saturday?",
    reply: "We connect your service menu to your diary. Clients see appointments long enough for both treatments and can pay a deposit when they book.",
    next: "Secure the appointment",
  },
  trades: {
    name: "Trades & contractors",
    request: "Could you quote for a single-storey extension?",
    reply: "We collect the address, plans and target start date with the enquiry. You can review the job before setting aside time for a site visit.",
    next: "Arrange a site visit",
  },
} satisfies Record<IndustryId, { name: string; request: string; reply: string; next: string }>;

// Only the cleaning and plumbing guides have dedicated UK and US city routes.
export function guideFor(id: IndustryId, place?: Place) {
  if (id === "cleaning" || id === "plumbing") {
    if (id === "cleaning" && place?.name === "Abu Dhabi") {
      return { href: "/case-studies/just-shine", label: "Just Shine in Abu Dhabi" };
    }
    const trade = id === "cleaning" ? "cleaners" : "plumbers";
    return {
      href: `/industries/seo-for-${trade}${place?.slug ? `/${place.slug}` : ""}`,
      label: place?.slug ? `${examples[id].name} in ${place.name}` : `SEO for ${trade}`,
    };
  }
  if (id === "furniture" && place && place.name !== "London" && place.name !== "United Kingdom") return { href: "/industries/seo-for-local-service-businesses", label: "SEO for local trades" };
  if (id === "trades") return { href: "/industries/seo-for-local-service-businesses", label: "SEO for local trades" };
  if (id === "removals" && place?.name === "London") return { href: "/case-studies/alpha-movers", label: "Alpha Movers in London" };
  if (id === "removals" && (!place || place.country === "UK")) {
    return { href: "/industries/seo-for-uk-removals", label: "UK removals guide" };
  }
  if (id === "interior" && place?.name === "Dubai") {
    return { href: "/interior-design-marketing-dubai", label: "Interior design in Dubai" };
  }
  if (!place || place.name === "London" || place.name === "United Kingdom") {
    // The London joinery page is shown only once published (lib/furniture-page.ts); until then a public guide.
    if (id === "furniture") return furniturePage.published ? { href: furniturePage.path, label: "London joinery guide" } : { href: "/industries/seo-for-local-service-businesses", label: "SEO for local trades" };
    if (id === "interior") return { href: "/interior-design-marketing-london", label: "Interior design in London" };
  }
  return { href: "/services/web-development", label: "How our websites work" };
}
