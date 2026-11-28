"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Code2,
  FileText,
  Loader2,
  MessageSquare,
  Mic,
  Settings2,
  Users,
  Workflow,
} from "lucide-react";
import { createSession } from "@/features/backend/api";
import { ROUTES } from "@/lib/constants";
import { getStoredUser } from "@/lib/auth-storage";
import { ApiClientError } from "@/lib/api-client";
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

  const [selectedTrack, setSelectedTrack] = useState("technical");
  const [difficulty, setDifficulty] = useState("hard");
  const [targetRole, setTargetRole] = useState("Backend Engineer");
  const [title, setTitle] = useState("Mock technical interview");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = getStoredUser();
    if (user?.profile?.targetRole) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTargetRole(user.profile.targetRole);
    }
  }, []);

  useEffect(() => {
    if (trackParam) {
      const match = interviewTracks.find((t) => t.id === trackParam);
      if (match) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setSelectedTrack(match.id);
        setTitle(match.defaultTitle);
      }
    }
  }, [trackParam]);

  async function startSession(e?: React.FormEvent) {
    e?.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const session = await createSession({
        title: title.trim() || "Mock technical interview",
        targetRole: targetRole.trim() || "Backend Engineer",
      });
      router.push(ROUTES.INTERVIEW_SESSION(session.id));
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Could not start session");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={startSession} className="space-y-8 pb-12">
      <div className="border-b border-[var(--color-border-subtle)] pb-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Configure Interview Session
        </h2>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
          Starts a live multi-agent interview via Component 3 orchestration and Component 5 audio telemetry.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/10 px-4 py-3 text-sm text-[var(--color-danger-400)]"
        >
          {error}
        </div>
      )}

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
                    ? "border-[var(--color-brand-500)] bg-[var(--color-brand-500)]/10 shadow-[0_0_0_1px_var(--color-brand-500)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] hover:border-[var(--color-border-default)]"
                )}
              >
                <div
                  className={cn(
                    "inline-flex h-9 w-9 items-center justify-center rounded-xl border",
                    active
                      ? "border-[var(--color-brand-400)]/40 bg-[var(--color-brand-500)]/20 text-[var(--color-brand-300)]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-text-secondary)]"
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--color-text-primary)]">
                  {track.label}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-tertiary)]">
                  {track.desc}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Configuration Card */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="surface-card rounded-2xl p-6 lg:col-span-2 space-y-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-text-primary)]">
            <Settings2 className="h-4 w-4 text-[var(--color-brand-400)]" />
            Session Parameters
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
                required
                className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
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
                required
                className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
              />
            </div>
          </div>

          <div>
            <span className="mb-2 block text-xs font-medium text-[var(--color-text-secondary)]">
              Pressure &amp; Difficulty Bar
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDifficulty(d.id)}
                  className={cn(
                    "rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors",
                    difficulty === d.id
                      ? "border-[var(--color-brand-500)] bg-[var(--color-brand-500)]/15 text-[var(--color-brand-300)]"
                      : "border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)]"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pre-flight Check */}
        <div className="surface-card rounded-2xl p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Pre-Flight Check
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-3">
                <Mic className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-400)]" />
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Audio &amp; STT Ready</p>
                  <p className="mt-0.5 text-[var(--color-text-tertiary)]">
                    Supports live mic capture or typed responses.{" "}
                    <Link href={ROUTES.SETTINGS} className="text-[var(--color-brand-400)] hover:underline">
                      Test mic
                    </Link>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-3">
                <Brain className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand-400)]" />
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Multi-Agent Debate</p>
                  <p className="mt-0.5 text-[var(--color-text-tertiary)]">
                    Follow-ups adapt to your spoken reasoning.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-text-tertiary)]" />
                <div>
                  <p className="font-medium text-[var(--color-text-primary)]">Resume Context</p>
                  <p className="mt-0.5 text-[var(--color-text-tertiary)]">
                    <Link href={ROUTES.RESUME} className="text-[var(--color-brand-400)] hover:underline">
                      Upload resume
                    </Link>{" "}
                    for personalized probes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)] disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Starting session…
              </>
            ) : (
              <>
                Initialize session
                <ArrowRight className="h-4 w-4" />
              </>
            )}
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
          Loading studio configurator…
        </div>
      }
    >
      <PracticeConfigurator />
    </Suspense>
  );
}
