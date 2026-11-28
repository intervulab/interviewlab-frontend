"use client";

import { useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, Lock, Radar, Share2, Sparkles, TrendingUp } from "lucide-react";
import { PASSPORT_DIMENSIONS, ROUTES } from "@/lib/constants";
import { GlowCard } from "@/components/animations/glow-card";
import { SkillRadarChart, TrajectoryChart } from "@/components/shared/telemetry-charts";
import {
  PASSPORT_PRESETS,
  READINESS_TRAJECTORY,
  type PassportProfilePreset,
} from "@/features/interview/data/demo-telemetry";
import { cn } from "@/lib/utils";

export default function PassportPage() {
  const [viewMode, setViewMode] = useState<"calibrated" | "baseline">("calibrated");
  const [presetId, setPresetId] = useState<PassportProfilePreset["id"]>("backend");
  const [copiedLink, setCopiedLink] = useState(false);

  const activePreset =
    PASSPORT_PRESETS.find((p) => p.id === presetId) ?? PASSPORT_PRESETS[0];

  const isCalibrated = viewMode === "calibrated";

  const trajectoryPoints = READINESS_TRAJECTORY.map((pt) => ({
    label: pt.label,
    primary: pt.score,
    secondary: pt.clarity,
  }));

  function handleShare() {
    if (typeof window !== "undefined" && navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(`${window.location.origin}${ROUTES.PASSPORT}?profile=${presetId}`)
        .catch(() => {});
    }
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-6">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-cyan-400)]">
            <Sparkles className="h-3 w-3" />
            VERIFIED ENGINEERING CREDENTIAL
          </div>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
            Student Skill Passport
          </h2>
          <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
            Verified 8-dimension engineering competency profile updated after each multi-agent session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-1 text-xs">
            <button
              type="button"
              onClick={() => setViewMode("calibrated")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-medium transition-colors",
                isCalibrated
                  ? "bg-[var(--color-brand-500)] text-white"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              Calibrated Demo
            </button>
            <button
              type="button"
              onClick={() => setViewMode("baseline")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-medium transition-colors",
                !isCalibrated
                  ? "bg-[var(--color-brand-500)] text-white"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              Empty Baseline
            </button>
          </div>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 py-2 text-xs font-medium text-[var(--color-text-primary)] hover:bg-[var(--color-surface-2)] transition-colors"
          >
            {copiedLink ? (
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
            ) : (
              <Share2 className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
            )}
            {copiedLink ? "Passport link copied" : "Share Passport"}
          </button>

          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-5 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] hover:brightness-110 transition-all"
          >
            <Award className="h-3.5 w-3.5" />
            Calibrate New Session
          </Link>
        </div>
      </div>

      {/* Role Benchmark Selector */}
      {isCalibrated && (
        <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent-400)]">
              {activePreset.tier} · {activePreset.percentile}
            </span>
            <p className="text-sm font-medium text-[var(--color-text-primary)]">
              Compare your verified scores against peer engineering hiring bars.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {PASSPORT_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setPresetId(preset.id)}
                className={cn(
                  "rounded-xl border px-3 py-1.5 text-xs font-medium transition-colors",
                  presetId === preset.id
                    ? "border-[var(--color-cyan-400)]/60 bg-[var(--color-cyan-500)]/12 text-[var(--color-cyan-400)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 8 Skill Dimensions Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Tracked Competency Dimensions
          </h3>
          <span className="font-mono text-xs text-[var(--color-accent-400)]">
            {isCalibrated
              ? `${activePreset.calibratedSessions} / 3 sessions calibrated · Verified`
              : "0 / 3 sessions calibrated"}
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASSPORT_DIMENSIONS.map((dimension, idx) => {
            const score = isCalibrated ? activePreset.scores[idx] : 0;
            const benchmark = activePreset.benchmark[idx];
            const delta = score - benchmark;
            return (
              <GlowCard key={dimension} className="p-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-medium text-[var(--color-brand-400)]">
                    0{idx + 1}
                  </span>
                  {isCalibrated ? (
                    <span className="rounded-md border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent-400)]">
                      +{delta} vs avg
                    </span>
                  ) : (
                    <span className="rounded-md border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2 py-0.5 text-[10px] text-[var(--color-text-tertiary)]">
                      Pending
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm font-semibold text-[var(--color-text-primary)]">
                  {dimension}
                </p>
                <p
                  className={cn(
                    "mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tabular-nums",
                    isCalibrated
                      ? "text-[var(--color-text-primary)]"
                      : "text-[var(--color-text-tertiary)]"
                  )}
                >
                  {isCalibrated ? `${score} / 100` : "— / 100"}
                </p>
                <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-3)]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-400)] transition-all duration-500"
                    style={{ width: isCalibrated ? `${score}%` : "0%" }}
                  />
                </div>
              </GlowCard>
            );
          })}
        </div>
      </section>

      {/* Radar Calibration & Timeline */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="surface-card rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Radar className="h-4 w-4 text-[var(--color-cyan-400)]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                Multi-Dimensional Radar
              </h3>
            </div>
            {isCalibrated ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-2.5 py-1 font-mono text-[11px] text-[var(--color-accent-400)]">
                Calibrated vs Peer Median
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2.5 py-1 text-[11px] text-[var(--color-text-secondary)]">
                <Lock className="h-3 w-3 text-[var(--color-warning-400)]" />
                3 sessions required
              </span>
            )}
          </div>

          <div className="my-5">
            <SkillRadarChart
              labels={PASSPORT_DIMENSIONS}
              values={isCalibrated ? activePreset.scores : [65, 70, 62, 68, 64, 72, 66, 68]}
              benchmark={isCalibrated ? activePreset.benchmark : undefined}
              muted={!isCalibrated}
            />
          </div>

          <p className="text-center text-xs text-[var(--color-text-secondary)]">
            {isCalibrated
              ? "Hover any axis or vertex to inspect dimension scores against industry median."
              : "Complete 3 mock interviews to unlock your live calibrated capability polygon."}
          </p>
        </div>

        <div className="surface-card rounded-2xl p-7 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[var(--color-accent-400)]" />
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">
                Chronological Progress
              </h3>
            </div>
            {isCalibrated && (
              <span className="font-mono text-xs text-[var(--color-accent-400)]">
                +18 pts over 6 rounds
              </span>
            )}
          </div>

          {isCalibrated ? (
            <div className="my-6">
              <TrajectoryChart
                data={trajectoryPoints}
                primaryLabel="Overall Score"
                secondaryLabel="Speech Clarity"
                minVal={60}
                maxVal={100}
                unit="%"
                height={220}
              />
            </div>
          ) : (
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
          )}

          <p className="text-center text-xs text-[var(--color-text-tertiary)]">
            Synchronized automatically from Component 3 &amp; Component 5 evaluation streams.
          </p>
        </div>
      </div>
    </div>
  );
}
