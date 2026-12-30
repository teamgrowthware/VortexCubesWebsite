"use client";
import { trackEvent } from "@/lib/analytics";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website") ?? "";
    setFeedback("");
    if (!email.trim()) {
      setStatus("error");
      setFeedback("Please enter your email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setFeedback("Please accept the Privacy Policy to subscribe.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), website, consent: true }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(json.error || "Subscription failed. Please try again.");
        return;
      }
      trackEvent("newsletter_signup", "newsletter");
      setStatus("success");
      setFeedback(json.message);
      setEmail("");
      setConsent(false);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section className="relative bg-obsidian py-16 text-white sm:py-20">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <div className="grid items-center gap-8 rounded-3xl border border-white/10 bg-graphite/80 p-7 sm:p-10 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white sm:text-3xl">
              Engineering, AI & growth notes — no spam.
            </h2>
            <p className="text-sm text-zinc-400">
              Practical architecture lessons, product launches, and growth playbooks
              from our team.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-3 lg:col-span-6">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="you@company.com"
                aria-label="Email address for newsletter"
                className="flex-1 rounded-full border border-white/14 bg-obsidian px-5 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-vortex focus:ring-2 focus:ring-vortex/25"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-vortex-hover disabled:opacity-65 cursor-pointer"
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Subscribe
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-zinc-400 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-3.5 w-3.5 accent-vortex rounded"
              />
              <span>
                I agree to receive occasional updates in accordance with the{" "}
                <Link href="/privacy-policy" className="text-zinc-200 underline hover:text-vortex">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            {feedback && (
              <p
                className={`flex items-center gap-1.5 text-xs ${
                  status === "success" ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {status === "success" && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />}
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

