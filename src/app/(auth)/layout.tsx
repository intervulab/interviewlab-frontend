import { BrandMark } from "@/components/shared/brand-mark";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Hero3DShapes } from "@/components/animations/hero-3d-shapes";
import { Activity, Brain, CheckCircle2, Workflow } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      {/* ── Left: Auth Form ── */}
      <div className="relative flex w-full flex-col justify-between px-6 py-8 sm:px-12 lg:w-1/2">
        <div className="flex items-center justify-between">
          <BrandMark href="/" size="sm" />
          <ThemeToggle />
        </div>

        <div className="mx-auto flex w-full max-w-md flex-1 items-center justify-center py-10">
          {children}
        </div>

        <p className="text-center text-xs text-[var(--color-text-tertiary)]">
          InterviewLab · Multi-Agent Interview Simulation OS
        </p>
      </div>

      {/* ── Right: Studio Showcase Panel ── */}
      <div className="relative hidden w-1/2 overflow-hidden border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] lg:flex lg:flex-col lg:justify-center lg:px-14 xl:px-20">
        <div className="studio-grid-bg pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -right-20 -top-20 h-96 w-96 rounded-full bg-[var(--color-brand-500)] opacity-22 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-[var(--color-cyan-400)] opacity-16 blur-[120px]" />
        <div className="pointer-events-none absolute right-6 bottom-6 opacity-45">
          <Hero3DShapes size="md" interactive={false} />
        </div>

        <div className="relative z-10 max-w-lg space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-2)]/80 px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)]" />
            Cognitive Studio Ready
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] xl:text-4xl">
              Practice makes permanent.{" "}
              <span className="text-gradient">Train like the real loop.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Face multi-agent follow-ups, monitor live vocal telemetry, and build your
              verified 8-dimension Skill Passport.
            </p>
          </div>

          <div className="surface-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--color-border-subtle)] pb-3">
              <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
                LIVE TELEMETRY SNAPSHOT
              </span>
              <span className="rounded-md bg-[var(--color-accent-500)]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-accent-400)]">
                ACTIVE
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  icon: Brain,
                  title: "Multi-Agent Debate Engine",
                  sub: "Adversarial follow-ups tailored to your answer",
                },
                {
                  icon: Activity,
                  title: "Real-Time Speech Analytics",
                  sub: "WPM pacing, filler ratio & MFCC hesitation tracking",
                },
                {
                  icon: Workflow,
                  title: "Interactive System Design Canvas",
                  sub: "Live topology feedback synced to your session",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-brand-400)]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[var(--color-text-primary)]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-[var(--color-text-tertiary)]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
              Encrypted session storage
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
              Instant diagnostic reports
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
