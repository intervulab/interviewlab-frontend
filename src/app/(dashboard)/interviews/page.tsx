"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Clock, History, Mic, Plus, Search, Sparkles } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { EmptyState } from "@/components/shared/empty-state";
import { SAMPLE_SESSIONS } from "@/features/interview/data/demo-telemetry";
import { cn } from "@/lib/utils";

const filters = ["All", "Technical", "Behavioral", "System Design", "HR"] as const;

export default function InterviewsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");
  const [showSamples, setShowSamples] = useState(false);

  const visibleSessions = showSamples
    ? SAMPLE_SESSIONS.filter((sess) => {
        const matchesFilter = activeFilter === "All" || sess.track === activeFilter;
        const q = query.trim().toLowerCase();
        const matchesQuery =
          !q ||
          sess.title.toLowerCase().includes(q) ||
          sess.role.toLowerCase().includes(q) ||
          sess.track.toLowerCase().includes(q);
        return matchesFilter && matchesQuery;
      })
    : [];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Session History
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Inspect past mock sessions, audio telemetry scores, and full transcripts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setShowSamples((v) => !v)}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-cyan-400)]/35 bg-[var(--color-cyan-500)]/10 px-4 py-2.5 text-xs font-semibold text-[var(--color-cyan-400)] transition-colors hover:bg-[var(--color-cyan-500)]/20"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {showSamples ? "Clear sample data" : "Load sample sessions"}
          </button>
          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110 whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            New Session
          </Link>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "rounded-xl border px-3.5 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "border-[var(--color-brand-500)]/40 bg-[var(--color-brand-500)]/12 text-[var(--color-brand-300)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-tertiary)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by role or title…"
            className="h-9 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] pl-9 pr-3 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-brand-500)] focus:outline-none"
          />
        </div>
      </div>

      {/* Session List or Empty State */}
      {visibleSessions.length > 0 ? (
        <div className="grid gap-4">
          {visibleSessions.map((sess) => (
            <div
              key={sess.id}
              className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 transition-colors hover:border-[var(--color-border-strong)]"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-cyan-400)]">
                    {sess.track}
                  </span>
                  <span className="rounded-md border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-accent-400)]">
                    {sess.signal}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[var(--color-text-tertiary)]">
                    <Clock className="h-3 w-3" />
                    {sess.durationMins}m · {sess.dateLabel}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                  {sess.title}
                </h3>
                <p className="text-xs text-[var(--color-text-secondary)] leading-relaxed">
                  {sess.summary}
                </p>

                <div className="flex flex-wrap gap-4 pt-1 font-mono text-[11px] text-[var(--color-text-tertiary)]">
                  <span>{sess.role}</span>
                  <span className="text-[var(--color-accent-400)]">{sess.wpm} WPM</span>
                  <span>{sess.clarity}% Clarity</span>
                  <span>{sess.fillerPercent}% Fillers</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-4 py-2 text-center">
                  <p className="text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
                    Score
                  </p>
                  <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-cyan-400)] tabular-nums">
                    {sess.overallScore}
                  </p>
                </div>

                <Link
                  href={ROUTES.INTERVIEW_SESSION(sess.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] px-3.5 py-2.5 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-3)] transition-colors"
                >
                  <Mic className="h-3.5 w-3.5" />
                  Resume
                </Link>
                <Link
                  href={ROUTES.INTERVIEW_REPORT(sess.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-brand-500)] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[var(--color-brand-600)] transition-colors"
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  Report
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<History className="h-6 w-6" />}
          title={
            activeFilter === "All" && !query
              ? "No interview sessions recorded yet"
              : `No ${activeFilter !== "All" ? activeFilter.toLowerCase() : ""} sessions match your filter`
          }
          description="Complete your first mock interview to unlock scorecards, WPM curves, and transcript replay."
          actionLabel="Start first interview"
          actionHref={ROUTES.PRACTICE}
        />
      )}
    </div>
  );
}
