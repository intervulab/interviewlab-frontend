"use client";

import { useMemo } from "react";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

interface SpeechMetricsHudProps {
  wpm: number;
  fillerWordPercent: number;
  hesitationScore: number; // 0-100
  confidenceScore: number; // 0-100
}

export function SpeechMetricsHud({
  wpm,
  fillerWordPercent,
  hesitationScore,
  confidenceScore,
}: SpeechMetricsHudProps) {
  const getWpmColor = (val: number) => {
    if (val === 0) return "var(--color-brand-400)";
    if (val < 110) return "var(--color-warning-400)";
    if (val > 165) return "var(--color-danger-400)";
    return "var(--color-accent-400)";
  };

  const getBadScoreColor = (val: number) => {
    if (val > 20) return "var(--color-danger-400)";
    if (val > 10) return "var(--color-warning-400)";
    return "var(--color-accent-400)";
  };

  const getGoodScoreColor = (val: number) => {
    if (val === 0) return "var(--color-brand-400)";
    if (val < 60) return "var(--color-danger-400)";
    if (val < 80) return "var(--color-warning-400)";
    return "var(--color-accent-400)";
  };

  const metrics = useMemo(
    () => [
      {
        label: "Pace (WPM)",
        value: wpm,
        max: 200,
        color: getWpmColor(wpm),
        text: `${wpm}`,
      },
      {
        label: "Filler Ratio",
        value: fillerWordPercent,
        max: 30,
        color: getBadScoreColor(fillerWordPercent),
        text: `${fillerWordPercent.toFixed(1)}%`,
      },
      {
        label: "Hesitation",
        value: hesitationScore,
        max: 100,
        color: getBadScoreColor(hesitationScore),
        text: `${hesitationScore}`,
      },
      {
        label: "Confidence",
        value: confidenceScore,
        max: 100,
        color: getGoodScoreColor(confidenceScore),
        text: `${confidenceScore}%`,
      },
    ],
    [wpm, fillerWordPercent, hesitationScore, confidenceScore]
  );

  return (
    <div className="grid grid-cols-2 gap-3">
      {metrics.map((m) => (
        <div
          key={m.label}
          className="surface-card flex flex-col items-center justify-center rounded-xl p-3.5 text-center"
        >
          <div className="h-16 w-16">
            <CircularProgressbar
              value={m.value}
              maxValue={m.max}
              text={m.text}
              strokeWidth={7}
              styles={buildStyles({
                textSize: "21px",
                pathColor: m.color,
                textColor: "var(--color-text-primary)",
                trailColor: "var(--color-surface-3)",
                backgroundColor: "transparent",
              })}
            />
          </div>
          <span className="mt-2.5 text-[11px] font-medium text-[var(--color-text-secondary)]">
            {m.label}
          </span>
        </div>
      ))}
    </div>
  );
}
