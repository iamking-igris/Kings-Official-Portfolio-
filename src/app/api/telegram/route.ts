import { authorized, controller, telegram } from "@/lib/inbox/telegram";
import { store } from "@/lib/inbox/store";
export const runtime = "nodejs";
export const maxDuration = 30;
export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (
    !token ||
    !authorized(token, request.headers.get("x-telegram-bot-api-secret-token"))
  )
    return new Response(null, { status: 403 });
  try {
    const update = await request.json();
    const { admin, send } = telegram();
    await controller(await store(), admin, send).handle(update);
    return new Response(null, { status: 200 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
