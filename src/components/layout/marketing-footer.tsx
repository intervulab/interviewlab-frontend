import Link from "next/link";
import { ROUTES } from "@/lib/constants";
import { BrandMark } from "@/components/shared/brand-mark";

export function MarketingFooter() {
  return (
    <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/50">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <BrandMark href={ROUTES.HOME} />
            <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Multi-agent interview simulation, real-time vocal &amp; cognitive telemetry,
              and live system design whiteboarding — engineered for high-stakes technical rounds.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#features" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  Core Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#architecture" className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  5-Component Stack
                </Link>
              </li>
              <li>
                <Link href={ROUTES.PRICING} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href={ROUTES.ABOUT} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Workspace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href={ROUTES.LOGIN} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  Sign in
                </Link>
              </li>
              <li>
                <Link href={ROUTES.REGISTER} className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
                  Create account
                </Link>
              </li>
              <li>
                <Link
                  href={`${ROUTES.LOGIN}?next=${encodeURIComponent(ROUTES.DASHBOARD)}`}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  Candidate Dashboard
                </Link>
              </li>
              <li>
                <Link
                  href={`${ROUTES.LOGIN}?next=${encodeURIComponent(ROUTES.PRACTICE)}`}
                  className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  Start Practice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[var(--color-border-subtle)] pt-6 text-xs text-[var(--color-text-tertiary)]">
          <span>© 2026 InterviewLab Inc. Multi-Agent Cognitive Interview Infrastructure.</span>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-accent-400)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)] animate-pulse" />
              5/5 Subsystems Operational
            </span>
            <span className="font-mono">v1.0 Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
