import { scheduleSnapshots } from "./sqlite-backup";
import { get, put, list, BlobPreconditionFailedError } from "@vercel/blob";
import { createHash } from "node:crypto";
import type { InquiryInput } from "@/lib/inquiry-schema";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { INSIGHTS, type InsightArticle } from "@/content/insights";

let database: DatabaseSync | undefined;

function db() {
  if (process.env.VERCEL) throw new Error("Private store is not connected");
  if (database) return database;
  const dir = process.env.DATA_DIR || path.join(process.cwd(), ".data");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const conn = new DatabaseSync(path.join(dir, "site.sqlite"));
  try {
    conn.exec(`
      PRAGMA busy_timeout=5000;
      PRAGMA journal_mode=WAL;
      CREATE TABLE IF NOT EXISTS leads(
        id TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP,
        details TEXT NOT NULL, status TEXT DEFAULT 'New', delivery TEXT DEFAULT 'Pending'
      );
      CREATE TABLE IF NOT EXISTS subscribers(email TEXT PRIMARY KEY, created TEXT DEFAULT CURRENT_TIMESTAMP);
      CREATE TABLE IF NOT EXISTS posts(slug TEXT PRIMARY KEY, article TEXT NOT NULL, published INTEGER NOT NULL);
    `);
    const legacy = path.join(dir, "newsletter.json");
    if (
      existsSync(legacy) &&
      !conn.prepare("PRAGMA user_version").get()?.user_version
    ) {
      const insert = conn.prepare(
        "INSERT OR IGNORE INTO subscribers VALUES (?, ?)",
      );
      conn.exec("BEGIN IMMEDIATE");
      for (const item of JSON.parse(readFileSync(legacy, "utf8"))) {
        insert.run(item.email.toLowerCase(), item.subscribedAt);
      }
      conn.exec("PRAGMA user_version=1; COMMIT");
    }
    if (process.env.NEXT_PHASE !== 'phase-production-build') scheduleSnapshots(conn,dir);
    database = conn;
    return conn;
  } catch (error) {
    conn.close();
    throw error;
  }
}

const remote = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
const base = () =>
  process.env.VERCEL_ENV === "production" ? "production/" : "preview/";

async function write(
  key: string,
  item: unknown,
  overwrite = false,
  ifMatch?: string,
) {
  await put(base() + key, JSON.stringify(item), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: overwrite,
    ifMatch,
  });
}
async function read<T>(key: string) {
  const result = await get(base() + key, {
    access: "private",
    useCache: false,
  });
  if (!result?.stream) return null;
  return {
    item: (await new Response(result.stream).json()) as T,
    etag: result.blob.etag,
  };
}
async function records<T>(folder: string) {
  let cursor: string | undefined;
  const rows: T[] = [];
  do {
    const page = await list({
      prefix: base() + folder + "/",
      cursor,
      limit: 25,
    });
    const items = await Promise.all(
      page.blobs.map((blob) => read<T>(blob.pathname.slice(base().length))),
    );
    for (const entry of items) if (entry) rows.push(entry.item);
    cursor = page.cursor;
  } while (cursor);
  return rows;
}
type Post = { article: InsightArticle; published: boolean };
type Lead = {
  id: string;
  created: string;
  status: string;
  delivery: string;
  details: InquiryInput;
};
type Subscriber = { email: string; created: string };
export async function articles(includeDrafts = false) {
  const items = new Map(
    INSIGHTS.map((article) => [article.slug, { article, published: true }]),
  );
  let posts: Post[] = [];
  if (remote()) {
    try {
      posts = await records<Post>("posts");
    } catch (error) {
      if (includeDrafts) throw error;
      console.error("Article store unavailable");
    }
  } else if (!process.env.VERCEL) {
    posts = db()
      .prepare("SELECT * FROM posts")
      .all()
      .map((row) => ({
        article: JSON.parse(String(row.article)),
        published: Boolean(row.published),
      }));
  }
  for (const post of posts) items.set(post.article.slug, post);
  return Array.from(items.values())
    .filter((item) => includeDrafts || item.published)
    .sort((a, b) => b.article.publishedAt.localeCompare(a.article.publishedAt));
}
export async function savePost(post: Post, create: boolean) {
  if (remote())
    return write("posts/" + post.article.slug + ".json", post, !create);
  db()
    .prepare("INSERT OR REPLACE INTO posts VALUES (?,?,?)")
    .run(
      post.article.slug,
      JSON.stringify(post.article),
      Number(post.published),
    );
}
export async function subscribe(email: string) {
  if (remote()) {
    const key =
      "subscribers/" +
      createHash("sha256").update(email).digest("hex") +
      ".json";
    try {
      await write(key, { email, created: new Date().toISOString() });
    } catch (error) {
      if (!(await read<Subscriber>(key))) throw error;
    }
    return;
  }
  db()
    .prepare("INSERT OR IGNORE INTO subscribers(email) VALUES (?)")
    .run(email);
}
export async function saveLead(id: string, details: InquiryInput) {
  if (remote())
    return write("leads/" + id + ".json", {
      id,
      details,
      status: "New",
      delivery: "Pending",
      created: new Date().toISOString(),
    });
  db()
    .prepare("INSERT INTO leads(id,details) VALUES(?,?)")
    .run(id, JSON.stringify(details));
}
export async function updateLead(
  id: string,
  field: "delivery" | "status",
  value: string,
) {
  if (remote()) {
    if (!/^VC-[a-z0-9-]+$/i.test(id)) throw Error("Invalid id");
    const key = "leads/" + id + ".json";
    for (let i = 0; i < 3; i++) {
      const old = await read<Lead>(key);
      if (!old) throw Error("Lead missing");
      try {
        return await write(
          key,
          { ...old.item, [field]: value },
          true,
          old.etag,
        );
      } catch (error) {
        if (!(error instanceof BlobPreconditionFailedError) || i === 2)
          throw error;
      }
    }
    return;
  }
  db()
    .prepare(
      field === "status"
        ? "UPDATE leads SET status=? WHERE id=?"
        : "UPDATE leads SET delivery=? WHERE id=?",
    )
    .run(value, id);
}
export async function dashboard() {
  const posts = await articles(true);
  if (remote()) {
    const [leads, subscribers] = await Promise.all([
      records<Lead>("leads"),
      records<Subscriber>("subscribers"),
    ]);
    const recent = (a: Subscriber | Lead, b: Subscriber | Lead) =>
      b.created.localeCompare(a.created);
    return {
      leads: leads.sort(recent),
      subscribers: subscribers.sort(recent),
      posts,
    };
  }
  return {
    posts,
    leads: db()
      .prepare("SELECT * FROM leads ORDER BY rowid DESC")
      .all()
      .map((row) => ({ ...row, details: JSON.parse(String(row.details)) })),
    subscribers: db()
      .prepare("SELECT * FROM subscribers ORDER BY rowid DESC")
      .all(),
  };
}
