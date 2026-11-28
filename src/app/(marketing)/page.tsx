"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Brain,
  Check,
  Cpu,
  FileText,
  Mic,
  Network,
  Play,
  ShieldCheck,
  Sparkles,
  Swords,
  Trophy,
  Workflow,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { GlowCard } from "@/components/animations/glow-card";
import { StaggerReveal, StaggerItem } from "@/components/animations/stagger-reveal";
import { CounterUp } from "@/components/animations/counter-up";
import { Hero3DShapes } from "@/components/animations/hero-3d-shapes";
import { FloatingElement } from "@/components/animations/floating-element";
import { ScrollParallax } from "@/components/animations/scroll-parallax";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { SkillRadarChart } from "@/components/shared/telemetry-charts";
import { PASSPORT_DIMENSIONS } from "@/lib/constants";
import { PASSPORT_PRESETS } from "@/features/interview/data/demo-telemetry";
import { cn } from "@/lib/utils";

type PreviewMode = "telemetry" | "debate" | "canvas";

const previewModes: Record<
  PreviewMode,
  {
    label: string;
    badge: string;
    prompt: string;
    subtitle: string;
    highlights: string[];
  }
> = {
  telemetry: {
    label: "Live Audio & Telemetry",
    badge: "Component 1 + 5 · Real-Time Stream",
    prompt: "How would you design a distributed rate limiter across multi-region edge POPs?",
    subtitle: "Streaming 16kHz PCM audio with VAD silence detection, WPM pacing, and MFCC hesitation spikes.",
    highlights: ["142 WPM Optimal", "0.8% Filler Ratio", "94% Vocal Clarity"],
  },
  debate: {
    label: "Multi-Agent Debate",
    badge: "Component 4 · LangGraph Engine",
    prompt: "Agent Skeptic challenged: \"Your token bucket leaks under bursty clock skew — how do you reconcile Redis Lua atomicity?\"",
    subtitle: "Interviewer, Devil's Advocate, and Rubric Grader deliberate behind the scenes before probing deeper.",
    highlights: ["3-Agent Deliberation", "Dynamic Follow-Ups", "Zero Canned Prompts"],
  },
  canvas: {
    label: "System Design Canvas",
    badge: "Component 2 · Topology Evaluator",
    prompt: "Topology synced: API Gateway → Consistent Hash Ring → Redis Cluster → Kafka Write-Ahead Log.",
    subtitle: "Live architectural graph parsed into structural bottlenecks and single-point-of-failure alerts.",
    highlights: ["Live Node Graph", "SPOF Detection", "Throughput Analysis"],
  },
};

const components = [
  {
    id: "01",
    name: "Next.js Studio & Audio Infra",
    role: "Real-Time Frontend",
    desc: "Low-latency 16kHz WebAudio capture, VAD silence recovery, live speech captions, and fluid candidate workspace.",
    icon: Mic,
  },
  {
    id: "02",
    name: "System Design Canvas",
    role: "Multimodal Whiteboard",
    desc: "Interactive distributed-systems diagramming synced directly to session evaluation via postMessage.",
    icon: Workflow,
  },
  {
    id: "03",
    name: "Core Orchestration API",
    role: "Node.js + Prisma",
    desc: "Session lifecycle, candidate Skill Passport persistence, JWT auth, and WebSocket event routing.",
    icon: Cpu,
  },
  {
    id: "04",
    name: "LangGraph Debate Engine",
    role: "Multi-Agent AI",
    desc: "Specialized interviewer and devil's-advocate agents that challenge assumptions and adapt difficulty dynamically.",
    icon: Brain,
  },
  {
    id: "05",
    name: "Cognitive Audio Analytics",
    role: "Custom ML Pipeline",
    desc: "Acoustic stability, pacing (WPM), filler density, and hesitation spike telemetry extracted per answer.",
    icon: Activity,
  },
];

export default function LandingPage() {
  const [activePreview, setActivePreview] = useState<PreviewMode>("telemetry");
  const currentPreview = previewModes[activePreview];

  return (
    <div className="relative min-h-dvh bg-[var(--color-surface-0)] text-[var(--color-text-primary)] overflow-x-hidden">
      <MarketingNavbar />

      {/* Vibrant Ambient Background */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="studio-grid-bg absolute inset-0 opacity-75" />
        <div className="absolute left-1/2 top-[-180px] h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-[var(--color-brand-500)] opacity-[0.18] blur-[140px]" />
        <div className="absolute left-[-100px] top-[24%] h-[420px] w-[420px] rounded-full bg-[var(--color-cyan-400)] opacity-[0.12] blur-[130px]" />
        <div className="absolute right-[-120px] top-[42%] h-[460px] w-[460px] rounded-full bg-[var(--color-magenta-400)] opacity-[0.11] blur-[140px]" />
      </div>

      {/* ════════════════════════════════════════════
          HERO SECTION
          ════════════════════════════════════════════ */}
      <section className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
        {/* Dynamic 3D Nested Wireframe Tesseract & Orbitals */}
        <div className="pointer-events-none absolute inset-x-0 top-14 flex justify-center opacity-55 sm:opacity-75">
          <Hero3DShapes size="lg" interactive={false} />
        </div>

        {/* Floating 3D Telemetry Chips (Desktop) */}
        <div className="pointer-events-none hidden xl:block">
          <FloatingElement
            duration={5.5}
            amplitude={14}
            rotate
            className="absolute left-[7%] top-44 z-10"
          >
            <div className="glass rounded-2xl border border-[var(--color-cyan-400)]/35 px-4 py-2.5 shadow-[0_8px_30px_oklch(0.82_0.17_202_/_0.18)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-cyan-400)]">
                Audio Stream
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[var(--color-text-primary)]">
                16kHz · 142 WPM
              </p>
            </div>
          </FloatingElement>

          <FloatingElement
            duration={6.5}
            delay={0.8}
            amplitude={16}
            rotate
            className="absolute right-[7%] top-48 z-10"
          >
            <div className="glass rounded-2xl border border-[var(--color-magenta-400)]/35 px-4 py-2.5 shadow-[0_8px_30px_oklch(0.74_0.23_324_/_0.18)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-magenta-400)]">
                LangGraph Loop
              </p>
              <p className="mt-0.5 font-mono text-sm font-bold text-[var(--color-text-primary)]">
                3-Agent Debate
              </p>
            </div>
          </FloatingElement>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-cyan-400)]/30 bg-[var(--color-surface-1)]/90 px-4 py-1.5 text-xs font-medium text-[var(--color-text-primary)] shadow-[0_0_24px_oklch(0.82_0.17_202_/_0.16)] backdrop-blur-md"
            >
              <span className="flex h-2 w-2 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_10px_var(--color-accent-400)] animate-pulse" />
              <span>Multi-Agent AI Interview OS · 5-Component Architecture</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-7 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-6xl lg:text-[4.35rem] lg:leading-[1.05]"
            >
              Practice under real pressure.{" "}
              <span className="text-shimmer">Ace every technical round.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg"
            >
              InterviewLab pairs adversarial multi-agent AI interviewers with real-time
              cognitive speech telemetry and an interactive system design canvas—built
              to turn preparation into measurable offer-ready execution.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5"
            >
              <Link
                href={ROUTES.REGISTER}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] via-[var(--color-brand-600)] to-[var(--color-cyan-500)] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_28px_oklch(0.62_0.25_268_/_0.42),inset_0_1px_0_0_oklch(1_0_0_/_0.25)] transition-all hover:brightness-110"
              >
                Start practicing free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#live-preview"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-[var(--color-surface-1)]/90 px-6 py-3.5 text-sm font-medium text-[var(--color-text-primary)] backdrop-blur-md transition-colors hover:border-[var(--color-cyan-400)]/60 hover:bg-[var(--color-surface-2)]"
              >
                <Play className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
                Explore live studio
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.5 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[var(--color-text-secondary)]"
            >
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
                No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
                Real-time WPM &amp; hesitation telemetry
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-[var(--color-magenta-400)]" />
                Live architecture whiteboarding
              </span>
            </motion.div>
          </div>

          {/* ── Interactive Studio Preview Frame (with ScrollParallax + 3D Tilt) ── */}
          <ScrollParallax speed={0.08} className="mx-auto mt-16 max-w-5xl">
            <motion.div
              id="live-preview"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <TiltCard3D
                tiltStrength={3.5}
                glareColor="oklch(0.82 0.17 202 / 0.16)"
                className="border-gradient bg-[var(--color-surface-1)]/95 p-2 shadow-[var(--shadow-lg)]"
              >
              <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] overflow-hidden">
                {/* Window Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/80 px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-border-strong)]" />
                    </div>
                    <span className="h-4 w-px bg-[var(--color-border-subtle)]" />
                    <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
                      studio.interviewlab.ai / session / sys-design-04
                    </span>
                  </div>

                  {/* Mode Switcher Tabs + Quick Launch */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] p-1">
                      {(Object.keys(previewModes) as PreviewMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setActivePreview(mode)}
                          className={cn(
                            "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                            activePreview === mode
                              ? "bg-[var(--color-brand-500)] text-white"
                              : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                          )}
                        >
                          {previewModes[mode].label}
                        </button>
                      ))}
                    </div>
                    <Link
                      href={`${ROUTES.LOGIN}?next=${encodeURIComponent(
                        ROUTES.INTERVIEW_SESSION("sys-design-04")
                      )}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-cyan-400)]/35 bg-[var(--color-cyan-500)]/10 px-2.5 py-1.5 font-mono text-[11px] font-medium text-[var(--color-cyan-400)] transition-colors hover:bg-[var(--color-cyan-500)]/20"
                    >
                      Open Studio
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>

                {/* Preview Body */}
                <div className="grid lg:grid-cols-5">
                  {/* Left Stage */}
                  <div className="lg:col-span-3 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-[var(--color-border-subtle)]">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-brand-500)]/25 bg-[var(--color-brand-500)]/10 px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-brand-300)]">
                        <Sparkles className="h-3 w-3" />
                        {currentPreview.badge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--color-accent-400)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)] animate-pulse" />
                        MIC ACTIVE · WS CONNECTED
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePreview}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4"
                      >
                        <div className="flex items-start gap-4">
                          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--color-brand-400)]/30 bg-[var(--color-brand-500)]/15 text-[var(--color-brand-300)]">
                            <Brain className="h-5 w-5" />
                            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-surface-0)] bg-[var(--color-accent-400)]" />
                          </div>
                          <div>
                            <p className="text-xs font-medium text-[var(--color-text-tertiary)]">
                              Principal AI Interviewer
                            </p>
                            <p className="mt-1.5 text-base sm:text-lg font-medium leading-snug text-[var(--color-text-primary)]">
                              &ldquo;{currentPreview.prompt}&rdquo;
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                              {currentPreview.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {currentPreview.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-2.5 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Mode-Specific Live Module */}
                    {activePreview === "telemetry" && (
                      <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/70 p-4">
                        <div className="flex items-center justify-between mb-2.5">
                          <span className="font-mono text-[11px] text-[var(--color-text-tertiary)]">
                            16kHz Voice Activity Stream · &lt;180ms RTT
                          </span>
                          <span className="font-mono text-[11px] text-[var(--color-accent-400)]">
                            -14.2 dBFS · VAD LOCK
                          </span>
                        </div>
                        <div className="flex items-center gap-1 h-9">
                          {Array.from({ length: 42 }, (_, i) => {
                            const h = 22 + Math.round(Math.abs(Math.sin(i * 0.45 + 0.8)) * 75);
                            const op = Number((0.45 + Math.abs(Math.sin(i * 0.3)) * 0.55).toFixed(2));
                            return (
                              <div
                                key={i}
                                className="flex-1 rounded-full bg-gradient-to-t from-[var(--color-brand-500)] to-[var(--color-accent-400)]"
                                style={{
                                  height: `${h}%`,
                                  opacity: op,
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activePreview === "debate" && (
                      <div className="rounded-xl border border-[var(--color-magenta-400)]/25 bg-[var(--color-surface-1)]/75 p-4 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[var(--color-magenta-400)]">
                            LangGraph Internal Consensus Loop
                          </span>
                          <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
                            Turn 04 · 312ms
                          </span>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-2 text-[11px]">
                          <div className="rounded-lg border border-[var(--color-cyan-400)]/25 bg-[var(--color-surface-0)] p-2.5">
                            <p className="font-mono text-[10px] text-[var(--color-cyan-400)]">1. Interviewer</p>
                            <p className="mt-1 text-[var(--color-text-secondary)]">Proposed Redis token bucket.</p>
                          </div>
                          <div className="rounded-lg border border-[var(--color-magenta-400)]/25 bg-[var(--color-surface-0)] p-2.5">
                            <p className="font-mono text-[10px] text-[var(--color-magenta-400)]">2. Devil&apos;s Advocate</p>
                            <p className="mt-1 text-[var(--color-text-secondary)]">Injected burst clock-skew probe.</p>
                          </div>
                          <div className="rounded-lg border border-[var(--color-accent-400)]/25 bg-[var(--color-surface-0)] p-2.5">
                            <p className="font-mono text-[10px] text-[var(--color-accent-400)]">3. Rubric Grader</p>
                            <p className="mt-1 text-[var(--color-text-secondary)]">Fault tolerance +9 pts verified.</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activePreview === "canvas" && (
                      <div className="rounded-xl border border-[var(--color-cyan-400)]/25 bg-[var(--color-surface-1)]/75 p-4 space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[var(--color-cyan-400)]">
                            Extracted Topology Graph · 4 Nodes / 3 Edges
                          </span>
                          <span className="rounded bg-[var(--color-accent-500)]/15 px-2 py-0.5 font-mono text-[10px] text-[var(--color-accent-400)]">
                            NO SPOF
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                          {["Edge POP", "API Gateway", "Redis Cluster", "Kafka WAL"].map((node, i) => (
                            <div key={node} className="flex items-center gap-2">
                              <span className="rounded-lg border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-2.5 py-1.5 text-[var(--color-text-primary)]">
                                {node}
                              </span>
                              {i < 3 && <span className="text-[var(--color-cyan-400)]">→</span>}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Telemetry Rail */}
                  <div className="lg:col-span-2 bg-[var(--color-surface-1)]/40 p-6 space-y-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                        Cognitive Telemetry
                      </span>
                      <span className="rounded-md bg-[var(--color-accent-500)]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--color-accent-400)]">
                        LIVE
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { label: "Pace (WPM)", value: "142", note: "Optimal", tone: "text-[var(--color-accent-400)]" },
                        { label: "Clarity", value: "94%", note: "Stable pitch", tone: "text-[var(--color-brand-300)]" },
                        { label: "Fillers", value: "0.8%", note: "1 detected", tone: "text-[var(--color-text-primary)]" },
                        { label: "Confidence", value: "89%", note: "+6% vs avg", tone: "text-[var(--color-accent-400)]" },
                      ].map((stat) => (
                        <div
                          key={stat.label}
                          className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-3.5"
                        >
                          <p className="text-[11px] text-[var(--color-text-tertiary)]">{stat.label}</p>
                          <p className={cn("mt-1 font-mono text-xl font-bold tabular-nums", stat.tone)}>
                            {stat.value}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[var(--color-text-tertiary)]">{stat.note}</p>
                        </div>
                      ))}
                    </div>

                    <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-3.5 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[var(--color-text-primary)]">Passport Readiness</span>
                        <span className="font-mono text-[var(--color-brand-300)]">86 / 100</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-3)]">
                        <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-accent-400)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              </TiltCard3D>
            </motion.div>
          </ScrollParallax>

          {/* Enterprise & Engineering Trust Strip */}
          <div className="mx-auto mt-14 max-w-5xl rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/60 px-6 py-5 backdrop-blur-md">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-center lg:text-left">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-text-tertiary)]">
                Calibrated for high-bar engineering loops
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  "L4–L7 Systems Design",
                  "Distributed Backend",
                  "ML Infrastructure",
                  "Staff Behavioral",
                  "University Placement Cohorts",
                ].map((track) => (
                  <span
                    key={track}
                    className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/80 px-3 py-1 font-mono text-[11px] text-[var(--color-text-secondary)]"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CORE CAPABILITIES
          ════════════════════════════════════════════ */}
      <section id="features" className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-brand-400)]">
              Core Capabilities
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
              Built to replicate high-bar engineering interviews.
            </h2>
            <p className="mt-4 text-base text-[var(--color-text-secondary)] leading-relaxed">
              Static question banks don&apos;t prepare you for adversarial follow-ups or
              whiteboard trade-offs. Every module in InterviewLab measures how you think and speak under pressure.
            </p>
          </div>

          <StaggerReveal className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Devil's Advocate Engine",
                desc: "Multiple AI agents critique and sharpen follow-up probes before asking, challenging edge cases, latency assumptions, and vague answers.",
                icon: Swords,
                stat: "3×",
                statLabel: "Deeper technical follow-ups",
                accent: "text-[var(--color-magenta-400)] bg-[var(--color-magenta-500)]/15 border-[var(--color-magenta-400)]/30",
                glow: "oklch(0.74 0.23 324 / 0.24)",
              },
              {
                title: "Real-Time Vocal Telemetry",
                desc: "Continuous WPM pacing, hesitation spike detection, filler-word tracking, and acoustic confidence scoring—live as you respond.",
                icon: Activity,
                stat: "12+",
                statLabel: "Speech & cognitive signals",
                accent: "text-[var(--color-accent-400)] bg-[var(--color-accent-500)]/15 border-[var(--color-accent-400)]/30",
                glow: "oklch(0.81 0.19 172 / 0.24)",
              },
              {
                title: "Interactive Design Canvas",
                desc: "Architect distributed topologies live on a visual whiteboard while AI agents evaluate bottlenecks, partitioning, and failure modes.",
                icon: Workflow,
                stat: "50+",
                statLabel: "Architecture primitives",
                accent: "text-[var(--color-cyan-400)] bg-[var(--color-cyan-500)]/15 border-[var(--color-cyan-400)]/30",
                glow: "oklch(0.82 0.17 202 / 0.24)",
              },
            ].map((feat) => {
              const Icon = feat.icon;
              return (
                <StaggerItem key={feat.title}>
                  <TiltCard3D tiltStrength={6} glareColor={feat.glow} className="p-7 h-full">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className={cn("inline-flex h-11 w-11 items-center justify-center rounded-xl border", feat.accent)}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[var(--color-text-primary)]">
                          {feat.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {feat.desc}
                        </p>
                      </div>
                      <div className="mt-8 flex items-baseline gap-3 border-t border-[var(--color-border-subtle)] pt-5">
                        <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-gradient">
                          {feat.stat}
                        </span>
                        <span className="text-xs text-[var(--color-text-tertiary)]">
                          {feat.statLabel}
                        </span>
                      </div>
                    </div>
                  </TiltCard3D>
                </StaggerItem>
              );
            })}
          </StaggerReveal>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          5-COMPONENT ARCHITECTURE
          ════════════════════════════════════════════ */}
      <section id="architecture" className="py-24 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-accent-400)]">
                System Architecture
              </span>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                Five specialized services, one seamless session.
              </h2>
            </div>
            <Link
              href={ROUTES.ABOUT}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-400)] hover:text-[var(--color-brand-300)] transition-colors"
            >
              Read architecture notes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {components.map((comp, idx) => {
              const Icon = comp.icon;
              const palette = [
                { badge: "text-[var(--color-brand-400)]", glare: "oklch(0.72 0.22 268 / 0.24)" },
                { badge: "text-[var(--color-cyan-400)]", glare: "oklch(0.82 0.17 202 / 0.24)" },
                { badge: "text-[var(--color-accent-400)]", glare: "oklch(0.81 0.19 172 / 0.24)" },
                { badge: "text-[var(--color-magenta-400)]", glare: "oklch(0.74 0.23 324 / 0.24)" },
                { badge: "text-[var(--color-warning-400)]", glare: "oklch(0.84 0.18 78 / 0.24)" },
              ][idx % 5];
              return (
                <TiltCard3D
                  key={comp.id}
                  tiltStrength={8}
                  glareColor={palette.glare}
                  className="p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className={cn("font-mono text-xs font-bold", palette.badge)}>
                        C{comp.id}
                      </span>
                      <Icon className={cn("h-4 w-4", palette.badge)} />
                    </div>
                    <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[var(--color-text-primary)]">
                      {comp.name}
                    </h3>
                    <p className={cn("mt-1 text-xs font-medium", palette.badge)}>
                      {comp.role}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {comp.desc}
                    </p>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          WORKFLOW STEPS
          ════════════════════════════════════════════ */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-brand-400)]">
              Workflow
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
              From resume upload to offer readiness in three steps.
            </h2>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Calibrate Profile & Resume",
                desc: "Upload your resume and specify your target engineering role. InterviewLab tailors round difficulty and system design scope.",
                icon: FileText,
                tone: "text-[var(--color-cyan-400)] border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/12",
              },
              {
                step: "02",
                title: "Run Live Simulation",
                desc: "Respond via microphone or keyboard while our multi-agent panel challenges your reasoning and tracks vocal pacing live.",
                icon: Network,
                tone: "text-[var(--color-brand-400)] border-[var(--color-brand-400)]/30 bg-[var(--color-brand-500)]/12",
              },
              {
                step: "03",
                title: "Review Passport & Telemetry",
                desc: "Inspect per-question transcripts, WPM curves, hesitation events, and an 8-dimension Skill Passport across every round.",
                icon: Trophy,
                tone: "text-[var(--color-accent-400)] border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="surface-card rounded-2xl p-7 relative overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <FloatingElement duration={4.5 + idx * 0.6} delay={idx * 0.4} amplitude={6} rotate={false}>
                      <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl border", item.tone)}>
                        <Icon className="h-5 w-5" />
                      </div>
                    </FloatingElement>
                    <span className="font-mono text-xs font-semibold text-[var(--color-text-tertiary)]">
                      STEP {item.step}
                    </span>
                  </div>
                  <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          METRICS / BENCHMARKS
          ════════════════════════════════════════════ */}
      <section className="py-20 border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { target: 10000, suffix: "+", label: "Mock Sessions Analyzed", color: "text-[var(--color-cyan-400)]", glare: "oklch(0.82 0.17 202 / 0.22)" },
              { target: 95, suffix: "%", label: "Candidate Confidence Gain", color: "text-[var(--color-accent-400)]", glare: "oklch(0.81 0.19 172 / 0.22)" },
              { target: 8, suffix: "D", label: "Skill Passport Dimensions", color: "text-[var(--color-brand-400)]", glare: "oklch(0.72 0.22 268 / 0.22)" },
              { target: 200, suffix: "+", label: "Target Engineering Rubrics", color: "text-[var(--color-magenta-400)]", glare: "oklch(0.74 0.23 324 / 0.22)" },
            ].map((stat) => (
              <GlowCard
                key={stat.label}
                glowColor={stat.glare}
                className="p-6 text-center"
              >
                <div className={cn("font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight", stat.color)}>
                  <CounterUp target={stat.target} suffix={stat.suffix} duration={2} />
                </div>
                <p className="mt-2 text-xs font-medium text-[var(--color-text-secondary)]">
                  {stat.label}
                </p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          MOAT COMPARISON & SKILL PASSPORT SHOWCASE
          ════════════════════════════════════════════ */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-7xl px-6 space-y-20">
          {/* Why InterviewLab Wins */}
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="space-y-5">
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-cyan-400)]">
                Category Differentiation
              </span>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                Why legacy prep tools fail in live engineering loops.
              </h2>
              <p className="text-base leading-relaxed text-[var(--color-text-secondary)]">
                Prompt-response chatbots validate scripted answers. Real hiring panels probe your architecture under latency stress and detect hesitation in real time.
              </p>
              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/60 p-5 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
                    Legacy Chatbots
                  </p>
                  <ul className="space-y-2 text-xs text-[var(--color-text-tertiary)]">
                    <li>• Single-turn scripted questions</li>
                    <li>• Text-only without vocal telemetry</li>
                    <li>• No live architecture diagramming</li>
                    <li>• Uncalibrated generic scores</li>
                  </ul>
                </div>
                <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-5 space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-accent-400)]">
                    InterviewLab OS
                  </p>
                  <ul className="space-y-2 text-xs text-[var(--color-text-primary)]">
                    <li>• 3-agent LangGraph adversarial debate</li>
                    <li>• 16kHz WPM, filler &amp; MFCC spike ML</li>
                    <li>• Multimodal Canvas SPOF analysis</li>
                    <li>• Verified 8D Skill Passport</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Live Skill Passport Preview Card */}
            <TiltCard3D
              tiltStrength={4}
              glareColor="oklch(0.82 0.17 202 / 0.2)"
              className="border-gradient bg-[var(--color-surface-1)] p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] pb-4">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-cyan-400)]">
                    Verified Credential · B2C + Campus
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold">
                    8-Dimension Skill Passport
                  </h3>
                </div>
                <span className="rounded-full border border-[var(--color-accent-400)]/30 bg-[var(--color-accent-500)]/12 px-3 py-1 font-mono text-xs font-semibold text-[var(--color-accent-400)]">
                  Top 11% · L5 Ready
                </span>
              </div>

              <div className="mt-4 grid items-center gap-6 sm:grid-cols-2">
                <SkillRadarChart
                  labels={PASSPORT_DIMENSIONS}
                  values={PASSPORT_PRESETS[0].scores}
                  benchmark={PASSPORT_PRESETS[0].benchmark}
                />
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                    Every session updates your cryptographic capability polygon—combining acoustic presence, code clarity, and architectural resilience against peer benchmarks.
                  </p>
                  <div className="space-y-2">
                    {[
                      { label: "System Design", score: 89 },
                      { label: "Communication Clarity", score: 91 },
                      { label: "Confidence & Pacing", score: 90 },
                    ].map((dim) => (
                      <div key={dim.label} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-[var(--color-text-secondary)]">{dim.label}</span>
                          <span className="font-mono font-semibold text-[var(--color-cyan-400)]">
                            {dim.score}/100
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[var(--color-surface-3)]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-400)]"
                            style={{ width: `${dim.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={`${ROUTES.LOGIN}?next=${encodeURIComponent(ROUTES.PASSPORT)}`}
                    className="inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-[var(--color-cyan-400)] hover:underline"
                  >
                    Explore Skill Passport
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          PRICING PREVIEW
          ════════════════════════════════════════════ */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-brand-400)]">
              Pricing
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
              Simple, transparent plans.
            </h2>
            <p className="mt-4 text-base text-[var(--color-text-secondary)]">
              Start practicing free today. Upgrade when you&apos;re ready for unlimited multi-agent rounds.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {/* Starter */}
            <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">Starter</h3>
                <p className="mt-1 text-sm text-[var(--color-text-tertiary)]">For getting your baseline</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold">Free</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-[var(--color-text-secondary)]">
                  {[
                    "3 mock interviews per month",
                    "Core behavioral feedback",
                    "Resume ingestion",
                    "Session transcript history",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[var(--color-accent-400)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={ROUTES.REGISTER}
                className="mt-8 block w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] py-3 text-center text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-3)]"
              >
                Start free
              </Link>
            </div>

            {/* Pro */}
            <div className="border-gradient rounded-2xl bg-[var(--color-surface-1)] p-8 shadow-[var(--shadow-lg)] flex flex-col justify-between relative">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--color-brand-300)]">
                    Pro
                  </h3>
                  <span className="rounded-full bg-[var(--color-brand-500)]/15 border border-[var(--color-brand-500)]/30 px-2.5 py-0.5 text-xs font-medium text-[var(--color-brand-300)]">
                    Most Popular
                  </span>
                </div>
                <p className="mt-1 text-sm text-[var(--color-text-tertiary)]">For active interview loops</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold">$19</span>
                  <span className="text-sm text-[var(--color-text-tertiary)]">/month</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-[var(--color-text-primary)]">
                  {[
                    "Unlimited mock interviews",
                    "System Design, DSA, Behavioral & HR",
                    "Real-time cognitive audio analytics",
                    "Interactive System Design Canvas",
                    "JD-calibrated multi-agent debates",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[var(--color-brand-400)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={ROUTES.REGISTER}
                className="mt-8 block w-full rounded-xl bg-[var(--color-brand-500)] py-3 text-center text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
              >
                Upgrade to Pro
              </Link>
            </div>

            {/* Campus */}
            <div className="surface-card rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold">Campus</h3>
                <p className="mt-1 text-sm text-[var(--color-text-tertiary)]">For universities &amp; cohorts</p>
                <div className="mt-6 flex items-baseline gap-1">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold">Custom</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-[var(--color-text-secondary)]">
                  {[
                    "Everything in Pro",
                    "Cohort Skill Passport analytics",
                    "Faculty & placement admin portal",
                    "Bulk student onboarding",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 shrink-0 text-[var(--color-accent-400)]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={ROUTES.PRICING}
                className="mt-8 block w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] py-3 text-center text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-3)]"
              >
                Compare plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FINAL CTA
          ════════════════════════════════════════════ */}
      <section className="py-24 border-t border-[var(--color-border-subtle)]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="border-gradient rounded-3xl bg-[var(--color-surface-1)] px-8 py-16 text-center shadow-[var(--shadow-lg)] relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--color-brand-500)]/10 via-transparent to-[var(--color-accent-500)]/10" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--color-accent-400)]" />
                Ready in under 60 seconds
              </div>
              <h2 className="mt-5 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)] sm:text-5xl">
                Walk into your next loop already battle-tested.
              </h2>
              <p className="mt-4 text-base text-[var(--color-text-secondary)]">
                Create your candidate workspace, run a live audio diagnostic round, and see exactly where you stand.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <Link
                  href={ROUTES.REGISTER}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-7 py-3.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
                >
                  Create free account
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={ROUTES.LOGIN}
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] px-7 py-3.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-3)]"
                >
                  Sign in to studio
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
