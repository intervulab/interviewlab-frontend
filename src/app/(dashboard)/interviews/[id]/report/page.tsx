"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Award,
  CheckCircle2,
  Cpu,
  MessageSquareText,
  Mic,
  RotateCcw,
} from "lucide-react";
import { getReport, generateReport } from "@/features/backend/api";
import type { SessionReportDto } from "@/features/backend/types";
import { ROUTES } from "@/lib/constants";
import { ApiClientError } from "@/lib/api-client";
import { CardSkeleton } from "@/components/shared/loading-skeleton";
import { cn } from "@/lib/utils";

export default function InterviewReportPage() {
  const params = useParams();
  const sessionId = params.id as string;
  const [report, setReport] = useState<SessionReportDto | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        try {
          const data = await getReport(sessionId);
          setReport(data);
        } catch {
          const data = await generateReport(sessionId);
          setReport(data);
        }
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Report unavailable");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [sessionId]);

  if (loading) {
    return (
      <div className="space-y-6 py-4">
        <CardSkeleton />
        <div className="grid gap-4 md:grid-cols-2">
          <CardSkeleton />
          <CardSkeleton />
        </div>
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="surface-card rounded-2xl p-8 space-y-4">
        <p className="text-sm font-medium text-[var(--color-danger-400)]">
          {error ?? "No report available for this session."}
        </p>
        <Link
          href={ROUTES.PRACTICE}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-brand-600)] transition-colors"
        >
          Start another session
        </Link>
      </div>
    );
  }

  const audio = (report.detailedFeedback?.audioMetrics ?? null) as Record<string, unknown> | null;
  const wpm = num(audio?.averageWPM);
  const fillers = num(audio?.fillerWordCount);
  const clarity = num(audio?.clarityScore);
  const confidence = num(audio?.confidenceScore);
  const hesitation = num(audio?.hesitationCount);
  const fillerPct = num(audio?.fillerWordPercentage);

  const answerTranscripts = (report.detailedFeedback?.answerTranscripts ?? []) as Array<{
    orderIndex?: number;
    questionPreview?: string;
    transcriptText?: string | null;
    voiceRecordedSeconds?: number | null;
    transcriptionPending?: boolean;
  }>;

  const overallScore = Number(report.overallScore ?? 0);
  const formattedRec = report.recommendation.replace(/_/g, " ");

  return (
    <div className="space-y-8 pb-14">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <Link
            href={ROUTES.INTERVIEWS}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All sessions
          </Link>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Performance Report
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Multi-agent evaluation paired with Component 5 cognitive speech telemetry.
          </p>
        </div>

        <Link
          href={ROUTES.PRACTICE}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] hover:bg-[var(--color-brand-600)] transition-colors"
        >
          <RotateCcw className="h-4 w-4" />
          Practice again
        </Link>
      </div>

      {/* Top Executive Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Overall Score
            </p>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="font-[family-name:var(--font-display)] text-4xl font-bold tabular-nums text-[var(--color-text-primary)]">
                {overallScore.toFixed(1)}
              </span>
              <span className="text-sm text-[var(--color-text-tertiary)]">/ 100</span>
            </div>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-brand-500)]/30 bg-[var(--color-brand-500)]/12 text-[var(--color-brand-400)]">
            <Award className="h-6 w-6" />
          </div>
        </div>

        <div className="surface-card rounded-2xl p-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Hiring Recommendation
            </p>
            <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold capitalize text-[var(--color-text-primary)]">
              {formattedRec.toLowerCase()}
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-accent-500)]/30 bg-[var(--color-accent-500)]/12 text-[var(--color-accent-400)]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
        </div>
      </div>

      {/* Speech Analytics Section */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-brand-400)]">
              <Activity className="h-3.5 w-3.5" />
              Component 5 · Speech Analytics
            </div>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-semibold">
              Communication &amp; Audio Telemetry
            </h3>
          </div>
          <span className="rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]">
            Ideal Pace: 110–160 WPM
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <SpeechStat
            label="Words / min"
            value={wpm != null ? wpm.toFixed(1) : "—"}
            hint="Optimal ~110–160"
            prominent
          />
          <SpeechStat
            label="Filler words"
            value={fillers != null ? String(fillers) : "—"}
            hint={fillerPct != null ? `${fillerPct.toFixed(1)}% of words` : "Um / like count"}
          />
          <SpeechStat
            label="Clarity"
            value={clarity != null ? `${clarity.toFixed(0)}/100` : "—"}
            hint="Acoustic stability"
          />
          <SpeechStat
            label="Confidence"
            value={confidence != null ? `${confidence.toFixed(0)}/100` : "—"}
            hint="Delivery presence"
          />
          <SpeechStat
            label="Hesitations"
            value={hesitation != null ? String(hesitation) : "—"}
            hint="MFCC spike events"
          />
        </div>

        {report.behavioralSummary && (
          <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1.5">
              Behavioral &amp; Delivery Notes
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {report.behavioralSummary}
            </p>
          </div>
        )}

        {answerTranscripts.length > 0 && (
          <div className="border-t border-[var(--color-border-subtle)] pt-6 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-secondary)]">
              <MessageSquareText className="h-4 w-4 text-[var(--color-brand-400)]" />
              Recorded &amp; Typed Responses
            </div>
            <div className="space-y-3">
              {answerTranscripts.map((row, i) => (
                <blockquote
                  key={`${row.orderIndex ?? i}-${i}`}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-4 text-sm leading-relaxed text-[var(--color-text-primary)]"
                >
                  {row.questionPreview && (
                    <p className="mb-2 font-mono text-xs text-[var(--color-text-tertiary)]">
                      Q{row.orderIndex ?? i + 1}: {row.questionPreview}
                      {row.questionPreview.length >= 120 ? "…" : ""}
                    </p>
                  )}
                  {row.transcriptText ? (
                    <p className="whitespace-pre-wrap">{row.transcriptText}</p>
                  ) : (
                    <p className="flex items-center gap-2 text-xs text-[var(--color-text-tertiary)] italic">
                      <Mic className="h-3.5 w-3.5" />
                      {row.transcriptionPending
                        ? `Voice answer recorded${
                            row.voiceRecordedSeconds != null
                              ? ` (${row.voiceRecordedSeconds}s)`
                              : ""
                          }. Transcript pending or unavailable.`
                        : "No transcript stored for this question."}
                    </p>
                  )}
                </blockquote>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Technical Summary */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-accent-400)]">
          <Cpu className="h-3.5 w-3.5" />
          Technical Assessment
        </div>
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
          Architecture &amp; Problem-Solving Summary
        </h3>
        <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {report.technicalSummary}
        </p>
      </section>
    </div>
  );
}

function num(v: unknown): number | null {
  if (typeof v === "number" && !Number.isNaN(v)) return v;
  if (typeof v === "string" && v.trim() !== "" && !Number.isNaN(Number(v))) return Number(v);
  return null;
}

function SpeechStat({
  label,
  value,
  hint,
  prominent,
}: {
  label: string;
  value: string;
  hint?: string;
  prominent?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-[var(--color-surface-0)] p-4",
        prominent
          ? "border-[var(--color-brand-500)]/40"
          : "border-[var(--color-border-subtle)]"
      )}
    >
      <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">{label}</p>
      <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums text-[var(--color-text-primary)]">
        {value}
      </p>
      {hint && <p className="mt-1 text-[11px] text-[var(--color-text-tertiary)]">{hint}</p>}
    </div>
  );
}
