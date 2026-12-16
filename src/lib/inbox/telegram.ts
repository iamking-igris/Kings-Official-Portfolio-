import { createHmac, timingSafeEqual } from "node:crypto";
import { site } from "@/data/site";
import { type Store, type Change, type Entry, transitions } from "./store";

type Sender = (
  method: string,
  body: Record<string, unknown>,
) => Promise<unknown>;
type Button = { text: string; callback_data: string };
type Chat = { id: number; type: string };
export type Update = {
  message?: { chat: Chat; from?: { id: number }; text?: string };
  callback_query?: {
    id: string;
    from: { id: number };
    message?: { message_id: number; chat: Chat };
    data?: string;
  };
};
export function secret(token: string) {
  return createHmac("sha256", token)
    .update("ma-telegram-webhook-v1")
    .digest("hex");
}
export function authorized(token: string, header: string | null) {
  const expected = Buffer.from(secret(token));
  const actual = Buffer.from(header ?? "");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
const button = (text: string, callback_data: string) => ({
  text,
  callback_data,
});
const back = [button("Control panel", "panel")];
function card(entry: Entry) {
  const privateMail = entry.kind === "contact";
  const title = privateMail ? "Private contact" : "Guestbook";
  const text = [
    title + " #" + entry.id + " · " + entry.state.toUpperCase(),
    privateMail
      ? "From " + entry.name + "\nReply email: " + entry.email
      : entry.sticker + " " + entry.name,
    entry.message,
  ].join("\n\n");
  const labels = {
    publish: "Publish",
    reject: "Reject",
    read: "Mark read",
    unpublish: "Unpublish",
    reopen: "Restore to queue",
  };
  const buttons = (Object.keys(transitions) as Change[])
    .filter((key) => transitions[key][1] === entry.state)
    .map((key) =>
      button(labels[key], key + ":" + entry.id + ":" + entry.version),
    );
  return { text, buttons: buttons.length ? [buttons, back] : [back] };
}
export function controller(db: Store, admin: string, send: Sender) {
  function show(text: string, buttons: Button[][], messageId?: number) {
    return send(messageId ? "editMessageText" : "sendMessage", {
      chat_id: admin,
      message_id: messageId,
      text,
      link_preview_options: { is_disabled: true },
      reply_markup: { inline_keyboard: buttons },
      protect_content: true,
    });
  }
  async function notify(entry: Entry) {
    const view = card(entry);
    await show(view.text, view.buttons);
  }
  async function handle(update: Update) {
    const cb = update?.callback_query;
    const chat = cb ? cb.message?.chat : update?.message?.chat;
    const sender = cb ? cb.from : update?.message?.from;
    if (
      chat?.type !== "private" ||
      String(chat.id) !== admin ||
      String(sender?.id) !== admin
    )
      return;
    const command =
      cb?.data ??
      update.message?.text
        ?.trim()
        .split(/\s/)[0]
        .split("@")[0]
        .replace(/^\//, "");
    if (!command) return;
    const [action, rawId, rawVersion] = command.split(":");
    const id = Number(rawId),
      version = Number(rawVersion);
    const valid = Number.isInteger(id) && id > 0 && id < 2147483647;
    const before = valid ? id : 2147483647;
    const respond = async (message = "") => {
      if (cb)
        await send("answerCallbackQuery", {
          callback_query_id: cb.id,
          text: message,
        }).catch(() => {});
    };
    if (
      cb &&
      valid &&
      Object.hasOwn(transitions, action) &&
      Number.isInteger(version) &&
      version >= 0 &&
      version < 2147483647
    ) {
      const updated = await db.change(id, version, action as Change, admin);
      await respond(updated ? "Saved" : "This card has changed");
      const current = updated ?? (await db.get(id));
      if (current) {
        const view = card(current);
        await show(view.text, view.buttons, cb.message?.message_id);
      }
      return;
    }
    await respond();
    if (action === "open" && valid) {
      const entry = await db.get(id);
      if (entry) await notify(entry);
      return;
    }
    if (action === "log") {
      const rows = await db.audit(before);
      const text = rows
        .slice(0, 10)
        .map(
          (r) =>
            r.at +
            " · #" +
            r.entry_id +
            " · " +
            r.event +
            " · " +
            (r.actor === admin ? "admin" : r.actor),
        );
      await show(
        "Audit log · Lagos time\n\n" + (text.join("\n") || "No events yet."),
        [
          ...(rows.length > 10
            ? [[button("Older events", "log:" + rows[9].id)]]
            : []),
          back,
        ],
      );
      return;
    }
    const filters: Record<string, string> = {
      pending: "Pending guest notes",
      contact: "Private contacts",
      published: "On the wall",
      rejected: "Rejected notes",
      all: "Inbox",
    };
    if (Object.hasOwn(filters, action)) {
      const rows = await db.list(action, before);
      const buttons = rows
        .slice(0, 6)
        .map((r) => [
          button(
            "#" + r.id + " · " + r.state + " · " + r.name.slice(0, 32),
            "open:" + r.id,
          ),
        ]);
      if (rows.length > 6)
        buttons.push([button("Older entries", action + ":" + rows[5].id)]);
      await show(filters[action] + (rows.length ? "" : " · Nothing here yet"), [
        ...buttons,
        back,
      ]);
      return;
    }
    const counts = Object.fromEntries(
      (await db.counts()).map((c) => [c.state, c.total]),
    );
    await show(
      "Michael’s portfolio\n\n" +
        (counts.new ?? 0) +
        " unread contacts · " +
        (counts.pending ?? 0) +
        " guest notes to review\n\nOnly approved guest notes appear on the wall. Use /panel to return here.",
      [
        [
          button("Private contacts", "contact"),
          button("Pending notes", "pending"),
        ],
        [button("Published", "published"), button("Rejected", "rejected")],
        [button("All entries", "all"), button("Audit log", "log")],
      ],
    );
  }
  return { notify, handle };
}
export function telegram() {
  const token = process.env.TELEGRAM_BOT_TOKEN,
    admin = process.env.TELEGRAM_ADMIN_ID;
  if (!token || !admin || !/^\d+$/.test(admin))
    throw Error("Telegram is not configured");
  const send: Sender = async (method, body) => {
    const response = await fetch(
      "https://api.telegram.org/bot" + token + "/" + method,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(6500),
        cache: "no-store",
      },
    );
    const result = await response.json();
    if (!response.ok || result.ok !== true) {
      if (
        method === "editMessageText" &&
        String(result.description).includes("message is not modified")
      )
        return;
      throw Error("Telegram request failed");
    }
    return result.result;
  };
  return { admin, token, send };
}

let registered = false;
export async function register(bot: ReturnType<typeof telegram>) {
  // A preview must never take over production's Telegram webhook.
  if (registered || process.env.VERCEL_ENV !== "production") return;
  const url = new URL(
    "/api/telegram",
    process.env.PORTFOLIO_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
        : site.url),
  );
  if (url.protocol !== "https:") throw Error("HTTPS required");
  const current = (await bot.send("getWebhookInfo", {})) as { url: string };
  if (current.url && current.url !== url.href)
    throw Error("Bot already connected elsewhere");
  if (!current.url)
    await bot.send("setWebhook", {
      url: url.href,
      secret_token: secret(bot.token),
      allowed_updates: ["message", "callback_query"],
    });
  registered = true;
}
