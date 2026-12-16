import { store } from "@/lib/inbox/store";
export const dynamic = "force-dynamic";
export async function GET() {
  try {
    const entries = await (await store()).wall();
    return Response.json(entries, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json([], { status: 503 });
  }
}
