import { cookies } from "next/headers";
import { z } from "zod";
import { CHAT_ID, VISITOR_COOKIE, VISITOR_ID, recordVote } from "@/lib/jadeed-ai/store";
import { allow, clientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";

const bodySchema = z.object({
  chatId: z.string().regex(CHAT_ID),
  messageId: z.string().regex(/^[a-z0-9]{8}$/),
  vote: z.enum(["up", "down"]).nullable(),
});

/** A visitor's thumbs up or down on one answer, for the team's dashboard. The visitor cookie must own the chat. */
export async function POST(request: Request) {
  if (!allow(`chat-vote:${clientIp(request) ?? "unknown"}`, 40, 10 * 60 * 1000)) return Response.json({ ok: false }, { status: 429 });
  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  const visitorId = (await cookies()).get(VISITOR_COOKIE)?.value;
  if (!parsed.success || !visitorId || !VISITOR_ID.test(visitorId)) return Response.json({ ok: false }, { status: 400 });
  return Response.json({ ok: await recordVote({ ...parsed.data, visitorId }) });
}
