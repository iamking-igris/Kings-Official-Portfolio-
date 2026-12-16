import { createHmac } from "node:crypto";
import { parseNote } from "@/lib/inbox/input";
import { store } from "@/lib/inbox/store";
import { controller, register, telegram } from "@/lib/inbox/telegram";
export const runtime = "nodejs";
export const maxDuration = 30;
function fail(status: number) {
  return Response.json({ ok: false }, { status });
}
export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json")
    return fail(415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (Number(request.headers.get("content-length")) > 12000) return fail(413);
  const body = await request.text().catch(() => "");
  if (body.length > 12000) return fail(413);
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return fail(400);
  }
  const note = parseNote(data);
  if (!note) return fail(400);
  try {
    const bot = telegram();
    const db = await store();
    const ip =
      request.headers.get("x-vercel-forwarded-for") ||
      request.headers.get("x-forwarded-for")?.split(",")[0] ||
      "local";
    const bucket = createHmac("sha256", bot.token)
      .update("inbox-ip:" + ip)
      .digest("hex");
    if (!(await db.allow(bucket))) return fail(429);
    await register(bot);
    const entry = await db.create(note);
    // Keep the durable inbox as the source of truth, even when Telegram is temporarily offline.
    const delivered = await controller(db, bot.admin, bot.send)
      .notify(entry)
      .then(
        () => true,
        () => false,
      );
    await db
      .delivery(entry.id, delivered)
      .catch(() => console.error("Inbox delivery log unavailable"));
    if (!delivered)
      console.warn(
        "Telegram delivery failed. Entry available from /panel",
        entry.id,
      );
    return Response.json({ ok: true }, { status: 201 });
  } catch {
    console.error(
      "Portfolio inbox unavailable. Check the database and bot configuration.",
    );
    return fail(503);
  }
}
