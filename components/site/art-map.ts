import { glyphArt } from "@/components/glyphs";

/**
 * The 400 Jadeed editorial illustrations (visual-assets/icon-library-400, website palette),
 * served from /illustrations/icons/<name>.svg. Selected images support page content,
 * while small interface glyphs continue to use Iconsax.
 */

const ACRONYMS: Record<string, string> = {
  seo: "SEO", crm: "CRM", ai: "AI", ssl: "SSL", dns: "DNS", api: "API", pdf: "PDF", uk: "UK",
  google: "Google", meta: "Meta", whatsapp: "WhatsApp", london: "London", thames: "Thames", tower: "Tower", bridge: "Bridge",
};

/** "google-business-profile" → "Google Business Profile", "ai-chip" → "AI chip". */
export function artLabel(name: string) {
  return name
    .split("-")
    .map((w, i) => ACRONYMS[w] ?? (i === 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ")
    .replace("Google business profile", "Google Business Profile")
    .replace("Tower Bridge", "Tower Bridge")
    .replace("Twelve month", "12-month")
    .replace("Five percent", "5%");
}

/**
 * Content glyphs that have a matching illustration. Keys are glyph names
 * from components/glyphs.tsx.
 */
export const GLYPH_ART: Record<string, string> = {
  Radar2: "target",
  Tag: "tag",
  SearchNormal1: "magnifier",
  SearchStatus: "seo",
  TrendUp: "business-growth",
  StatusUp: "rocket",
  Location: "location",
  MagicStar: "ai-chip",
  Cpu: "ai-chip",
  VolumeHigh: "megaphone",
  Code: "code-editor",
  Code1: "code-editor",
  Flash: "fast-loading",
  Mobile: "smartphone",
  MobileProgramming: "smartphone",
  Call: "phone",
  Layer: "design-system",
  Global: "global-reach",
  People: "teamwork",
  Profile2User: "handshake",
  Star1: "star",
  Link2: "api-integration",
  Link21: "api-integration",
  Heart: "heart",
  DocumentText: "document",
  DocumentText1: "document",
  Clock: "clock",
  TickCircle: "success-check",
  Book1: "book",
  Monitor: "laptop",
  Lamp: "lightbulb",
  ShieldTick: "shield",
  Lock: "lock",
  Lock1: "lock",
  Award: "trophy",
  Like1: "thumbs-up",
  Gallery: "camera",
  Video: "video-camera",
  VideoPlay: "video-camera",
  Edit2: "pencil",
  Message: "speech-bubble",
  MessageText: "speech-bubble",
  MessageText1: "speech-bubble",
  MessageQuestion: "question-mark",
  Sms: "email",
  Wallet2: "coin",
  MoneyRecive: "coin",
  Calendar1: "calendar",
  Chart: "chart-bar",
  Chart2: "chart-line",
  Home2: "front-door",
  Shop: "online-store",
  Truck: "removals",
  Car: "car-garage",
  Hierarchy: "workflow-automation",
  Notification: "bell",
  Setting2: "settings",
  PercentageCircle: "discount-tag",
  Whatsapp: "whatsapp-chat",
  Instagram: "social-media",
  Youtube: "short-video",
  Google: "google-business-profile",
  Map1: "map-pin-london",
  Routing2: "smart-routing",
  Printer: "printer",
  Crown1: "award",
  Receipt21: "invoice",
  TaskSquare: "task",
};

/** Illustration for a glyph component, if there is one (glyphs carry their name as displayName). */
export function artForGlyph(glyph: unknown): string | undefined {
  const name = (glyph as { displayName?: string } | undefined)?.displayName;
  return name ? GLYPH_ART[name] ?? glyphArt(name) : undefined;
}
