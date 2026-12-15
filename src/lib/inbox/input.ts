import type { Draft } from "./store";
import { stickers } from "@/data/guestbook";
const clean = (v: unknown) => (typeof v === "string" ? v.trim() : "");
export function parseNote(data: unknown): Draft | null {
  if (!data || typeof data !== "object") return null;
  const input = data as Record<string, unknown>;
  const name = clean(input.name),
    message = clean(input.message);
  if (
    input.website ||
    !name ||
    !message ||
    /[\r\n]/.test(name) ||
    /[\u202a-\u202e\u2066-\u2069]/.test(name + message) ||
    name.includes(String.fromCharCode(0)) ||
    message.includes(String.fromCharCode(0))
  )
    return null;
  if (input.kind === "contact") {
    const email = clean(input.email);
    if (
      name.length < 2 ||
      name.length > 80 ||
      message.length < 12 ||
      message.length > 1800 ||
      email.length > 254 ||
      email.includes(String.fromCharCode(0)) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    )
      return null;
    return { kind: "contact", name, email, message };
  }
  if (input.kind === "guest") {
    const sticker = clean(input.sticker);
    if (
      input.consent !== true ||
      name.length > 30 ||
      message.length > 220 ||
      !stickers.includes(sticker)
    )
      return null;
    return { kind: "guest", name, message, sticker };
  }
  return null;
}
