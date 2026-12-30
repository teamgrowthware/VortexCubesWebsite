"use client";
import { trackEvent } from "@/lib/analytics";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import {
  BUDGET_RANGES,
  ENGAGEMENT_MODELS,
  inquirySchema,
  PROJECT_TYPES,
  type InquiryInput,
} from "@/lib/inquiry-schema";
import { cn, getWhatsAppUrl } from "@/lib/utils";
import { SITE } from "@/content/site";

export function ProjectInquiryForm() {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      projectType: PROJECT_TYPES[0],
      budgetRange: BUDGET_RANGES[1],
      engagementModel: ENGAGEMENT_MODELS[0],
      description: "",
      website: "",
    },
  });

  const onSubmit = async (values: InquiryInput) => {
    setServerError(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || "Unable to submit right now.");
        return;
      }
      trackEvent("generate_lead", "project");
      setSuccessInfo({ referenceId: json.referenceId, message: json.message });
      reset();
    } catch {
      setServerError("Network error submitting inquiry. Please message us on WhatsApp.");
    }
  };

  if (successInfo) {
    return (
      <div className="rounded-3xl border border-emerald-500/35 bg-graphite p-8 text-white sm:p-10">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-white">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm text-zinc-300">{successInfo.message}</p>
        <p className="mt-4 inline-flex rounded-full border border-white/12 bg-obsidian px-3.5 py-1.5 font-mono text-xs text-vortex-soft">
          Reference ID: {successInfo.referenceId}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSuccessInfo(null)}
            className="rounded-full bg-vortex px-6 py-3 text-sm font-semibold text-white cursor-pointer hover:bg-vortex-hover"
          >
            Send Another
          </button>
          <a
            href={getWhatsAppUrl(`Hi Vortexcubes, inquiry ref: ${successInfo.referenceId}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 px-5 py-3 text-sm font-medium text-emerald-300"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Director
          </a>
        </div>
      </div>
    );
  }

  const inputClass = (hasErr: boolean) =>
    cn(
      "mt-1.5 w-full rounded-xl border bg-obsidian px-4 py-3 text-sm text-white placeholder:text-zinc-500 outline-none transition-colors focus:ring-2",
      hasErr
        ? "border-rose-500 focus:ring-rose-500/25"
        : "border-white/12 focus:border-vortex focus:ring-vortex/25"
    );

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5 rounded-3xl border border-white/10 bg-graphite/85 p-6 sm:p-9"
    >
      <div className="border-b border-white/10 pb-4">
        <p className="font-mono-label text-vortex">Project Brief</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-white">
          Tell us what you&apos;re building.
        </h2>
      </div>

      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" {...register("website")} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="vc-name" className="text-xs font-medium text-zinc-300">Full Name *</label>
          <input id="vc-name" type="text" placeholder="Your name" className={inputClass(Boolean(errors.name))} {...register("name")} />
          {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="vc-email" className="text-xs font-medium text-zinc-300">Work Email *</label>
          <input id="vc-email" type="email" placeholder="you@company.com" className={inputClass(Boolean(errors.email))} {...register("email")} />
          {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="vc-phone" className="text-xs font-medium text-zinc-300">Phone / WhatsApp</label>
          <input id="vc-phone" type="tel" placeholder="+91 / +1 / +44 ..." className={inputClass(Boolean(errors.phone))} {...register("phone")} />
        </div>
        <div>
          <label htmlFor="vc-company" className="text-xs font-medium text-zinc-300">Company</label>
          <input id="vc-company" type="text" placeholder="Company name" className={inputClass(Boolean(errors.company))} {...register("company")} />
        </div>
        <div>
          <label htmlFor="vc-type" className="text-xs font-medium text-zinc-300">Project Type *</label>
          <select id="vc-type" className={inputClass(Boolean(errors.projectType))} {...register("projectType")}>
            {PROJECT_TYPES.map((pt) => <option key={pt} value={pt} className="bg-obsidian">{pt}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="vc-budget" className="text-xs font-medium text-zinc-300">Budget Range *</label>
          <select id="vc-budget" className={inputClass(Boolean(errors.budgetRange))} {...register("budgetRange")}>
            {BUDGET_RANGES.map((b) => <option key={b} value={b} className="bg-obsidian">{b}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="vc-model" className="text-xs font-medium text-zinc-300">Engagement Model *</label>
        <select id="vc-model" className={inputClass(Boolean(errors.engagementModel))} {...register("engagementModel")}>
          {ENGAGEMENT_MODELS.map((m) => <option key={m} value={m} className="bg-obsidian">{m}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="vc-desc" className="text-xs font-medium text-zinc-300">Project Description *</label>
        <textarea id="vc-desc" rows={4} placeholder="Share goals, timeline, and key features..." className={inputClass(Boolean(errors.description))} {...register("description")} />
        {errors.description && <p className="mt-1 text-xs text-rose-400">{errors.description.message}</p>}
      </div>

      {serverError && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-xs text-rose-200">
          {serverError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-2 rounded-full bg-vortex px-7 py-3.5 text-sm font-semibold text-white hover:bg-vortex-hover disabled:opacity-65 cursor-pointer"
        >
          {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</> : <>Send Project Brief <ArrowRight className="h-4 w-4" /></>}
        </button>
        <p className="text-xs text-zinc-400">
          Or email <a href={`mailto:${SITE.email}`} className="text-white hover:text-vortex">{SITE.email}</a>
        </p>
      </div>
    </form>
  );
}
