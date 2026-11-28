"use client";

import { useState } from "react";
import Link from "next/link";
import { History, Plus, Search } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { EmptyState } from "@/components/shared/empty-state";
import { cn } from "@/lib/utils";

const filters = ["All", "Technical", "Behavioral", "System Design", "HR"] as const;

export default function InterviewsPage() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [query, setQuery] = useState("");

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
        <Link
          href={ROUTES.PRACTICE}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)] whitespace-nowrap"
        >
          <Plus className="h-4 w-4" />
          New Session
        </Link>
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

      {/* Empty State */}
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
    </div>
  );
}
