import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3, Brain, Clock, Play, Workflow } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { SAMPLE_SESSIONS } from "@/features/interview/data/demo-telemetry";

export const metadata: Metadata = { title: "Interview Detail" };

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const matched =
    SAMPLE_SESSIONS.find((s) => s.id === id) ?? SAMPLE_SESSIONS[0];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <Link
            href={ROUTES.INTERVIEWS}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to sessions
          </Link>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
            {matched.title}
          </h2>
          <div className="mt-1.5 flex flex-wrap items-center gap-3 font-mono text-xs text-[var(--color-text-tertiary)]">
            <span>ID: {id}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {matched.durationMins} mins
            </span>
            <span>·</span>
            <span className="text-[var(--color-accent-400)]">{matched.signal}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={ROUTES.INTERVIEW_CANVAS(id)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2.5 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            <Workflow className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
            Design canvas
          </Link>
          <Link
            href={ROUTES.INTERVIEW_SESSION(id)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2.5 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            <Play className="h-3.5 w-3.5" />
            Resume studio
          </Link>
          <Link
            href={ROUTES.INTERVIEW_REPORT(id)}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-4 py-2.5 text-xs font-semibold text-white shadow-[var(--shadow-glow)] hover:brightness-110 transition-all"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            View performance report
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Overall Score", value: `${matched.overallScore} / 100` },
          { label: "Speaking Pace", value: `${matched.wpm} WPM` },
          { label: "Vocal Clarity", value: `${matched.clarity}%` },
          { label: "Filler Density", value: `${matched.fillerPercent}%` },
        ].map((stat) => (
          <div key={stat.label} className="surface-card rounded-2xl p-5">
            <p className="text-xs text-[var(--color-text-tertiary)]">{stat.label}</p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="surface-card rounded-2xl p-7 space-y-4">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <Brain className="h-4 w-4 text-[var(--color-brand-400)]" />
          <span>Multi-Agent Executive Summary</span>
        </div>
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {matched.summary}
        </p>
      </div>
    </div>
  );
}
