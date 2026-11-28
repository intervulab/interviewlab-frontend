import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BarChart3, Play } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export const metadata: Metadata = { title: "Interview Detail" };

export default async function InterviewDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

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
            Interview Session
          </h2>
          <p className="mt-1 font-mono text-xs text-[var(--color-text-tertiary)]">
            ID: {id}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={ROUTES.INTERVIEW_SESSION(id)}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2.5 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            <Play className="h-3.5 w-3.5" />
            Resume studio
          </Link>
          <Link
            href={ROUTES.INTERVIEW_REPORT(id)}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-4 py-2.5 text-xs font-semibold text-white shadow-[var(--shadow-glow)] hover:bg-[var(--color-brand-600)] transition-colors"
          >
            <BarChart3 className="h-3.5 w-3.5" />
            View performance report
          </Link>
        </div>
      </div>

      <div className="surface-card rounded-2xl p-10 text-center space-y-3">
        <p className="text-sm font-medium text-[var(--color-text-primary)]">
          Session summary &amp; transcript replay
        </p>
        <p className="mx-auto max-w-md text-sm text-[var(--color-text-secondary)]">
          Open the performance report to inspect your evaluation breakdown, WPM pacing, hesitation telemetry, and recorded transcripts.
        </p>
      </div>
    </div>
  );
}
