"use client";
import { trackEvent } from "@/lib/analytics";

import { useState } from "react";
import { ArrowRight, Calendar, CheckCircle2, Clock3, Globe2, Loader2, MessageCircle } from "lucide-react";
import { cn, getWhatsAppUrl } from "@/lib/utils";
const zones = ["Asia/Kolkata","America/New_York","America/Los_Angeles","America/Toronto","Europe/London","Europe/Berlin","Australia/Sydney","Asia/Dubai","Asia/Singapore","UTC"];
function calendarUrl(date:string, slot:string, timezone:string, reference:string){
  const [hours, minutes]=slot.slice(0,5).split(":").map(Number);
  const start=(hours%12+(slot.endsWith("PM")?12:0))*60+minutes;
  const local=(m:number)=>date.replaceAll("-","")+"T"+String(Math.floor(m/60)).padStart(2,"0")+String(m%60).padStart(2,"0")+"00";
  return "https://calendar.google.com/calendar/render?"+new URLSearchParams({
    action:"TEMPLATE",text:"Vortexcubes consultation (pending confirmation)",ctz:timezone,
    dates:local(start)+"/"+local(start+30),details:"Requested time only. Reference "+reference
  });
}

const TIME_SLOTS = [
  "10:00 AM",
  "11:30 AM",
  "02:00 PM",
  "04:00 PM",
  "06:30 PM",
  "08:30 PM",
];

const TOPICS = [
  "MVP / Startup Product Scoping",
  "Custom Software / SaaS Platform",
  "AI Agents & Automation",
  "ERP / CRM / Digital Transformation",
  "White-Label / Dedicated Team",
  "Digital Growth & Lead Generation",
];

export function ConsultationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [timezone, setTimezone] = useState<string>("Asia/Kolkata");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(TIME_SLOTS[2]);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const website = new FormData(e.currentTarget).get("website") ?? "";
    setError(null);
    if (!name.trim() || !email.trim() || !date) {
      setError("Please fill your name, email, and preferred date.");
      return;
    }

    setSubmitting(true);
    try {
      const description = [
        `Consultation Request`,
        `Topic: ${topic}`,
        `Preferred Date: ${date}`,
        `Preferred Time: ${slot} (${timezone})`,
        notes.trim() ? `Notes: ${notes.trim()}` : "",
      ]
        .filter(Boolean)
        .join("\n");

      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType: topic,
          budgetRange: "Flexible / Monthly Retainer",
          engagementModel: "Discovery / Technical Consultation",
          description,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Unable to book right now. Please try WhatsApp.");
        return;
      }
      trackEvent("generate_lead", "consultation");
      setConfirmedRef(json.referenceId);
    } catch {
      setError("Network error. Please try again or reach us via WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedRef) {
    return (
      <div className="rounded-3xl border border-emerald-500/35 bg-graphite p-8 text-white sm:p-10">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h2 className="mt-5 font-display text-2xl font-semibold text-white">
          Consultation Request Received
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          We received your request for <strong className="text-white">{date}</strong> at{" "}
          <strong className="text-white">{slot}</strong> ({timezone}). Our team will confirm
          the calendar invite shortly.
        </p>
        <p className="mt-4 inline-flex rounded-full border border-white/12 bg-obsidian px-4 py-1.5 font-mono text-xs text-vortex-soft">
          Reference ID: {confirmedRef}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a className="rounded-full border border-orange-400 px-5 py-3 text-sm" href={calendarUrl(date,slot,timezone,confirmedRef)} target="_blank" rel="noopener noreferrer">Hold in Google Calendar</a>
          <button
            type="button"
            onClick={() => setConfirmedRef(null)}
            className="rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white hover:bg-vortex-hover cursor-pointer"
          >
            Book Another Slot
          </button>
          <a
            href={getWhatsAppUrl(`Hi Vortexcubes, consultation ref ${confirmedRef} (${date} at ${slot} ${timezone}).`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 px-5 py-3 text-sm font-medium text-emerald-300"
          >
            <MessageCircle className="h-4 w-4" />
            Confirm on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  const inputCls =
    "mt-1.5 w-full rounded-xl border border-white/12 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none focus:border-vortex focus:ring-2 focus:ring-vortex/25";

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-6 rounded-3xl border border-white/10 bg-graphite/85 p-6 sm:p-9"
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="border-b border-white/10 pb-4">
        <p className="font-mono-label text-vortex">30-Minute Discovery Call</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-white">
          Pick a time that fits your timezone.
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-xs font-medium text-zinc-300">Full Name *</label>
          <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="c-email" className="text-xs font-medium text-zinc-300">Work Email *</label>
          <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className={inputCls} />
        </div>
        <div>
          <label htmlFor="c-company" className="text-xs font-medium text-zinc-300">Company</label>
          <input id="c-company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company or startup" className={inputCls} />
        </div>
        <div>
          <label htmlFor="c-topic" className="text-xs font-medium text-zinc-300">Consultation Topic</label>
          <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputCls}>
            {TOPICS.map((t) => <option key={t} value={t} className="bg-obsidian">{t}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-tz" className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
            <Globe2 className="h-3.5 w-3.5 text-vortex" />
            Timezone
          </label>
          <select id="c-tz" value={timezone} onChange={(e) => setTimezone(e.target.value)} className={inputCls}>
            {zones.map(zone=><option key={zone} className="bg-obsidian">{zone}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="c-date" className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
            <Calendar className="h-3.5 w-3.5 text-vortex" />
            Preferred Date *
          </label>
          <input id="c-date" type="date" min={new Date().toLocaleDateString("sv-SE",{timeZone:timezone})} required value={date} onChange={(e) => setDate(e.target.value)} className={inputCls} />
        </div>
      </div>

      <div>
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-zinc-300">
          <Clock3 className="h-3.5 w-3.5 text-vortex" />
          Preferred Time Slot
        </p>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((ts) => (
            <button
              key={ts}
              type="button"
              onClick={() => setSlot(ts)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-medium transition-all cursor-pointer",
                slot === ts
                  ? "border-vortex bg-vortex text-white"
                  : "border-white/12 bg-obsidian text-zinc-300 hover:border-white/30"
              )}
            >
              {ts}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="c-notes" className="text-xs font-medium text-zinc-300">Context / Goals (optional)</label>
        <textarea id="c-notes" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What would you like to cover on the call?" className={inputCls} />
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-full bg-vortex px-7 py-3.5 text-sm font-semibold text-white hover:bg-vortex-hover disabled:opacity-65 cursor-pointer"
      >
        {submitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Requesting Slot...</> : <>Request Consultation <ArrowRight className="h-4 w-4" /></>}
      </button>
    </form>
  );
}

