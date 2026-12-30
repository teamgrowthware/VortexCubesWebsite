import { DatabaseSync } from "node:sqlite";
import { mkdirSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { INSIGHTS, type InsightArticle } from "@/content/insights";

let database: DatabaseSync | undefined;

export function db() {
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
    database = conn;
    return conn;
  } catch (error) {
    conn.close();
    throw error;
  }
}

export function articles(includeDrafts = false) {
  const items = new Map(
    INSIGHTS.map((article) => [article.slug, { article, published: true }]),
  );
  for (const row of db().prepare("SELECT * FROM posts").all()) {
    const article: InsightArticle = JSON.parse(String(row.article));
    items.set(article.slug, { article, published: Boolean(row.published) });
  }
  return Array.from(items.values())
    .filter((item) => includeDrafts || item.published)
    .sort((a, b) => b.article.publishedAt.localeCompare(a.article.publishedAt));
}
