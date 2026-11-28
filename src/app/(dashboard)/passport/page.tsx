"use client";

import Link from "next/link";
import { Award, Lock, Radar, TrendingUp } from "lucide-react";
import { PASSPORT_DIMENSIONS, ROUTES } from "@/lib/constants";
import { GlowCard } from "@/components/animations/glow-card";

const radarPolygonPoints = (values: number[], cx: number, cy: number, maxR: number) => {
  const count = values.length;
  return values
    .map((val, i) => {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const r = (val / 100) * maxR;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    })
    .join(" ");
};

export default function PassportPage() {
  const previewValues = [72, 80, 68, 76, 70, 82, 74, 78];

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Student Skill Passport
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Verified 8-dimension engineering competency profile updated after each session.
          </p>
        </div>
        <Link
          href={ROUTES.PRACTICE}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] hover:bg-[var(--color-brand-600)] transition-colors"
        >
          <Award className="h-4 w-4" />
          Unlock calibration
        </Link>
      </div>

      {/* 8 Skill Dimensions Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Tracked Competency Dimensions
          </h3>
          <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
            0 / 3 sessions calibrated
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASSPORT_DIMENSIONS.map((dimension, idx) => (
            <GlowCard key={dimension} className="p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-medium text-[var(--color-brand-400)]">
                  0{idx + 1}
                </span>
                <span className="rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2 py-0.5 text-[10px] text-[var(--color-text-tertiary)]">
                  Pending
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[var(--color-text-primary)]">
                {dimension}
              </p>
              <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-text-tertiary)] tabular-nums">
                — / 100
              </p>
              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-3)]">
                <div className="h-full w-0 rounded-full bg-[var(--color-brand-500)]" />
              </div>
            </GlowCard>
          ))}
        </div>
      </section>

      {/* Radar Calibration & Timeline */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Radar Preview */}
        <div className="surface-card rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radar className="h-4 w-4 text-[var(--color-brand-400)]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                Multi-Dimensional Radar
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2.5 py-1 text-[11px] text-[var(--color-text-secondary)]">
              <Lock className="h-3 w-3 text-[var(--color-warning-400)]" />
              3 sessions required
            </span>
          </div>

          <div className="relative my-6 flex items-center justify-center">
            <svg viewBox="0 0 260 260" className="h-60 w-60 opacity-45" aria-hidden="true">
              {[25, 50, 75, 100].map((ring) => (
                <polygon
                  key={ring}
                  points={radarPolygonPoints(Array(8).fill(ring), 130, 130, 96)}
                  fill="none"
                  stroke="currentColor"
                  className="text-[var(--color-border-strong)]"
                  strokeWidth="1"
                />
              ))}
              {Array.from({ length: 8 }, (_, i) => {
                const angle = (Math.PI * 2 * i) / 8 - Math.PI / 2;
                return (
                  <line
                    key={i}
                    x1={130}
                    y1={130}
                    x2={130 + 96 * Math.cos(angle)}
                    y2={130 + 96 * Math.sin(angle)}
                    stroke="currentColor"
                    className="text-[var(--color-border-default)]"
                    strokeWidth="1"
                  />
                );
              })}
              <polygon
                points={radarPolygonPoints(previewValues, 130, 130, 96)}
                fill="oklch(0.62 0.21 265 / 0.22)"
                stroke="oklch(0.62 0.21 265)"
                strokeWidth="2"
              />
            </svg>
          </div>

          <p className="text-center text-xs text-[var(--color-text-secondary)]">
            Complete 3 mock interviews to unlock your live calibrated capability polygon.
          </p>
        </div>

        {/* Chronological Progress */}
        <div className="surface-card rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[var(--color-accent-400)]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                Chronological Progress
              </h3>
            </div>
          </div>

          <div className="my-6 flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[var(--color-border-default)] bg-[var(--color-surface-0)]/60 px-6 py-14 text-center">
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Awaiting session telemetry
            </p>
            <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[var(--color-text-tertiary)]">
              Your overall score, WPM trajectory, and clarity trendlines will chart here automatically after each session.
            </p>
            <Link
              href={ROUTES.PRACTICE}
              className="mt-5 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] px-4 py-2 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-3)] transition-colors"
            >
              Launch diagnostic round
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
