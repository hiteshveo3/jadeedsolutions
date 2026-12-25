/* Jadeed AI chats kept on this device (localStorage), pure helpers. From the AFS assistant.
   Only text is stored: a screenshot stays in memory for the visit it was sent in, and the saved
   message keeps `photo: true` so the history can say one was sent. */

export type Source = { title: string; path: string };
export type Vote = "up" | "down";
export type Msg = {
  id: string;
  role: "user" | "assistant";
  content: string;
  status?: "streaming" | "error" | "stopped";
  /** Data URL, in memory only. */
  image?: string;
  photo?: boolean;
  vote?: Vote;
  sources?: Source[];
  chips?: string[];
  handoff?: boolean;
  /** The reply's id in the team's saved copy, so a vote lands on the right answer. */
  serverId?: string;
};
/** `serverId` is the saved chat on the team's dashboard; the server checks it belongs to this visitor. */
export type Chat = { id: string; serverId?: string; title: string; updatedAt: number; messages: Msg[] };
export type Store = { chats: Chat[]; activeId: string | null };

const MAX_CHATS = 20;
const MAX_MESSAGES = 40;

/** Proposal chats are kept apart from the site's own. */
export const storeKey = (scope: string) => `jadeed-ai-v1:${scope}`;
export const newId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
export const emptyStore = (): Store => ({ chats: [], activeId: null });
export const questionCount = (c: Chat) => c.messages.filter((m) => m.role === "user").length;

function titleFor(messages: Msg[]) {
  const text = messages.find((m) => m.role === "user")?.content.trim() || "Chat";
  return text.length > 48 ? `${text.slice(0, 47).trimEnd()}…` : text;
}

/** Saves `messages` as chat `id` (creating it), newest first, trimmed. */
export function upsertChat(store: Store, id: string, messages: Msg[], serverId?: string, now = Date.now()): Store {
  if (!messages.some((m) => m.role === "user")) return store;
  const chat: Chat = { id, serverId, title: titleFor(messages), updatedAt: now, messages: messages.slice(-MAX_MESSAGES) };
  return { chats: [chat, ...store.chats.filter((c) => c.id !== id)].slice(0, MAX_CHATS), activeId: id };
}

export const removeChat = (store: Store, id: string): Store => ({
  chats: store.chats.filter((c) => c.id !== id),
  activeId: store.activeId === id ? null : store.activeId,
});

/** What goes into localStorage: no images, no half-finished replies. */
export function serialise(store: Store): string {
  return JSON.stringify({
    activeId: store.activeId,
    chats: store.chats.map((c) => ({
      ...c,
      messages: c.messages.map(({ image, status, ...m }) => ({
        ...m,
        ...(image ? { photo: true } : {}),
        ...(status ? { status: status === "streaming" ? "stopped" : status } : {}),
      })),
    })),
  });
}

export function parseStore(raw: string | null): Store {
  if (!raw) return emptyStore();
  try {
    const data = JSON.parse(raw) as Partial<Store>;
    const chats = Array.isArray(data.chats)
      ? data.chats.filter((c): c is Chat => !!c && typeof c.id === "string" && Array.isArray(c.messages) && typeof c.updatedAt === "number")
      : [];
    return { chats: chats.slice(0, MAX_CHATS), activeId: typeof data.activeId === "string" ? data.activeId : null };
  } catch {
    return emptyStore();
  }
}

/** An answer as plain text, for copying and downloading. */
export const plain = (text: string) => text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)").trim();

export function transcript(messages: Msg[], name: string, site: string, footer: string): string {
  const lines = messages
    .filter((m) => m.content && m.status !== "streaming")
    .map((m) => `${m.role === "user" ? "You" : name}: ${plain(m.content)}${m.photo || m.image ? " [image]" : ""}`);
  return [`Chat with ${name}`, `${site} · ${new Date().toLocaleString("en-GB")}`, ...lines, footer].join("\n\n");
}

export function formatWhen(ts: number, now = Date.now()): string {
  const mins = Math.round((now - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins} min ago`;
  const d = new Date(ts);
  return new Date(now).toDateString() === d.toDateString()
    ? d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })
    : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}
