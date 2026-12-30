import { timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { db, articles } from "@/lib/store";

const edit = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("lead"),
    id: z.string(),
    status: z.enum(["New", "Contacted", "Won", "Closed"]),
  }),
  z.object({
    action: z.literal("post"),
    published: z.boolean(),
    create: z.boolean().optional(),
    article: z.object({
      slug: z
        .string()
        .max(120)
        .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      title: z.string().trim().min(3).max(160),
      excerpt: z.string().trim().min(5).max(400),
      category: z.enum([
        "Engineering",
        "AI & Automation",
        "SaaS Strategy",
        "Digital Growth",
      ]),
      author: z.string().trim().min(2).max(100),
      publishedAt: z.string().date(),
      readTime: z.string().max(30),
      sections: z
        .array(
          z.object({
            heading: z.string().max(200),
            body: z.array(z.string().max(12000)).min(1),
            bullets: z.array(z.string().max(1000)).optional(),
          }),
        )
        .min(1)
        .max(50),
    }),
  }),
]);

async function handle(request: Request) {
  const key = process.env.ADMIN_TOKEN;
  const supplied = Buffer.from(request.headers.get("authorization") || "");
  const expected = Buffer.from("Bearer " + key);
  if (
    !key ||
    key.length < 32 ||
    supplied.length !== expected.length ||
    !timingSafeEqual(supplied, expected)
  ) {
    return Response.json(
      { error: "Admin access unavailable or invalid key." },
      { status: 401 },
    );
  }
  const sql = db();
  if (request.method === "POST") {
    const input = edit.safeParse(await request.json().catch(() => null));
    if (!input.success)
      return Response.json(
        { error: "Check the article fields, slug and date." },
        { status: 400 },
      );
    const data = input.data;
    if (data.action === "lead") {
      sql
        .prepare("UPDATE leads SET status=? WHERE id=?")
        .run(data.status, data.id);
    } else {
      if (
        data.create &&
        articles(true).some((item) => item.article.slug === data.article.slug)
      ) {
        return Response.json(
          { error: "Choose a different slug." },
          { status: 409 },
        );
      }
      sql
        .prepare("INSERT OR REPLACE INTO posts VALUES (?,?,?)")
        .run(
          data.article.slug,
          JSON.stringify(data.article),
          Number(data.published),
        );
    }
  }
  return Response.json(
    {
      leads: sql
        .prepare("SELECT * FROM leads ORDER BY rowid DESC")
        .all()
        .map((row) => ({ ...row, details: JSON.parse(String(row.details)) })),
      subscribers: sql
        .prepare("SELECT * FROM subscribers ORDER BY rowid DESC")
        .all(),
      posts: articles(true),
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export { handle as GET, handle as POST };
