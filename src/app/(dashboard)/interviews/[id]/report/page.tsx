import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowLeft, Award, Brain, MessageSquare } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = { title: "Interview Report" };

export default function InterviewReportPage() {
  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Performance Report
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Comprehensive scoring, speech cognitive telemetry, and multi-agent feedback.
          </p>
        </div>
        <Link
          href={ROUTES.PRACTICE}
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to practice
        </Link>
      </div>

      {/* Headline Outcomes */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Overall Score</span>
            <Award className="h-4 w-4 text-[var(--color-cyan-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight tabular-nums text-[var(--color-text-primary)]">
            — / 100
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Hiring Signal</span>
            <Brain className="h-4 w-4 text-[var(--color-accent-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-accent-400)]">
            Pending Session
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Speech Clarity</span>
            <Activity className="h-4 w-4 text-[var(--color-magenta-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight tabular-nums text-[var(--color-text-primary)]">
            —
          </p>
        </div>
      </div>

      {/* Speech Analytics Breakdown */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-accent-400)]">
            Component 5 · Cognitive Audio Telemetry
          </span>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
            Communication &amp; Delivery Metrics
          </h3>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Words / Min", hint: "Target 110–160" },
            { label: "Filler Density", hint: "um, uh, like ratio" },
            { label: "Clarity Index", hint: "Acoustic stability" },
            { label: "Confidence", hint: "Delivery presence" },
            { label: "Hesitations", hint: "MFCC spike events" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-4"
            >
              <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">{stat.label}</p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-[var(--color-text-primary)]">
                —
              </p>
              <p className="mt-1 text-[11px] text-[var(--color-text-tertiary)]">{stat.hint}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Transcript & Evaluation Placeholder */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <MessageSquare className="h-4 w-4 text-[var(--color-brand-400)]" />
          <span>Transcript &amp; Agent Critique</span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          Complete a live interview session to populate per-question transcripts, Devil&apos;s Advocate follow-ups, and structured rubric scores.
        </p>
      </section>
    </div>
  );
}
