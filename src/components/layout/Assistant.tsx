"use client";
import { useState } from "react";
import Link from "next/link";
import { FAQS } from "@/content/faqs";
import { SITE } from "@/content/site";
import { X, MessageSquareText } from "lucide-react";

const knowledge = [
  ...FAQS,
  {
    q: "contact email phone location address office indore",
    a: SITE.address.full + " · " + SITE.email + " · " + SITE.managementPhone,
  },
  {
    q: "cost price budget rates quote charges kitna paisa",
    a: "Pricing depends on features, integrations and timing. Send a short brief through Contact for a project estimate.",
  },
  {
    q: "book consultation schedule call meeting appointment",
    a: "Request a 30-minute discovery call below. The team will confirm your preferred time.",
  },
  {
    q: "portfolio examples projects work samples",
    a: "See the Work page for selected projects, including CloudPages and Prospectss.",
  },
];
const words = (s: string) =>
  s
    .toLowerCase()
    .match(/[a-z0-9]+/g)
    ?.filter(
      (w) =>
        ![
          "you",
          "does",
          "the",
          "what",
          "how",
          "your",
          "are",
          "with",
          "for",
          "can",
          "and",
          "our",
          "vortexcubes",
          "provide",
          "have",
          "from",
          "that",
          "this",
          "need",
          "want",
        ].includes(w) && w.length > 2,
    )
    .map((w) => w.replace(/s$/, "")) || [];
const documents = knowledge.map(
  (item) => new Set(words(item.q + " " + item.a)),
);
function answer(input: string) {
  const tokens = new Set(words(input));
  let best = 0,
    reply =
      "Try asking about services, pricing or booking a call. For project-specific advice, contact our team.";
  documents.forEach((doc, i) => {
    let score = 0;
    for (const token of tokens) {
      if (!doc.has(token)) continue;
      const weight = Math.log(
        (documents.length + 1) / documents.filter((d) => d.has(token)).length,
      );
      score += weight * (words(knowledge[i].q).includes(token) ? 3 : 1);
    }
    if (score > best) {
      best = score;
      reply = knowledge[i].a;
    }
  });
  return reply;
}
export function Assistant() {
  const [busy, setBusy] = useState(false);
  const [ai, setAi] = useState(false);
  async function ask() {
    if (!ai) {
      setResult(answer(query));
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: query }),
      });
      if (!response.ok) throw Error();
      setResult((await response.json()).answer);
    } catch {
      setResult("AI is unavailable. From our FAQs: " + answer(query));
    } finally {
      setBusy(false);
    }
  }
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState("");
  return (
    <div
      className="assistant fixed bottom-5 left-5 z-40 text-sm"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      {open && (
        <aside
          data-lenis-prevent
          aria-label="Vortexcubes FAQ assistant"
          className="absolute bottom-14 left-0 w-[min(22rem,calc(100vw-2.5rem))] max-h-[65svh] overflow-y-auto rounded-3xl border border-white/15 bg-graphite p-5 shadow-2xl"
        >
          <h2 className="text-xl font-semibold mb-3">Ask Vortexcubes</h2>
          <p className="text-zinc-400 mb-4">
            FAQ answers are matched on your device.
          </p>
          <div className="flex flex-wrap gap-2">
            {["Services", "Pricing", "Book a call"].map((q) => (
              <button
                key={q}
                onClick={() => {
                  setQuery(q);
                  setResult(answer(q));
                }}
              >
                {q}
              </button>
            ))}
          </div>
          {process.env.NEXT_PUBLIC_AI_ENABLED === "true" && (
            <label className="mt-4 block">
              <input
                type="checkbox"
                checked={ai}
                onChange={(e) => setAi(e.target.checked)}
              />{" "}
              Send my question to the AI provider. Avoid private details.
            </label>
          )}
          <form
            className="mt-4"
            onSubmit={(e) => {
              e.preventDefault();
              void ask();
            }}
          >
            <input
              aria-label="Question"
              placeholder="Can you build an MVP?"
              required
              maxLength={250}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button disabled={busy}>{busy ? "Thinking..." : "Ask"}</button>
          </form>
          <p role="status" className="my-4 leading-relaxed">
            {result}
          </p>
          <div className="flex justify-between text-vortex-soft">
            <Link onClick={() => setOpen(false)} href="/contact">
              Contact
            </Link>
            <Link href="/work" onClick={() => setOpen(false)}>
              Work
            </Link>
            <Link href="/book-consultation" onClick={() => setOpen(false)}>
              Book a call
            </Link>
          </div>
        </aside>
      )}
      <button
        className="flex items-center gap-2 border border-orange-400/40 shadow-xl"
        aria-expanded={open}
        aria-label={open ? "Close assistant" : "Open assistant"}
        onClick={() => setOpen(!open)}
      >
        {open ? (
          <X size={18} />
        ) : (
          <MessageSquareText size={18} className="text-vortex" />
        )}
        <span className="hidden sm:inline">Ask us</span>
      </button>
    </div>
  );
}
