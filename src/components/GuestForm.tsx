"use client";
import { useState, FormEvent } from "react";
import { site } from "@/data/site";
import { King } from "./King";
const stickers = ["⭐", "👑", "🌻", "🚀", "🎨"];
export function GuestForm() {
  const [sticker, set] = useState(stickers[0]);
  const [status, update] = useState<"ready" | "sending" | "sent" | "error">(
    "ready",
  );
  const [fallback, setFallback] = useState("");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const name = String(form.get("nickname")).trim();
    const note = String(form.get("note")).trim();
    if (!name || !note) {
      update("error");
      setFallback("");
      return;
    }
    const message =
      sticker +
      " " +
      name +
      "\n" +
      note +
      "\nPublic guestbook permission granted.";
    const access_key = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    setFallback(
      "mailto:" +
        site.email +
        "?subject=Guestbook&body=" +
        encodeURIComponent(message),
    );
    if (!access_key) {
      update("error");
      return;
    }
    update("sending");
    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key,
          subject: "Guestbook • for review",
          from_name: "Portfolio guestbook",
          message,
        }),
      });
      update(r.ok && (await r.json()).success ? "sent" : "error");
    } catch {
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
      onChange={() => update("ready")}
    >
      <fieldset disabled={status === "sending"}>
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
          <input type="checkbox" required /> Michael may publish my nickname and
          note. I’ve left out personal details.
        </label>
        <button className="btn blue" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send for review"}
        </button>
      </fieldset>
      {status === "error" && (
        <p role="alert">
          {fallback ? (
            <>
              Couldn’t send.{" "}
              <a className="underline" href={fallback}>
                Use email instead
              </a>
              .
            </>
          ) : (
            "Please fill both fields."
          )}
        </p>
      )}
    </form>
  );
}
