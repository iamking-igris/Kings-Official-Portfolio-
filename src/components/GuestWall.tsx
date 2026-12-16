"use client";
import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import type { PublicNote } from "@/data/guestbook";
export function GuestWall() {
  const [entries, show] = useState<PublicNote[]>([]);
  const [refresh, request] = useState(0);
  const [status, setStatus] = useState<"ready" | "loading" | "unavailable">(
    "loading",
  );
  useEffect(() => {
    const ctrl = new AbortController();
    let busy = false;
    async function read() {
      if (busy || document.hidden) return;
      busy = true;
      try {
        const r = await fetch("/api/guestbook", {
          cache: "no-store",
          signal: ctrl.signal,
        });
        if (!r.ok) throw Error();
        const notes = await r.json();
        if (!ctrl.signal.aborted) {
          show(notes);
          setStatus("ready");
        }
      } catch {
        if (!ctrl.signal.aborted) setStatus("unavailable");
      } finally {
        busy = false;
      }
    }
    read();
    const timer = setInterval(read, 30000);
    document.addEventListener("visibilitychange", read);
    return () => {
      ctrl.abort();
      clearInterval(timer);
      document.removeEventListener("visibilitychange", read);
    };
  }, [refresh]);
  return (
    <section className="wall">
      <div className="line">
        <h2>The wall.</h2>
        <button
          className="round"
          aria-label="Refresh guestbook"
          title="Refresh wall"
          onClick={() => {
            setStatus("loading");
            request((i) => i + 1);
          }}
        >
          <RefreshCw size={21} />
        </button>
      </div>
      <p role="status">
        {status === "unavailable"
          ? "Can’t refresh the wall right now."
          : status === "loading"
            ? "Checking for new notes…"
            : entries.length
              ? entries.length +
                " approved " +
                (entries.length === 1 ? "note" : "notes")
              : "Be the first to leave a note."}
      </p>
      <div className="quotes">
        {entries.map((note) => (
          <figure key={note.id}>
            <blockquote>{note.message}</blockquote>
            <figcaption>
              {note.sticker} {note.name}
            </figcaption>
          </figure>
        ))}
        <figure>
          <blockquote>
            Thanks for exploring my little corner of Lagos. Did you find the
            light switch?
          </blockquote>
          <figcaption>♛ Michael • Host</figcaption>
        </figure>
      </div>
    </section>
  );
}
