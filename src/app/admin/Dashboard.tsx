"use client";

import { useState } from "react";
import type { InquiryInput } from "@/lib/inquiry-schema";
import type { InsightArticle } from "@/content/insights";

type Snapshot = {
  leads: {
    id: string;
    created: string;
    status: string;
    delivery: string;
    details: InquiryInput;
  }[];
  subscribers: { email: string; created: string }[];
  posts: { published: boolean; article: InsightArticle }[];
};

export default function Dashboard() {
  const [token, setToken] = useState("");
  const [data, setData] = useState<Snapshot>();
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState<keyof Snapshot>("leads");
  const [draft, setDraft] = useState<InsightArticle>();
  async function refresh(change?: object) {
    setBusy(true);
    setNotice("");
    try {
      const response = await fetch("/api/admin", {
        method: change ? "POST" : "GET",
        headers: {
          Authorization: "Bearer " + token,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(change),
        cache: "no-store",
      });
      if (!response.ok)
        throw new Error(
          response.status === 401
            ? "Check your admin key."
            : response.status === 409
              ? "That slug is already in use."
              : "Check your fields and try again.",
        );
      setData(await response.json());
      setDraft(undefined);
      if (change) setNotice("Saved");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Connection failed");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="office mx-auto max-w-5xl px-6 pt-36 pb-32">
      <h1 className="font-display text-4xl mb-6">Vortexcubes admin</h1>
      <p role="status" className="text-orange-300">
        {notice}
      </p>
      {!data ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            refresh();
          }}
        >
          <label>
            Admin key
            <input
              type="password"
              required
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </label>
          <button disabled={busy}>Sign in</button>
        </form>
      ) : (
        <>
          <nav className="flex flex-wrap gap-2 mb-6">
            {(["leads", "subscribers", "posts"] as const).map((t) => (
              <button
                key={t}
                aria-pressed={tab === t}
                onClick={() => setTab(t)}
              >
                {t} ({data[t].length})
              </button>
            ))}
            <button disabled={busy} onClick={() => refresh()}>
              Refresh
            </button>
            <button
              disabled={busy}
              onClick={() => {
                setData(undefined);
                setToken("");
                setDraft(undefined);
                setNotice("");
              }}
            >
              Sign out
            </button>
          </nav>
          {tab === "leads" &&
            data.leads.map(({ id, details: d, created, status, delivery }) => (
              <article key={id}>
                <small>
                  {id} · {created} UTC · Email {delivery}
                </small>
                <h2 className="text-xl font-bold">
                  {d.name} · {d.company}
                </h2>
                <p>
                  {d.email} {d.phone}
                </p>
                <p>
                  {d.projectType} · {d.engagementModel} · {d.budgetRange}
                </p>
                <p className="whitespace-pre-line text-zinc-300 my-4">
                  {d.description}
                </p>
                <label>
                  Lead status
                  <select
                    disabled={busy}
                    value={status}
                    onChange={(e) =>
                      refresh({ action: "lead", id, status: e.target.value })
                    }
                  >
                    {["New", "Contacted", "Won", "Closed"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </article>
            ))}
          {tab === "subscribers" &&
            data.subscribers.map((s) => (
              <article key={s.email}>
                {s.email} · {s.created} UTC
              </article>
            ))}
          {tab === "posts" && (
            <>
              <button
                onClick={() =>
                  setDraft({
                    title: "",
                    slug: "",
                    category: "Engineering",
                    readTime: "",
                    author: "Vortexcubes",
                    excerpt: "",
                    publishedAt: new Date().toISOString().slice(0, 10),
                    sections: [],
                  })
                }
              >
                New article
              </button>
              {draft && (
                <form
                  key={draft.slug}
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fields = new FormData(e.currentTarget);
                    const body = String(fields.get("body"));
                    const sections = body
                      .split(/^## /m)
                      .filter((x) => x.trim())
                      .map((part) => {
                        const [heading, ...lines] = part.trim().split("\n");
                        return {
                          heading,
                          body: lines.filter(
                            (l) => l.trim() && !l.startsWith("- "),
                          ),
                          bullets: lines
                            .filter((l) => l.startsWith("- "))
                            .map((l) => l.slice(2)),
                        };
                      });
                    if (
                      !sections.length ||
                      sections.some((s) => !s.body.length)
                    ) {
                      setNotice(
                        "Add a heading and a paragraph to each section.",
                      );
                      return;
                    }
                    refresh({
                      action: "post",
                      published: fields.has("published"),
                      create: !draft.slug,
                      article: {
                        ...Object.fromEntries(fields),
                        sections,
                        readTime:
                          Math.ceil(body.split(/\s+/).length / 220) +
                          " min read",
                      },
                    });
                  }}
                >
                  {(
                    [
                      "title",
                      "slug",
                      "author",
                      "publishedAt",
                      "excerpt",
                    ] as const
                  ).map((k) => (
                    <label key={k}>
                      {k}
                      <input
                        name={k}
                        type={k === "publishedAt" ? "date" : "text"}
                        readOnly={k === "slug" && !!draft.slug}
                        required
                        defaultValue={draft[k]}
                        pattern={
                          k === "slug" ? "[a-z0-9]+(-[a-z0-9]+)*" : undefined
                        }
                      />
                    </label>
                  ))}
                  <label>
                    Category
                    <select name="category" defaultValue={draft.category}>
                      {[
                        "Engineering",
                        "AI & Automation",
                        "SaaS Strategy",
                        "Digital Growth",
                      ].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Start each section with ## Heading followed by paragraphs on
                    separate lines. Use - for bullets.
                    <textarea
                      required
                      rows={10}
                      name="body"
                      defaultValue={draft.sections
                        .map((s) =>
                          [
                            "## " + s.heading,
                            ...s.body,
                            ...(s.bullets || []).map((b) => "- " + b),
                          ].join("\n"),
                        )
                        .join("\n\n")}
                    />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="published"
                      defaultChecked={
                        data.posts.find((p) => p.article.slug === draft.slug)
                          ?.published
                      }
                    />{" "}
                    Publish on site
                  </label>
                  <button disabled={busy}>Save article</button>
                </form>
              )}
              {data.posts.map(({ article, published }) => (
                <article key={article.slug}>
                  <button
                    onClick={() => {
                      setDraft(article);
                      window.scrollTo(0, 0);
                    }}
                  >
                    Edit
                  </button>{" "}
                  {published ? "Live" : "Draft"} · {article.title}
                </article>
              ))}
            </>
          )}
        </>
      )}
    </section>
  );
}
