import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowRight, Brain, Cpu, Mic, Workflow } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";

export const metadata: Metadata = {
  title: "About",
};

const architectureComponents = [
  {
    code: "Component 01",
    title: "Next.js Studio & Real-Time Audio Infrastructure",
    desc: "Responsive candidate studio, 16kHz WebAudio capture, Voice Activity Detection, browser speech recognition, and WebSocket live metrics.",
    icon: Mic,
  },
  {
    code: "Component 02",
    title: "Interactive Multimodal System Design Canvas",
    desc: "Collaborative architecture whiteboard embedded directly into interview sessions with real-time topology extraction.",
    icon: Workflow,
  },
  {
    code: "Component 03",
    title: "Core Node.js Backend & Prisma ORM",
    desc: "Authentication, session orchestration, Skill Passport aggregation, and persistence across PostgreSQL and WebSocket channels.",
    icon: Cpu,
  },
  {
    code: "Component 04",
    title: "LangGraph Multi-Agent Orchestrator & Debate Engine",
    desc: "Adversarial agent graph where interviewer and devil's-advocate personas synthesize tailored follow-up probes.",
    icon: Brain,
  },
  {
    code: "Component 05",
    title: "Custom ML Fine-Tuning & Audio Cognitive Analytics",
    desc: "Extracts words-per-minute pacing, filler ratios, MFCC hesitation spikes, clarity, and vocal confidence scores.",
    icon: Activity,
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-dvh bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      <MarketingNavbar />

      <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-brand-400)]">
          About InterviewLab
        </span>
        <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl">
          Built to replace rote memorization with{" "}
          <span className="text-gradient">real pressure testing.</span>
        </h1>

        <div className="mt-8 space-y-5 text-base leading-relaxed text-[var(--color-text-secondary)]">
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
                <div
                  key={item.code}
                  className="surface-card rounded-2xl p-6 flex items-start gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-brand-400)]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--color-brand-400)]">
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
              );
            })}
          </div>
        </section>

        <div className="mt-14 flex flex-wrap gap-3">
          <Link
            href={ROUTES.REGISTER}
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-6 py-3 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
          >
            Start practicing free
            <ArrowRight className="h-4 w-4" />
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
