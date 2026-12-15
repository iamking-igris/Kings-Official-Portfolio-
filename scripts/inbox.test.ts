import test from "node:test";
import assert from "node:assert/strict";
import { PGlite } from "@electric-sql/pglite";
import { createStore } from "../src/lib/inbox/store";
import { parseNote } from "../src/lib/inbox/input";
import {
  authorized,
  controller,
  secret,
  register,
} from "../src/lib/inbox/telegram";
const admin = 98765;
const guest = {
  kind: "guest",
  name: "AJ",
  message: "Great work!",
  sticker: "👑",
  consent: true,
};
const contact = {
  kind: "contact",
  name: "Client",
  message: "Private message for you",
  email: "client@example.com",
};

test("Consent, validation, webhook authentication", () => {
  assert.ok(parseNote(guest));
  assert.equal(parseNote({ ...guest, consent: false }), null);
  assert.equal(parseNote({ ...guest, message: "A".repeat(221) }), null);
  assert.equal(parseNote({ ...guest, sticker: "wrong" }), null);
  assert.equal(parseNote({ ...guest, website: "spam" }), null);
  assert.equal(parseNote({ ...contact, email: "invalid" }), null);
  assert.equal(authorized("test", null), false);
  assert.equal(authorized("test", secret("other")), false);
  assert.equal(authorized("test", secret("test")), true);
});

test("Moderation, repeated callbacks, privacy, inbox recovery and audit trail", async () => {
  const pg = new PGlite();
  try {
    const db = createStore((sql, params) => pg.query(sql, params));
    await db.init();
    await db.init();
    for (let i = 0; i < 5; i++) assert.ok(await db.allow("mock-client"));
    assert.equal(await db.allow("mock-client"), false);
    const calls: { method: string; body: Record<string, unknown> }[] = [];
    const bot = controller(db, String(admin), async (method, body) => {
      calls.push({ method, body });
    });
    const privateNote = await db.create(parseNote(contact)!);
    const pending = await db.create(
      parseNote({ ...guest, email: "ignore@example.com" })!,
    );
    assert.equal(pending.email, null);
    assert.deepEqual(await db.wall(), []);
    await bot.notify(privateNote);
    assert.match(JSON.stringify(calls[0].body), /client@example.com/);
    assert.doesNotMatch(JSON.stringify(calls[0].body), /publish:/);
    await db.delivery(privateNote.id, false);
    await bot.notify(pending);
    assert.match(JSON.stringify(calls[1].body), /publish:2:0/);
    await db.delivery(pending.id, true);
    const chat = { id: admin, type: "private" };
    const press = (data: string, user = admin, type = "private") =>
      bot.handle({
        callback_query: {
          from: { id: user },
          id: "q",
          data,
          message: { message_id: 12, chat: { ...chat, type } },
        },
      });
    await press("publish:2:0", 123);
    await press("publish:2:0", admin, "group");
    assert.equal(calls.length, 2);
    await press("publish:1:0");
    await press("read:1:0");
    assert.equal((await db.get(1)).state, "read");
    assert.deepEqual(await db.wall(), []);
    await press("publish:2:0");
    await press("publish:2:0");
    assert.deepEqual(await db.wall(), [
      { id: 2, name: "AJ", message: "Great work!", sticker: "👑" },
    ]);
    await press("unpublish:2:1");
    await press("publish:2:0");
    assert.deepEqual(await db.wall(), []);
    await press("reject:2:2");
    assert.equal((await db.get(2)).state, "rejected");
    await press("reopen:2:3");
    await press("pending");
    assert.match(JSON.stringify(calls.at(-1)), /open:2/);
    await press("open:2");
    await press("publish:2:4");
    assert.equal((await db.wall()).length, 1);
    await bot.handle({
      message: { chat, from: { id: admin }, text: "/panel" },
    });
    assert.match(JSON.stringify(calls.at(-1)), /Private contacts/);
    await press("log");
    assert.match(JSON.stringify(calls.at(-1)), /Audit log/);
    const log = await db.audit(2147483647);
    assert.deepEqual(
      log.map((x) => x.event),
      [
        "published",
        "pending",
        "rejected",
        "pending",
        "published",
        "read",
        "delivered",
        "delivery_failed",
        "received",
        "received",
      ],
    );
    assert.doesNotMatch(JSON.stringify(log), /client@example.com/);
  } finally {
    await pg.close();
  }
});
test("Registration is production-only and respects an existing bot", async () => {
  const old = process.env.VERCEL_ENV;
  try {
    const calls: string[] = [];
    const bot = {
      admin: String(admin),
      token: "mock",
      send: async (method: string) => {
        calls.push(method);
        return { url: "https://another.example/telegram" };
      },
    };
    process.env.VERCEL_ENV = "preview";
    await register(bot);
    assert.equal(calls.length, 0);
    process.env.VERCEL_ENV = "production";
    await assert.rejects(register(bot), /connected elsewhere/);
    assert.deepEqual(calls, ["getWebhookInfo"]);
    await register({
      ...bot,
      send: async (m, p) => {
        calls.push(m);
        if (m === "setWebhook") assert.equal(p.secret_token, secret("mock"));
        return { url: "" };
      },
    });
    assert.equal(calls.at(-1), "setWebhook");
  } finally {
    if (old === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = old;
  }
});
