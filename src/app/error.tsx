"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[var(--color-surface-0)] px-6 text-center text-[var(--color-text-primary)]">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/12 text-[var(--color-danger-400)]">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <div className="max-w-md space-y-2">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
          Something went wrong
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          An unexpected error occurred while rendering this view. Please try again.
        </p>
        {error.digest && (
          <p className="pt-1 font-mono text-xs text-[var(--color-text-tertiary)]">
            Error ID: {error.digest}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={reset}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
      >
        <RotateCcw className="h-4 w-4" />
        Try again
      </button>
    </div>
  );
}
