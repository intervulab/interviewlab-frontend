import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-[var(--color-surface-0)] px-6 text-center text-[var(--color-text-primary)]">
      <span className="rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1 font-mono text-xs text-[var(--color-text-tertiary)]">
        404 · Route Not Found
      </span>
      <div className="max-w-md space-y-2">
        <h1 className="text-gradient font-[family-name:var(--font-display)] text-7xl font-bold tracking-tight">
          404
        </h1>
        <p className="text-base text-[var(--color-text-secondary)]">
          This page doesn&apos;t exist—let&apos;s get you back to your interview studio.
        </p>
      </div>
      <Link
        href={ROUTES.DASHBOARD}
        className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Dashboard
      </Link>
    </div>
  );
}
