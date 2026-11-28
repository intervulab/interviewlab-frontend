"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

interface AudioWaveformProps {
  isListening: boolean;
  audioData?: Float32Array;
  barCount?: number;
}

export function AudioWaveform({
  isListening,
  audioData,
  barCount = 30,
}: AudioWaveformProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const barHeights = Array.from({ length: barCount }, (_, i) => {
    if (!isListening) return 0.1;
    if (audioData && audioData.length > i) {
      return Math.max(0.1, Math.min(1, audioData[i]));
    }
    const pseudoRandom = Math.abs(Math.sin(i * 12.9898)) * 0.45;
    return 0.15 + pseudoRandom;
  });

  return (
    <div
      ref={containerRef}
      className="flex h-12 w-full max-w-sm items-center justify-center gap-1"
      aria-label={isListening ? "Active audio waveform" : "Idle audio waveform"}
    >
      {barHeights.map((height, i) => (
        <motion.div
          key={i}
          className="w-1 rounded-full bg-gradient-to-t from-[var(--color-brand-500)] to-[var(--color-accent-400)]"
          initial={{ height: "12%" }}
          animate={{ height: `${height * 100}%` }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 22,
            mass: 0.45,
          }}
          style={{
            opacity: isListening ? (height > 0.2 ? 0.95 : 0.55) : 0.25,
          }}
        />
      ))}
    </div>
  );
}
