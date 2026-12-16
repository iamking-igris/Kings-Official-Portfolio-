import { Pool } from "pg";

export type Draft = { name: string; message: string } & (
  | { kind: "contact"; email: string; sticker?: never }
  | { kind: "guest"; sticker: string; email?: never }
);
export type Entry = {
  id: number;
  kind: "guest" | "contact";
  name: string;
  email: string | null;
  message: string;
  sticker: string | null;
  state: "new" | "read" | "pending" | "published" | "rejected";
  version: number;
};
export type Change = "publish" | "reject" | "unpublish" | "read" | "reopen";
export const transitions: Record<
  Change,
  [Entry["kind"], Entry["state"], Entry["state"]]
> = {
  publish: ["guest", "pending", "published"],
  reject: ["guest", "pending", "rejected"],
  unpublish: ["guest", "published", "pending"],
  reopen: ["guest", "rejected", "pending"],
  read: ["contact", "new", "read"],
};
export type Query = (
  sql: string,
  params?: unknown[],
) => Promise<{ rows: unknown[] }>;
export function createStore(query: Query) {
  async function rows<T>(sql: string, params: unknown[] = []) {
    return (await query(sql, params)).rows as T[];
  }
  async function init() {
    // Safe to run on a new serverless instance. No personal data goes into the audit table.
    await query(`CREATE TABLE IF NOT EXISTS ma_inbox (
 id serial PRIMARY KEY,kind text NOT NULL,name text NOT NULL,message text NOT NULL,
 email text,sticker text,state text NOT NULL,version int NOT NULL DEFAULT 0,
 created_at timestamptz NOT NULL DEFAULT now(),updated_at timestamptz NOT NULL DEFAULT now(),
 CHECK ((kind='guest' AND state IN ('pending','published','rejected') AND email IS NULL AND sticker IS NOT NULL)
 OR (kind='contact' AND state IN ('new','read') AND email IS NOT NULL AND sticker IS NULL)))`);
    await query(`CREATE TABLE IF NOT EXISTS ma_audit (
 id serial PRIMARY KEY,entry_id integer NOT NULL REFERENCES ma_inbox(id),
 event text NOT NULL,actor text NOT NULL,created_at timestamptz NOT NULL DEFAULT now())`);
    await query(
      `CREATE TABLE IF NOT EXISTS ma_limits (bucket text PRIMARY KEY,hits int NOT NULL,expires timestamptz NOT NULL)`,
    );
  }
  async function allow(bucket: string) {
    await query("DELETE FROM ma_limits WHERE expires<=now()");
    return (
      (
        await rows(
          `INSERT INTO ma_limits(bucket,hits,expires) VALUES($1,1,now()+interval '10 minutes')
 ON CONFLICT(bucket) DO UPDATE SET hits=ma_limits.hits+1 WHERE ma_limits.hits<5 RETURNING hits`,
          [bucket],
        )
      ).length > 0
    );
  }
  async function create(note: Draft) {
    const [entry] = await rows<Entry>(
      `WITH created AS(
 INSERT INTO ma_inbox(kind,name,message,email,sticker,state) VALUES($1,$2,$3,$4,$5,$6) RETURNING *),
 logged AS (INSERT INTO ma_audit(entry_id,event,actor) SELECT id,'received','visitor' FROM created)
 SELECT * FROM created`,
      [
        note.kind,
        note.name,
        note.message,
        note.email ?? null,
        note.sticker ?? null,
        note.kind === "guest" ? "pending" : "new",
      ],
    );
    return entry;
  }
  async function delivery(id: number, ok: boolean) {
    await query(
      "INSERT INTO ma_audit(entry_id,event,actor) VALUES ($1,$2,'bot')",
      [id, ok ? "delivered" : "delivery_failed"],
    );
  }
  async function change(
    id: number,
    version: number,
    command: Change,
    actor: string,
  ) {
    const [kind, from, to] = transitions[command];
    // Version guards make repeated taps and Telegram retries harmless, even after an undo.
    const [entry] = await rows<Entry>(
      `WITH changed AS (
 UPDATE ma_inbox SET state=$1,version=version+1,updated_at=now()
 WHERE id=$2 AND version=$3 AND kind=$4 AND state=$5 RETURNING *),
 logged AS(INSERT INTO ma_audit(entry_id,event,actor) SELECT id,$1,$6 FROM changed)
 SELECT * FROM changed`,
      [to, id, version, kind, from, actor],
    );
    return entry as Entry | undefined;
  }
  async function get(id: number) {
    return (await rows<Entry>("SELECT * FROM ma_inbox WHERE id=$1", [id]))[0];
  }
  async function list(filter: string, before: number) {
    return rows<Pick<Entry, "id" | "name" | "state" | "kind">>(
      `SELECT id,name,state,kind FROM ma_inbox WHERE id<$1 AND
 ($2='all' OR kind=$2 OR state=$2) ORDER BY id DESC LIMIT 7`,
      [before, filter],
    );
  }
  async function audit(before: number) {
    return rows<{
      id: number;
      entry_id: number;
      event: string;
      actor: string;
      at: string;
    }>(
      `SELECT id,entry_id,event,actor,
 to_char(created_at AT TIME ZONE 'Africa/Lagos','DD Mon YYYY HH24:MI') AS at FROM ma_audit
 WHERE id<$1 ORDER BY id DESC LIMIT 11`,
      [before],
    );
  }
  async function wall() {
    return rows<{
      id: number;
      name: string;
      message: string;
      sticker: string;
    }>(`SELECT id,name,message,sticker FROM ma_inbox
 WHERE kind='guest' AND state='published' AND email IS NULL ORDER BY updated_at DESC,id DESC`);
  }
  async function counts() {
    return rows<{ state: string; total: number }>(
      "SELECT state,count(*)::int AS total FROM ma_inbox GROUP BY state",
    );
  }
  return {
    init,
    create,
    delivery,
    get,
    change,
    list,
    audit,
    wall,
    allow,
    counts,
  };
}
export type Store = ReturnType<typeof createStore>;
let ready: Promise<Store> | undefined;
let pool: Pool | undefined;
export async function store() {
  if (!process.env.DATABASE_URL) throw Error("Inbox is not configured");
  if (!pool) {
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 3,
      connectionTimeoutMillis: 6000,
      idleTimeoutMillis: 10000,
      allowExitOnIdle: true,
    });
    pool.on("error", () => console.error("Inbox database connection closed"));
  }
  if (!ready) {
    const database = createStore((sql, params) => pool!.query(sql, params));
    ready = database
      .init()
      .then(() => database)
      .catch((error) => {
        ready = undefined;
        throw error;
      });
  }
  return ready;
}
