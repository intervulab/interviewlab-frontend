"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Code2,
  FileText,
  MessageSquare,
  Mic,
  Settings2,
  Users,
  Workflow,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

const interviewTracks = [
  {
    id: "technical",
    label: "Technical & DSA",
    defaultTitle: "Technical engineering interview",
    desc: "Algorithms, system trade-offs & code clarity",
    icon: Code2,
  },
  {
    id: "system_design",
    label: "System Design",
    defaultTitle: "Distributed system design round",
    desc: "Architecture whiteboarding & scalability",
    icon: Workflow,
  },
  {
    id: "behavioral",
    label: "Behavioral / STAR",
    defaultTitle: "Behavioral leadership round",
    desc: "Ownership, conflict & communication",
    icon: MessageSquare,
  },
  {
    id: "hr",
    label: "HR & Alignment",
    defaultTitle: "Hiring manager alignment round",
    desc: "Culture fit, motivation & narrative",
    icon: Users,
  },
];

const difficulties = [
  { id: "easy", label: "Warmup" },
  { id: "medium", label: "Standard" },
  { id: "hard", label: "Senior Bar" },
  { id: "expert", label: "Staff / Principal" },
];

function PracticeConfigurator() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");
  const matchedTrack = interviewTracks.find((t) => t.id === trackParam);

  const [selectedTrack, setSelectedTrack] = useState(
    matchedTrack?.id ?? "technical"
  );
  const [difficulty, setDifficulty] = useState("hard");
  const [targetRole, setTargetRole] = useState("Backend Engineer");
  const [title, setTitle] = useState(
    matchedTrack?.defaultTitle ?? "Technical engineering interview"
  );
  const [jobDescription, setJobDescription] = useState("");

  function startSession(e?: React.FormEvent) {
    e?.preventDefault();
    const sessionId = `${selectedTrack}-demo`;
    router.push(ROUTES.INTERVIEW_SESSION(sessionId));
  }

  return (
    <form onSubmit={startSession} className="space-y-8 pb-12">
      <div className="border-b border-[var(--color-border-subtle)] pb-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Configure Interview Session
        </h2>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
          Calibrate your round focus, difficulty bar, and optional job description before launching the live studio.
        </p>
      </div>

      {/* Track Selection */}
      <section className="space-y-3">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
          1. Select Focus Area
        </label>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {interviewTracks.map((track) => {
            const Icon = track.icon;
            const active = selectedTrack === track.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => {
                  setSelectedTrack(track.id);
                  setTitle(track.defaultTitle);
                }}
                className={cn(
                  "rounded-2xl border p-4 text-left transition-all",
                  active
                    ? "border-[var(--color-cyan-400)]/70 bg-[var(--color-brand-500)]/12 shadow-[0_0_0_1px_var(--color-brand-500)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] hover:border-[var(--color-border-default)]"
                )}
              >
                <div
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-xl border",
                    active
                      ? "border-[var(--color-cyan-400)]/40 bg-[var(--color-brand-500)]/20 text-[var(--color-cyan-400)]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-text-secondary)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-3 font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--color-text-primary)]">
                  {track.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-tertiary)]">
                  {track.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Configuration Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 surface-card rounded-2xl p-6 space-y-5">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            <Settings2 className="h-3.5 w-3.5 text-[var(--color-brand-400)]" />
            <span>2. Session Parameters</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="session-title"
                className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
              >
                Session title
              </label>
              <input
                id="session-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-brand-500)] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="target-role"
                className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
              >
                Target role
              </label>
              <input
                id="target-role"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="h-10 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-brand-500)] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-[var(--color-text-secondary)]">
              Calibration bar
            </span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDifficulty(d.id)}
                  className={cn(
                    "rounded-xl border px-3 py-2 text-xs font-medium transition-colors",
                    difficulty === d.id
                      ? "border-[var(--color-brand-500)] bg-[var(--color-brand-500)]/14 text-[var(--color-brand-300)]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)]"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="job-description"
                className="text-xs font-medium text-[var(--color-text-secondary)]"
              >
                Job description context
              </label>
              <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
                Optional
              </span>
            </div>
            <textarea
              id="job-description"
              rows={4}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste role requirements or focus areas to tailor follow-up questions..."
              className="w-full resize-none rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-brand-500)] focus:outline-none"
            />
          </div>
        </div>

        {/* Summary Card */}
        <div className="surface-card rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              <Brain className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
              <span>Ready to Launch</span>
            </div>

            <div className="space-y-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/70 p-4 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--color-text-tertiary)]">Track</span>
                <span className="font-medium text-[var(--color-text-primary)]">
                  {interviewTracks.find((t) => t.id === selectedTrack)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-tertiary)]">Calibration</span>
                <span className="font-medium text-[var(--color-brand-300)]">
                  {difficulties.find((d) => d.id === difficulty)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-tertiary)]">Telemetry</span>
                <span className="font-mono text-[var(--color-accent-400)]">16kHz PCM + VAD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-text-tertiary)]">Canvas Sync</span>
                <span className="font-mono text-[var(--color-cyan-400)]">
                  {selectedTrack === "system_design" ? "Whiteboard Enabled" : "Optional"}
                </span>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/55 p-3.5 space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-magenta-400)]">
                Assigned LangGraph Panel
              </span>
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                <span className="rounded-md border border-[var(--color-cyan-400)]/25 bg-[var(--color-cyan-500)]/10 px-2 py-0.5 text-[var(--color-cyan-400)]">
                  Lead Interviewer
                </span>
                <span className="rounded-md border border-[var(--color-magenta-400)]/25 bg-[var(--color-magenta-500)]/10 px-2 py-0.5 text-[var(--color-magenta-400)]">
                  Devil&apos;s Advocate
                </span>
                <span className="rounded-md border border-[var(--color-accent-400)]/25 bg-[var(--color-accent-500)]/10 px-2 py-0.5 text-[var(--color-accent-400)]">
                  Rubric Grader
                </span>
              </div>
            </div>

            <Link
              href={ROUTES.RESUME}
              className="flex items-center justify-between rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/50 px-3.5 py-2.5 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
                Attach resume context
              </span>
              <span>→</span>
            </Link>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] py-3 text-sm font-semibold text-white shadow-[0_6px_24px_oklch(0.62_0.25_268_/_0.38)] transition-all hover:brightness-110"
          >
            <Mic className="h-4 w-4" />
            Initialize session
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </form>
  );
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-sm text-[var(--color-text-secondary)]">
          Loading practice studio…
        </div>
      }
    >
      <PracticeConfigurator />
    </Suspense>
  );
}
