"use client";
import { useState, FormEvent } from "react";
import { submitNote } from "@/lib/contact";
import { stickers } from "@/data/guestbook";
import Link from "next/link";
import { King } from "./King";

export function GuestForm() {
  const [sticker, set] = useState(stickers[0]);
  const [status, update] = useState<"ready" | "sending" | "sent" | "error">(
    "ready",
  );
  const [error, setError] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("nickname")).trim();
    const note = String(form.get("note")).trim();
    update("sending");
    const result = await submitNote({
      kind: "guest",
      name,
      message: note,
      sticker,
      consent: form.get("consent") === "on",
      website: String(form.get("website") || ""),
    });
    if (result.ok) update("sent");
    else {
      setError(result.error);
      update("error");
    }
  }
  if (status === "sent")
    return (
      <div className="postcard sent" role="status">
        <King celebrate />
        <h3>Thanks for the note!</h3>
        <p>It’s waiting for review.</p>
      </div>
    );
  return (
    <form
      className="postcard guest"
      onSubmit={send}
      onChange={() => {
        if (status === "error") update("ready");
      }}
    >
      <fieldset disabled={status === "sending"}>
        <input name="website" hidden autoComplete="off" tabIndex={-1} />
        <label>
          Nickname
          <input name="nickname" required maxLength={30} autoComplete="off" />
        </label>
        <label>
          Your note
          <textarea required rows={3} name="note" maxLength={220} />
        </label>
        <div className="stickers">
          {stickers.map((s) => (
            <button
              type="button"
              key={s}
              aria-pressed={s === sticker}
              onClick={() => {
                set(s);
                update("ready");
              }}
            >
              {s}
            </button>
          ))}
        </div>
        <label className="consent">
          <input type="checkbox" name="consent" required /> Michael may publish
          my nickname and note. I’ve left out personal details. Notes go to
          Michael’s private Telegram inbox for review.
        </label>
        <button className="btn blue" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send for review"}
        </button>
      </fieldset>
      {status === "error" && (
        <p role="alert">
          {error}{" "}
          <Link href="/contact" className="underline">
            Contact Michael
          </Link>
        </p>
      )}
    </form>
  );
}
