import type { Draft } from "./inbox/store";
export type ContactInput = { name: string; email: string; message: string };
export type ContactResult = { ok: true } | { ok: false; error: string };
export async function submitNote(
  note: Draft & { consent?: boolean; website?: string },
): Promise<ContactResult> {
  try {
    const r = await fetch("/api/inbox", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(note),
    });
    if (r.ok && (await r.json()).ok) return { ok: true };
    if (r.status === 429)
      return {
        ok: false,
        error:
          "Too many messages. Please wait ten minutes before trying again.",
      };
    if (r.status === 400)
      return { ok: false, error: "Please check the details and try again." };
  } catch {}
  return {
    ok: false,
    error:
      "The inbox is unavailable. Try again later or use the contact links.",
  };
}
export function submitContact(input: ContactInput) {
  return submitNote({ kind: "contact", ...input });
}
