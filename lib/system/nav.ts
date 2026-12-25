import type { IconName } from "@/components/system/Icon";
import type { Role } from "./types";

/* The menu by role. Staff (admin, team) and clients share one shell: the client portal is the same
   layout with a client menu. Daily places come first, the rest in small named groups (owner,
   22 Dec 2026, from IHR Dream). `href` is relative to the dashboard base ("" on
   app.jadeedsolutions.com, "/app" elsewhere). */

/** `bar`: one of the phone's four bottom tabs; everything else sits under "More".
    `also`: other paths that belong to this place, so it stays marked there. */
export type NavItem = { href: string; label: string; icon: IconName; roles: readonly Role[]; bar?: boolean; group?: string; also?: string };

const STAFF = ["admin", "team"] as const;
const CLIENT = ["client", "client_staff"] as const;

export const NAV: readonly NavItem[] = [
  { href: "", label: "Today", icon: "home", roles: STAFF, bar: true },
  { href: "/leads", label: "Leads", icon: "leads", roles: STAFF, bar: true, also: "/pipeline" },
  { href: "/bookings", label: "Bookings", icon: "calendar", roles: STAFF },
  { href: "/chats", label: "Chats", icon: "chat", roles: STAFF, bar: true },
  { href: "/tasks", label: "Tasks", icon: "tasks", roles: STAFF },
  { href: "/clients", label: "Clients", icon: "shop", roles: STAFF, bar: true, group: "Clients and money" },
  { href: "/invoices", label: "Invoices", icon: "receipt", roles: ["admin"], group: "Clients and money" },
  { href: "/teach", label: "Teach Jadeed AI", icon: "sparkles", roles: STAFF, group: "Set up" },
  { href: "/settings", label: "Settings", icon: "settings", roles: ["admin"], group: "Set up" },

  { href: "", label: "Home", icon: "home", roles: CLIENT, bar: true },
  { href: "/leads", label: "Results", icon: "chart", roles: CLIENT, bar: true },
  { href: "/work", label: "Updates", icon: "activity", roles: CLIENT, bar: true },
  { href: "/messages", label: "Messages", icon: "message", roles: CLIENT, bar: true },
  { href: "/invoices", label: "Invoices", icon: "receipt", roles: ["client"], group: "Your business" },
  { href: "/proposals", label: "Proposals", icon: "document", roles: CLIENT, group: "Your business" },
  { href: "/people", label: "Your team", icon: "profile", roles: ["client"], group: "Your business" },

  { href: "", label: "Home", icon: "home", roles: ["visitor"] },
];

export function navFor(role: Role) {
  return NAV.filter((item) => item.roles.includes(role));
}

/** Items in menu order, split by their group name ("" for the daily ones). */
export function grouped(items: readonly NavItem[]) {
  const groups: { name: string; items: NavItem[] }[] = [];
  for (const item of items) {
    const name = item.group ?? "";
    const last = groups[groups.length - 1];
    if (last?.name === name) last.items.push(item);
    else groups.push({ name, items: [item] });
  }
  return groups;
}
