"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Award,
  Brain,
  CheckCircle2,
  Download,
  MessageSquare,
  Sparkles,
  Swords,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { TrajectoryChart } from "@/components/shared/telemetry-charts";
import {
  AGENT_DEBATE_LOG,
  REPORT_QUESTIONS,
  SAMPLE_SESSIONS,
  SESSION_SPEECH_TIMELINE,
} from "@/features/interview/data/demo-telemetry";
import { cn } from "@/lib/utils";

export default function InterviewReportPage() {
  const params = useParams();
  const id = (params?.id as string) || "sys-design-04";
  const [exported, setExported] = useState(false);

  const session =
    SAMPLE_SESSIONS.find((s) => s.id === id) ?? SAMPLE_SESSIONS[0];

  const chartPoints = SESSION_SPEECH_TIMELINE.map((pt) => ({
    label: pt.label,
    primary: pt.wpm,
    secondary: pt.confidence,
  }));

  function handleExportTelemetry() {
    const payload = {
      sessionId: id,
      title: session.title,
      role: session.role,
      overallScore: session.overallScore,
      hiringSignal: session.signal,
      acousticTelemetry: {
        wpm: session.wpm,
        fillerPercent: session.fillerPercent,
        clarity: session.clarity,
        confidence: session.confidence,
        hesitationEvents: session.hesitationEvents,
      },
      debateLog: AGENT_DEBATE_LOG,
      questions: REPORT_QUESTIONS,
    };

    try {
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
      });
      if (typeof URL.createObjectURL === "function") {
        const url = URL.createObjectURL(blob);
        if (typeof navigator === "undefined" || !/jsdom/i.test(navigator.userAgent)) {
          const a = document.createElement("a");
          a.href = url;
          a.download = `interviewlab-report-${id}.json`;
          a.click();
        }
        URL.revokeObjectURL(url);
      }
    } catch {
      // Fallback for non-browser test runtimes
    }
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  }

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan-400)]">
            {session.track} · {session.role} · ID {id}
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Executive Performance Report
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Multi-agent rubric scoring, 16kHz cognitive speech telemetry, and Staff-level rewrite coaching.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportTelemetry}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-cyan-400)]/35 bg-[var(--color-cyan-500)]/10 px-4 py-2 text-xs font-semibold text-[var(--color-cyan-400)] hover:bg-[var(--color-cyan-500)]/20 transition-colors"
          >
            {exported ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
            ) : (
              <Download className="h-3.5 w-3.5" />
            )}
            {exported ? "Telemetry exported" : "Export JSON"}
          </button>
          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to practice
          </Link>
        </div>
      </div>

      {/* Headline Outcomes */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Overall Score</span>
            <Award className="h-4 w-4 text-[var(--color-cyan-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight tabular-nums text-[var(--color-text-primary)]">
            {session.overallScore} / 100
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[var(--color-cyan-400)]">
            Top 11% vs {session.difficulty} cohort
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Hiring Signal</span>
            <Brain className="h-4 w-4 text-[var(--color-accent-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-accent-400)]">
            {session.signal}
          </p>
          <p className="mt-2 text-xs text-[var(--color-text-secondary)]">
            Unanimous 3-agent panel consensus
          </p>
        </div>

        <div className="surface-card rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--color-text-tertiary)]">Speech Clarity</span>
            <Activity className="h-4 w-4 text-[var(--color-magenta-400)]" />
          </div>
          <p className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight tabular-nums text-[var(--color-text-primary)]">
            {session.clarity}%
          </p>
          <p className="mt-1.5 font-mono text-[11px] text-[var(--color-magenta-400)]">
            {session.confidence}% Acoustic Presence
          </p>
        </div>
      </div>

      {/* Speech Analytics Breakdown + Curve */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-accent-400)]">
              Component 5 · Cognitive Audio Telemetry
            </span>
            <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold tracking-tight">
              Communication &amp; Delivery Metrics
            </h3>
          </div>
          <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
            16kHz PCM · {session.durationMins}m analyzed
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            { label: "Words / Min", value: `${session.wpm}`, hint: "Target 110–160", tone: "text-[var(--color-accent-400)]" },
            { label: "Filler Density", value: `${session.fillerPercent}%`, hint: "um, uh, like ratio", tone: "text-[var(--color-cyan-400)]" },
            { label: "Clarity Index", value: `${session.clarity}%`, hint: "Acoustic stability", tone: "text-[var(--color-brand-300)]" },
            { label: "Confidence", value: `${session.confidence}%`, hint: "Delivery presence", tone: "text-[var(--color-accent-400)]" },
            { label: "Hesitations", value: `${session.hesitationEvents}`, hint: "MFCC spike events", tone: "text-[var(--color-warning-400)]" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-4"
            >
              <p className="text-[11px] font-medium text-[var(--color-text-tertiary)]">{stat.label}</p>
              <p className={cn("mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums", stat.tone)}>
                {stat.value}
              </p>
              <p className="mt-1 text-[11px] text-[var(--color-text-tertiary)]">{stat.hint}</p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/70 p-5">
          <TrajectoryChart
            data={chartPoints}
            primaryLabel="Speaking Pace (WPM)"
            secondaryLabel="Vocal Confidence (%)"
            minVal={105}
            maxVal={165}
            secondaryMinVal={65}
            secondaryMaxVal={100}
            primaryUnit=" WPM"
            secondaryUnit="%"
          />
        </div>
      </section>

      {/* Component 4 Multi-Agent Debate Log */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4 text-[var(--color-magenta-400)]" />
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">
            Component 4 · LangGraph Multi-Agent Deliberation
          </h3>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {AGENT_DEBATE_LOG.map((entry) => (
            <div
              key={entry.agent}
              className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-xs font-semibold",
                    entry.roleColor === "cyan"
                      ? "text-[var(--color-cyan-400)]"
                      : entry.roleColor === "magenta"
                        ? "text-[var(--color-magenta-400)]"
                        : "text-[var(--color-accent-400)]"
                  )}
                >
                  {entry.agent}
                </span>
                <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
                  {entry.timestamp}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {entry.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Question-by-Question Transcript & Coaching */}
      <section className="surface-card rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <MessageSquare className="h-4 w-4 text-[var(--color-brand-400)]" />
          <span className="font-[family-name:var(--font-display)] text-lg font-bold">
            Transcript &amp; Staff-Level Rewrite Coaching
          </span>
        </div>

        <div className="space-y-4">
          {REPORT_QUESTIONS.map((q) => (
            <div
              key={q.index}
              className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/80 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-[var(--color-brand-300)]">
                  QUESTION 0{q.index}
                </span>
                <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                  <span className="text-[var(--color-text-tertiary)]">{q.wpm} WPM</span>
                  <span className="text-[var(--color-text-tertiary)]">{q.fillers} fillers</span>
                  <span className="rounded-md bg-[var(--color-accent-500)]/15 px-2 py-0.5 font-bold text-[var(--color-accent-400)]">
                    {q.score} / 100
                  </span>
                </div>
              </div>

              <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--color-text-primary)]">
                {q.prompt}
              </h4>

              <p className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-3.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                <span className="font-mono text-[10px] uppercase text-[var(--color-text-tertiary)] block mb-1">
                  Your Response Excerpt
                </span>
                &ldquo;{q.candidateExcerpt}&rdquo;
              </p>

              <div className="grid gap-3 md:grid-cols-2 text-xs">
                <div className="rounded-xl border border-[var(--color-magenta-400)]/25 bg-[var(--color-magenta-500)]/8 p-3.5">
                  <span className="font-mono text-[10px] uppercase text-[var(--color-magenta-400)] block mb-1">
                    Devil&apos;s Advocate Probe
                  </span>
                  <p className="text-[var(--color-text-secondary)]">{q.skepticProbe}</p>
                </div>
                <div className="rounded-xl border border-[var(--color-cyan-400)]/25 bg-[var(--color-cyan-500)]/8 p-3.5">
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[var(--color-cyan-400)] mb-1">
                    <Sparkles className="h-3 w-3" />
                    Staff-Level Upgrade
                  </span>
                  <p className="text-[var(--color-text-primary)]">{q.coachRewrite}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
