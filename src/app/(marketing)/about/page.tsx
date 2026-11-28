import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Brain, Cpu, Mic, ShieldCheck, Workflow } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";

export const metadata: Metadata = {
  title: "About",
};

const architectureComponents = [
  {
    code: "Component 01",
    title: "Next.js Studio & Real-Time Audio Infrastructure",
    desc: "Responsive candidate studio, 16kHz WebAudio capture, Voice Activity Detection, browser speech recognition, and WebSocket live metrics.",
    icon: Mic,
    tone: "text-[var(--color-brand-400)] border-[var(--color-brand-400)]/30 bg-[var(--color-brand-500)]/12",
    glare: "oklch(0.72 0.22 268 / 0.22)",
  },
  {
    code: "Component 02",
    title: "Interactive Multimodal System Design Canvas",
    desc: "Collaborative architecture whiteboard embedded directly into interview sessions with real-time topology extraction and SPOF alerts.",
    icon: Workflow,
    tone: "text-[var(--color-cyan-400)] border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/12",
    glare: "oklch(0.82 0.17 202 / 0.22)",
  },
  {
    code: "Component 03",
    title: "Core Node.js Backend & Prisma ORM",
    desc: "Authentication, session orchestration, Skill Passport aggregation, and persistence across PostgreSQL and WebSocket channels.",
    icon: Cpu,
    tone: "text-[var(--color-accent-400)] border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12",
    glare: "oklch(0.81 0.19 172 / 0.22)",
  },
  {
    code: "Component 04",
    title: "LangGraph Multi-Agent Orchestrator & Debate Engine",
    desc: "Adversarial agent graph where interviewer, devil's-advocate, and rubric grader personas synthesize tailored follow-up probes.",
    icon: Brain,
    tone: "text-[var(--color-magenta-400)] border-[var(--color-magenta-400)]/30 bg-[var(--color-magenta-500)]/12",
    glare: "oklch(0.74 0.23 324 / 0.22)",
  },
  {
    code: "Component 05",
    title: "Custom ML Fine-Tuning & Audio Cognitive Analytics",
    desc: "Extracts words-per-minute pacing, filler ratios, MFCC hesitation spikes, clarity, and vocal confidence scores in real time.",
    icon: Activity,
    tone: "text-[var(--color-warning-400)] border-[var(--color-warning-400)]/30 bg-[var(--color-warning-500)]/12",
    glare: "oklch(0.84 0.18 78 / 0.22)",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-dvh bg-[var(--color-surface-0)] text-[var(--color-text-primary)] overflow-x-hidden">
      <MarketingNavbar />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="studio-grid-bg absolute inset-0 opacity-65" />
        <div className="absolute left-1/2 top-[-160px] h-[500px] w-[860px] -translate-x-1/2 rounded-full bg-[var(--color-brand-500)] opacity-[0.16] blur-[140px]" />
        <div className="absolute right-[-120px] top-[35%] h-[380px] w-[380px] rounded-full bg-[var(--color-cyan-400)] opacity-[0.11] blur-[130px]" />
      </div>

      <main className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-cyan-400)]">
          About InterviewLab
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
          Built to replace rote memorization with{" "}
          <span className="text-gradient">real pressure testing.</span>
        </h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-3 space-y-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
            <p>
              InterviewLab started from a simple observation: candidates spend weeks
              memorizing static question banks, only to freeze when an interviewer challenges
              an architectural assumption or asks an unexpected follow-up.
            </p>
            <p>
              We built a platform where{" "}
              <strong className="font-semibold text-[var(--color-text-primary)]">
                multiple AI agents debate each other
              </strong>{" "}
              to craft probing, role-specific questions—while real-time audio analytics measure
              your pacing, hesitation spikes, and vocal clarity before a real hiring panel does.
            </p>
          </div>

          <div className="lg:col-span-2 border-gradient rounded-2xl bg-[var(--color-surface-1)] p-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-accent-400)]">
              <ShieldCheck className="h-4 w-4" />
              <span>Real-Time Pipeline SLA</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {[
                { label: "Audio Chunking", val: "250ms PCM" },
                { label: "WS Round-Trip", val: "<180ms" },
                { label: "Agent Loop", val: "3 Personas" },
                { label: "Passport Axes", val: "8 Dimensions" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-3"
                >
                  <p className="text-[10px] text-[var(--color-text-tertiary)]">{s.label}</p>
                  <p className="mt-1 font-mono text-sm font-bold text-[var(--color-text-primary)]">
                    {s.val}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Dataflow Strip */}
        <section className="mt-14 surface-card rounded-2xl p-6 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Live Session Dataflow
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {[
              "C1 Mic + VAD",
              "C3 WS Gateway",
              "C5 Acoustic ML",
              "C4 LangGraph Debate",
              "C2 Canvas Topology",
            ].map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-lg border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3 py-1.5 text-[var(--color-text-primary)]">
                  {node}
                </span>
                {i < 4 && <span className="text-[var(--color-cyan-400)]">→</span>}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight">
            The 5-Component Architecture
          </h2>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
            InterviewLab is engineered as five decoupled, microservice-oriented modules working in real time:
          </p>

          <div className="mt-8 space-y-4">
            {architectureComponents.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard3D
                  key={item.code}
                  tiltStrength={3}
                  glareColor={item.glare}
                  className="p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${item.tone}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-cyan-400)]">
                        {item.code}
                      </span>
                      <h3 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href={ROUTES.REGISTER}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
          >
            Start practicing free
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href={ROUTES.INTERVIEW_SESSION("sys-design-04")}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-6 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-2)]"
          >
            Launch interactive demo
          </Link>
          <Link
            href={ROUTES.PRICING}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-6 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-2)]"
          >
            View pricing
          </Link>
        </div>
      </main>

      <MarketingFooter />
    </div>
  );
}
