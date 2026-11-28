"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Award,
  Brain,
  Code2,
  Flame,
  Layers,
  MessageSquare,
  Mic,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { GlowCard } from "@/components/animations/glow-card";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { TrajectoryChart } from "@/components/shared/telemetry-charts";
import {
  READINESS_TRAJECTORY,
  SAMPLE_SESSIONS,
} from "@/features/interview/data/demo-telemetry";
import { cn } from "@/lib/utils";
import {
  getSessionUser,
  SESSION_UPDATED_EVENT,
  type SessionUser,
} from "@/lib/session";

const tracks = [
  {
    id: "system_design",
    title: "System Design",
    desc: "Distributed architecture, capacity estimation, partitioning, and live canvas evaluation.",
    duration: "45 mins",
    icon: Workflow,
    badge: "Interactive Canvas",
    accent: "text-[var(--color-cyan-400)] bg-[var(--color-cyan-500)]/14 border-[var(--color-cyan-400)]/30",
    glare: "oklch(0.82 0.17 202 / 0.22)",
  },
  {
    id: "behavioral",
    title: "Behavioral & STAR",
    desc: "Leadership principles, conflict resolution, ownership stories, and communication clarity.",
    duration: "30 mins",
    icon: MessageSquare,
    badge: "Voice Telemetry",
    accent: "text-[var(--color-accent-400)] bg-[var(--color-accent-500)]/14 border-[var(--color-accent-400)]/30",
    glare: "oklch(0.81 0.19 172 / 0.22)",
  },
  {
    id: "technical",
    title: "Technical & DSA",
    desc: "Algorithmic reasoning, complexity trade-offs, and multi-agent edge-case probing.",
    duration: "40 mins",
    icon: Code2,
    badge: "Devil's Advocate",
    accent: "text-[var(--color-magenta-400)] bg-[var(--color-magenta-500)]/14 border-[var(--color-magenta-400)]/30",
    glare: "oklch(0.74 0.23 324 / 0.22)",
  },
  {
    id: "hr",
    title: "HR & Culture Fit",
    desc: "Motivation framing, career trajectory narrative, and compensation/role alignment.",
    duration: "20 mins",
    icon: Users,
    badge: "Confidence HUD",
    accent: "text-[var(--color-warning-400)] bg-[var(--color-warning-500)]/14 border-[var(--color-warning-400)]/30",
    glare: "oklch(0.84 0.18 78 / 0.22)",
  },
];

export default function DashboardPage() {
  const [chartMetric, setChartMetric] = useState<"readiness" | "pacing">("readiness");
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const sync = () => setUser(getSessionUser());
    queueMicrotask(sync);
    window.addEventListener(SESSION_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SESSION_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const firstName = user?.name?.trim().split(/\s+/)[0] || null;

  const trajectoryPoints = READINESS_TRAJECTORY.map((pt) =>
    chartMetric === "readiness"
      ? { label: pt.label, primary: pt.score, secondary: pt.clarity }
      : { label: pt.label, primary: pt.wpm }
  );

  return (
    <div className="space-y-8 pb-10">
      {/* ── HERO COMMAND BANNER ── */}
      <section className="border-gradient relative overflow-hidden rounded-2xl bg-[var(--color-surface-1)] p-7 sm:p-10 shadow-[var(--shadow-md)]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--color-brand-500)] opacity-24 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[var(--color-cyan-400)] opacity-16 blur-[100px]" />
        <div className="pointer-events-none absolute right-1/4 bottom-0 h-48 w-48 rounded-full bg-[var(--color-magenta-400)] opacity-14 blur-[90px]" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-cyan-400)]/30 bg-[var(--color-surface-2)]/85 px-3 py-1 text-xs font-medium text-[var(--color-text-primary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_8px_var(--color-accent-400)] animate-pulse" />
              <span>
                {user?.targetRole
                  ? `${user.targetRole} Track · 5/5 Subsystems Online`
                  : "Cognitive Studio · 5/5 Subsystems Online"}
              </span>
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
              {firstName ? (
                <>
                  Welcome back, {firstName}.{" "}
                  <span className="text-gradient">Ready for your next round.</span>
                </>
              ) : (
                <>
                  Ready for your <span className="text-gradient">next round.</span>
                </>
              )}
            </h2>

            <p className="text-sm sm:text-base leading-relaxed text-[var(--color-text-secondary)] max-w-xl">
              Launch a live multi-agent interview session with real-time speech telemetry, or
              calibrate your architecture skills on the multimodal system design canvas.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={ROUTES.PRACTICE}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_24px_oklch(0.62_0.25_268_/_0.38)] transition-all hover:brightness-110"
              >
                <Mic className="h-4 w-4" />
                Start interview session
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={ROUTES.INTERVIEW_CANVAS("sys-design-04")}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-2)] px-5 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-cyan-400)]/50 hover:bg-[var(--color-surface-3)]"
              >
                <Workflow className="h-4 w-4 text-[var(--color-cyan-400)]" />
                Open Design Canvas
              </Link>
              <Link
                href={ROUTES.PASSPORT}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/80 px-4 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
              >
                <Award className="h-4 w-4 text-[var(--color-accent-400)]" />
                Skill Passport
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-76 shrink-0 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/85 p-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--color-text-tertiary)]">
                Studio Pipeline
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-accent-400)]">
                <Sparkles className="h-3 w-3" />
                &lt;180ms RTT
              </span>
            </div>
            <div className="space-y-2.5 text-xs">
              {[
                { label: "C1 · AudioWorklet + VAD", state: "Ready" },
                { label: "C2 · Design Canvas", state: "Synced" },
                { label: "C4 · LangGraph Debate", state: "3 Agents" },
                { label: "C5 · Cognitive ML", state: "Active" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between">
                  <span className="text-[var(--color-text-secondary)]">{row.label}</span>
                  <span className="font-mono text-[11px] text-[var(--color-accent-400)]">
                    {row.state}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CORE METRICS ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
            Performance Snapshot
          </h3>
          <Link
            href={ROUTES.INTERVIEW_REPORT("sys-design-04")}
            className="text-xs font-medium text-[var(--color-brand-400)] hover:text-[var(--color-brand-300)] transition-colors"
          >
            Inspect latest report →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              label: "Completed Sessions",
              value: "14",
              trend: "+2 this week",
              icon: Layers,
              tone: "text-[var(--color-cyan-400)]",
              glow: "oklch(0.82 0.17 202 / 0.24)",
            },
            {
              label: "Average Score",
              value: "86 / 100",
              trend: "Top 12% cohort",
              icon: TrendingUp,
              tone: "text-[var(--color-accent-400)]",
              glow: "oklch(0.81 0.19 172 / 0.24)",
            },
            {
              label: "Practice Streak",
              value: "5 Days",
              trend: "142 WPM optimal pace",
              icon: Flame,
              tone: "text-[var(--color-warning-400)]",
              glow: "oklch(0.84 0.18 78 / 0.24)",
            },
            {
              label: "Passport Tier",
              value: "Level 4",
              trend: "Strong Hire Signal",
              icon: Activity,
              tone: "text-[var(--color-magenta-400)]",
              glow: "oklch(0.74 0.23 324 / 0.24)",
            },
          ].map((metric) => {
            const Icon = metric.icon;
            return (
              <GlowCard key={metric.label} glowColor={metric.glow} className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[var(--color-text-tertiary)]">
                    {metric.label}
                  </span>
                  <Icon className={`h-4 w-4 ${metric.tone}`} />
                </div>
                <p className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text-primary)] tabular-nums">
                  {metric.value}
                </p>
                <p className={`mt-2 text-xs font-medium ${metric.tone}`}>
                  {metric.trend}
                </p>
              </GlowCard>
            );
          })}
        </div>
      </section>

      {/* ── TELEMETRY TRAJECTORY + RECENT ACTIVITY ── */}
      <section className="grid gap-6 lg:grid-cols-5">
        <div className="surface-card rounded-2xl p-6 lg:col-span-3 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                Readiness &amp; Acoustic Trajectory
              </h3>
              <p className="text-xs text-[var(--color-text-tertiary)]">
                Progression across your last 6 multi-agent calibration rounds
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-1 text-[11px]">
              <button
                type="button"
                onClick={() => setChartMetric("readiness")}
                className={cn(
                  "rounded-md px-2.5 py-1 font-medium transition-colors",
                  chartMetric === "readiness"
                    ? "bg-[var(--color-brand-500)] text-white"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                Score &amp; Clarity
              </button>
              <button
                type="button"
                onClick={() => setChartMetric("pacing")}
                className={cn(
                  "rounded-md px-2.5 py-1 font-medium transition-colors",
                  chartMetric === "pacing"
                    ? "bg-[var(--color-brand-500)] text-white"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                WPM Pacing
              </button>
            </div>
          </div>

          <TrajectoryChart
            data={trajectoryPoints}
            primaryLabel={chartMetric === "readiness" ? "Overall Score" : "Speaking Pace (WPM)"}
            secondaryLabel={chartMetric === "readiness" ? "Vocal Clarity" : undefined}
            minVal={chartMetric === "readiness" ? 60 : 100}
            maxVal={chartMetric === "readiness" ? 100 : 165}
            unit={chartMetric === "readiness" ? "%" : " WPM"}
          />
        </div>

        <div className="surface-card rounded-2xl p-6 lg:col-span-2 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-[var(--color-magenta-400)]" />
                <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
                  Recent Rounds &amp; AI Focus
                </h3>
              </div>
              <Link
                href={ROUTES.INTERVIEWS}
                className="text-xs font-medium text-[var(--color-cyan-400)] hover:underline"
              >
                All sessions
              </Link>
            </div>

            <div className="space-y-2.5">
              {SAMPLE_SESSIONS.slice(0, 3).map((sess) => (
                <Link
                  key={sess.id}
                  href={ROUTES.INTERVIEW_REPORT(sess.id)}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/75 p-3 transition-colors hover:border-[var(--color-cyan-400)]/45"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[var(--color-text-primary)]">
                      {sess.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--color-text-tertiary)]">
                      {sess.track} · {sess.dateLabel}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-2 py-1 font-mono text-xs font-bold text-[var(--color-accent-400)]">
                    {sess.overallScore}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[var(--color-brand-500)]/25 bg-[var(--color-brand-500)]/10 p-3.5 text-xs">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-brand-300)]">
              Next Recommended Drill
            </p>
            <p className="mt-1 text-[var(--color-text-primary)] font-medium">
              Partitioning &amp; Split-Brain Recovery (-12% hesitation delta vs baseline)
            </p>
          </div>
        </div>
      </section>

      {/* ── INTERVIEW TRACKS ── */}
      <section className="space-y-4">
        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight">
            Choose an Interview Track
          </h3>
          <p className="text-xs text-[var(--color-text-secondary)]">
            Launch directly into a calibrated round tailored to your target role.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {tracks.map((track) => {
            const Icon = track.icon;
            return (
              <Link
                key={track.id}
                href={`${ROUTES.PRACTICE}?track=${track.id}`}
                className="group block"
              >
                <TiltCard3D tiltStrength={6} glareColor={track.glare} className="p-6 h-full">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${track.accent}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand-300)] transition-colors">
                          {track.title}
                        </h4>
                        <span className="text-xs text-[var(--color-text-tertiary)]">
                          Est. {track.duration}
                        </span>
                      </div>
                    </div>
                    <span className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2.5 py-1 font-mono text-[10px] font-medium text-[var(--color-text-secondary)]">
                      {track.badge}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {track.desc}
                  </p>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-medium text-[var(--color-brand-400)]">
                    Configure round
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </TiltCard3D>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
