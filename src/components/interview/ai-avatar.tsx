"use client";

import { motion } from "framer-motion";
import { Brain } from "lucide-react";

interface AIAvatarProps {
  isSpeaking: boolean;
  isProcessing: boolean;
}

export function AIAvatar({ isSpeaking, isProcessing }: AIAvatarProps) {
  const glowVariants = {
    idle: {
      scale: 1,
      opacity: 0.16,
      transition: { repeat: Infinity, repeatType: "reverse" as const, duration: 3 },
    },
    speaking: {
      scale: [1, 1.25, 1.08, 1.2, 1],
      opacity: [0.25, 0.55, 0.35, 0.5, 0.25],
      transition: { repeat: Infinity, duration: 1.4, ease: "easeInOut" as const },
    },
    processing: {
      scale: 1.1,
      opacity: 0.4,
      transition: { repeat: Infinity, duration: 1.8, ease: "easeInOut" as const },
    },
  };

  const orbColor = isSpeaking
    ? "var(--color-accent-400)"
    : isProcessing
      ? "var(--color-brand-400)"
      : "var(--color-brand-500)";

  const currentState = isSpeaking ? "speaking" : isProcessing ? "processing" : "idle";
  const statusLabel = isSpeaking
    ? "AI Speaking"
    : isProcessing
      ? "Evaluating Response"
      : "Listening";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex h-44 w-44 sm:h-52 sm:w-52 items-center justify-center">
        {/* Outer Ambient Glow */}
        <motion.div
          className="absolute inset-4 rounded-full blur-[44px]"
          style={{ backgroundColor: orbColor }}
          variants={glowVariants}
          initial="idle"
          animate={currentState}
        />

        {/* Orbital Rings */}
        <motion.div
          className="absolute h-40 w-40 sm:h-48 sm:w-48 rounded-full border border-dashed border-[var(--color-border-strong)] opacity-50"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
        />
        <motion.div
          className="absolute h-32 w-32 sm:h-38 sm:w-38 rounded-full border border-[var(--color-border-default)] opacity-60"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
        />
        <motion.div
          className="absolute h-28 w-28 sm:h-32 sm:w-32 rounded-full border-2 opacity-80"
          style={{
            borderTopColor: "transparent",
            borderLeftColor: "transparent",
            borderRightColor: orbColor,
            borderBottomColor: orbColor,
          }}
          animate={{
            rotate: isProcessing ? 720 : 360,
            scale: isSpeaking ? [1, 1.07, 1] : 1,
          }}
          transition={{
            rotate: {
              repeat: Infinity,
              duration: isProcessing ? 1.2 : 6,
              ease: "linear",
            },
            scale: { repeat: Infinity, duration: 0.7 },
          }}
        />

        {/* Central Neural Core */}
        <motion.div
          className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center overflow-hidden rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface-1)] shadow-[inset_0_1px_12px_oklch(1_0_0_/_0.08)]"
          animate={{
            scale: isSpeaking ? [1, 1.08, 1] : 1,
          }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
        >
          <div
            className="absolute inset-0 opacity-25"
            style={{
              background: `radial-gradient(circle at 35% 35%, ${orbColor}, transparent 70%)`,
            }}
          />
          <Brain className="relative z-10 h-7 w-7 text-[var(--color-text-primary)]" />
        </motion.div>
      </div>

      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-text-secondary)]">
        <span
          className="h-1.5 w-1.5 rounded-full animate-pulse"
          style={{ backgroundColor: orbColor }}
        />
        {statusLabel}
      </span>
    </div>
  );
}
