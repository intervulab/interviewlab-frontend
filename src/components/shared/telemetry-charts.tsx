"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export interface TrajectoryPoint {
  label: string;
  primary: number;
  secondary?: number;
}

interface TrajectoryChartProps {
  data: TrajectoryPoint[];
  primaryLabel: string;
  secondaryLabel?: string;
  primaryColor?: string;
  secondaryColor?: string;
  minVal?: number;
  maxVal?: number;
  secondaryMinVal?: number;
  secondaryMaxVal?: number;
  unit?: string;
  primaryUnit?: string;
  secondaryUnit?: string;
  height?: number;
}

export function TrajectoryChart({
  data,
  primaryLabel,
  secondaryLabel,
  primaryColor = "var(--color-cyan-400)",
  secondaryColor = "var(--color-brand-400)",
  minVal = 60,
  maxVal = 100,
  secondaryMinVal,
  secondaryMaxVal,
  unit = "",
  primaryUnit,
  secondaryUnit,
  height = 190,
}: TrajectoryChartProps) {
  const gradientId = useId();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  if (data.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-[var(--color-border-subtle)] text-xs text-[var(--color-text-tertiary)]">
        No telemetry points available.
      </div>
    );
  }

  const activeIdx =
    hoveredIdx !== null && hoveredIdx >= 0 && hoveredIdx < data.length
      ? hoveredIdx
      : data.length - 1;

  const width = 560;
  const padLeft = 36;
  const padRight = 18;
  const padTop = 18;
  const padBottom = 28;
  const innerW = width - padLeft - padRight;
  const innerH = height - padTop - padBottom;
  const range = Math.max(1, maxVal - minVal);
  const secMin = secondaryMinVal ?? minVal;
  const secMax = secondaryMaxVal ?? maxVal;
  const secRange = Math.max(1, secMax - secMin);

  const resolvedPrimaryUnit = primaryUnit ?? unit;
  const resolvedSecondaryUnit = secondaryUnit ?? unit;

  const getX = (i: number) =>
    data.length <= 1 ? padLeft + innerW / 2 : padLeft + (i / (data.length - 1)) * innerW;

  const getY = (v: number, lo = minVal, hi = maxVal, r = range) => {
    const clamped = Math.max(lo, Math.min(hi, v));
    return padTop + innerH - ((clamped - lo) / r) * innerH;
  };

  const primaryPoints = data.map((d, i) => `${getX(i)},${getY(d.primary)}`).join(" ");
  const areaPath =
    `M ${getX(0)},${padTop + innerH} ` +
    data.map((d, i) => `L ${getX(i)},${getY(d.primary)}`).join(" ") +
    ` L ${getX(data.length - 1)},${padTop + innerH} Z`;

  const secondaryPoints =
    secondaryLabel && data.every((d) => typeof d.secondary === "number")
      ? data
          .map((d, i) => `${getX(i)},${getY(d.secondary as number, secMin, secMax, secRange)}`)
          .join(" ")
      : null;

  const active = data[activeIdx];
  const gridSteps = [minVal, Math.round(minVal + range * 0.5), maxVal];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: primaryColor }}
            />
            {primaryLabel}
          </span>
          {secondaryLabel && (
            <span className="inline-flex items-center gap-1.5 text-[var(--color-text-secondary)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: secondaryColor }}
              />
              {secondaryLabel}
            </span>
          )}
        </div>

        {active && (
          <div className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-2.5 py-1 font-mono text-[11px]">
            <span className="text-[var(--color-text-tertiary)]">{active.label}</span>
            <span className="font-semibold text-[var(--color-text-primary)]">
              {active.primary}
              {resolvedPrimaryUnit}
            </span>
            {typeof active.secondary === "number" && (
              <span className="text-[var(--color-brand-300)]">
                {active.secondary}
                {resolvedSecondaryUnit}
              </span>
            )}
          </div>
        )}
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        role="img"
        aria-label={`${primaryLabel} trajectory chart`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {gridSteps.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="currentColor"
                className="text-[var(--color-border-subtle)]"
                strokeDasharray="3 4"
              />
              <text
                x={padLeft - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-[var(--color-text-tertiary)] font-mono text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        <path d={areaPath} fill={`url(#${gradientId})`} />

        {secondaryPoints && (
          <polyline
            fill="none"
            stroke={secondaryColor}
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={secondaryPoints}
          />
        )}

        <polyline
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={primaryPoints}
        />

        {data.map((d, i) => {
          const cx = getX(i);
          const cy = getY(d.primary);
          const isActive = activeIdx === i;
          return (
            <g
              key={d.label}
              tabIndex={0}
              role="button"
              aria-label={`${d.label}: ${d.primary}${resolvedPrimaryUnit}`}
              className="cursor-pointer focus:outline-none"
              onMouseEnter={() => setHoveredIdx(i)}
              onFocus={() => setHoveredIdx(i)}
              onClick={() => setHoveredIdx(i)}
            >
              <rect
                x={cx - 14}
                y={padTop}
                width={28}
                height={innerH + padBottom}
                fill="transparent"
              />
              <line
                x1={cx}
                y1={padTop}
                x2={cx}
                y2={padTop + innerH}
                stroke="currentColor"
                className={cn(
                  "transition-opacity",
                  isActive ? "text-[var(--color-border-strong)] opacity-60" : "opacity-0"
                )}
              />
              <circle
                cx={cx}
                cy={cy}
                r={isActive ? 5 : 3.2}
                fill="var(--color-surface-1)"
                stroke={primaryColor}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <text
                x={cx}
                y={height - 6}
                textAnchor="middle"
                className={cn(
                  "font-mono text-[10px]",
                  isActive
                    ? "fill-[var(--color-text-primary)] font-semibold"
                    : "fill-[var(--color-text-tertiary)]"
                )}
              >
                {d.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

interface SkillRadarChartProps {
  labels: readonly string[];
  values: number[];
  benchmark?: number[];
  muted?: boolean;
}

export function SkillRadarChart({
  labels,
  values,
  benchmark,
  muted = false,
}: SkillRadarChartProps) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const cx = 150;
  const cy = 140;
  const maxR = 92;

  const polygonPoints = (vals: number[]) =>
    vals
      .map((val, i) => {
        const angle = (Math.PI * 2 * i) / vals.length - Math.PI / 2;
        const r = (Math.max(0, Math.min(100, val)) / 100) * maxR;
        return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
      })
      .join(" ");

  return (
    <div className="flex flex-col items-center">
      <svg
        viewBox="0 0 300 280"
        className={cn("h-64 w-full max-w-[300px]", muted && "opacity-45")}
        role="img"
        aria-label="8-dimension capability radar"
      >
        {[25, 50, 75, 100].map((ring) => (
          <polygon
            key={ring}
            points={polygonPoints(Array(labels.length).fill(ring))}
            fill="none"
            stroke="currentColor"
            className="text-[var(--color-border-strong)]"
            strokeWidth="1"
          />
        ))}

        {labels.map((label, i) => {
          const angle = (Math.PI * 2 * i) / labels.length - Math.PI / 2;
          const x2 = cx + maxR * Math.cos(angle);
          const y2 = cy + maxR * Math.sin(angle);
          const lx = cx + (maxR + 19) * Math.cos(angle);
          const ly = cy + (maxR + 15) * Math.sin(angle);
          const shortLabel = label.split(" ")[0];
          return (
            <g
              key={label}
              tabIndex={muted ? -1 : 0}
              role="button"
              aria-label={`${label}: ${values[i]} out of 100`}
              onMouseEnter={() => setSelectedIdx(i)}
              onFocus={() => setSelectedIdx(i)}
              onClick={() => setSelectedIdx(i)}
              className="cursor-pointer focus:outline-none"
            >
              <line
                x1={cx}
                y1={cy}
                x2={x2}
                y2={y2}
                stroke="currentColor"
                className="text-[var(--color-border-default)]"
                strokeWidth="1"
              />
              <text
                x={lx}
                y={ly + 3}
                textAnchor={
                  Math.abs(Math.cos(angle)) < 0.25
                    ? "middle"
                    : Math.cos(angle) > 0
                      ? "start"
                      : "end"
                }
                className={cn(
                  "font-mono text-[9px] transition-colors",
                  selectedIdx === i
                    ? "fill-[var(--color-cyan-400)] font-semibold"
                    : "fill-[var(--color-text-tertiary)]"
                )}
              >
                {shortLabel}
              </text>
            </g>
          );
        })}

        {benchmark && (
          <polygon
            points={polygonPoints(benchmark)}
            fill="oklch(0.78 0.02 260 / 0.08)"
            stroke="var(--color-text-tertiary)"
            strokeDasharray="3 3"
            strokeWidth="1.25"
          />
        )}

        <polygon
          points={polygonPoints(values)}
          fill="oklch(0.68 0.22 250 / 0.24)"
          stroke="var(--color-cyan-400)"
          strokeWidth="2"
        />

        {values.map((val, i) => {
          const angle = (Math.PI * 2 * i) / values.length - Math.PI / 2;
          const r = (Math.max(0, Math.min(100, val)) / 100) * maxR;
          const px = cx + r * Math.cos(angle);
          const py = cy + r * Math.sin(angle);
          return (
            <circle
              key={labels[i]}
              cx={px}
              cy={py}
              r={selectedIdx === i ? 4.5 : 2.8}
              fill="var(--color-surface-1)"
              stroke="var(--color-cyan-400)"
              strokeWidth="2"
              className="cursor-pointer"
              onMouseEnter={() => setSelectedIdx(i)}
              onClick={() => setSelectedIdx(i)}
            />
          );
        })}
      </svg>

      {selectedIdx !== null && !muted && (
        <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-3 py-1 font-mono text-[11px]">
          <span className="text-[var(--color-text-secondary)]">{labels[selectedIdx]}</span>
          <span className="font-bold text-[var(--color-cyan-400)]">
            {values[selectedIdx]} / 100
          </span>
          {benchmark && (
            <span className="text-[var(--color-text-tertiary)]">
              (Peer avg: {benchmark[selectedIdx]})
            </span>
          )}
        </div>
      )}
    </div>
  );
}
