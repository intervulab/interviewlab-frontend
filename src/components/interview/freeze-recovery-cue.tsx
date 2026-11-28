"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Wind } from "lucide-react";

interface FreezeRecoveryCueProps {
  isActive: boolean;
  onActionClick?: () => void;
}

export function FreezeRecoveryCue({ isActive, onActionClick }: FreezeRecoveryCueProps) {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ type: "spring", stiffness: 360, damping: 26 }}
          className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[var(--z-toast)] flex flex-col items-center gap-3 px-4"
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-accent-400)]/40 bg-[var(--color-accent-500)]/15 text-[var(--color-accent-400)] shadow-[0_0_24px_oklch(0.70_0.17_165_/_0.25)] backdrop-blur-md"
          >
            <Wind className="h-6 w-6" />
          </motion.div>

          <div className="glass max-w-sm rounded-2xl border border-[var(--color-accent-500)]/30 px-6 py-4 text-center shadow-[var(--shadow-lg)]">
            <h4 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Take your time
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
              It looks like you paused. Take a breath—you can also say &ldquo;I need a moment to structure my thoughts.&rdquo;
            </p>
            <button
              type="button"
              onClick={onActionClick}
              className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-brand-500)]/30 bg-[var(--color-brand-500)]/15 px-3.5 py-1.5 text-xs font-medium text-[var(--color-brand-300)] transition-colors hover:bg-[var(--color-brand-500)]/25"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Request a hint
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
