"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TranscriptEntry {
  id: string;
  speaker: "candidate" | "ai";
  text: string;
  isFinal: boolean;
}

interface TranscriptPanelProps {
  entries: TranscriptEntry[];
}

export function TranscriptPanel({ entries }: TranscriptPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [entries]);

  return (
    <div className="flex h-full min-h-[260px] flex-col rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] overflow-hidden">
      <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] px-4 py-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
          Live Transcript
        </h3>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--color-accent-400)]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-accent-400)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent-500)]" />
          </span>
          SYNC
        </span>
      </div>

      <div ref={containerRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {entries.length === 0 && (
          <p className="mt-6 text-center text-xs text-[var(--color-text-tertiary)]">
            Transcript entries will stream here as the session progresses.
          </p>
        )}

        <AnimatePresence initial={false}>
          {entries.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed border",
                entry.speaker === "candidate"
                  ? "ml-auto border-[var(--color-border-default)] bg-[var(--color-surface-2)] text-[var(--color-text-primary)] rounded-br-sm"
                  : "mr-auto border-[var(--color-brand-500)]/25 bg-[var(--color-brand-500)]/10 text-[var(--color-text-primary)] rounded-bl-sm",
                !entry.isFinal && "opacity-75 italic"
              )}
            >
              <span className="mb-1 block font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-tertiary)]">
                {entry.speaker === "candidate" ? "You" : "AI Interviewer"}
              </span>
              <span className="whitespace-pre-wrap">{entry.text}</span>
              {!entry.isFinal && <span className="ml-1 animate-pulse">…</span>}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
