"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ChevronDown, ArrowRight, ShieldCheck, Lock, Zap } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { MarketingNavbar } from "@/components/layout/marketing-navbar";
import { MarketingFooter } from "@/components/layout/marketing-footer";
import { TiltCard3D } from "@/components/shared/tilt-card-3d";
import { cn } from "@/lib/utils";

const plans = {
  monthly: [
    {
      name: "Starter",
      price: "Free",
      period: "",
      tagline: "For establishing your interview baseline",
      features: [
        "3 mock interviews per month",
        "Core feedback & scoring",
        "Resume upload & parsing",
        "Behavioral track access",
      ],
      highlight: false,
      cta: "Get started free",
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo",
      tagline: "For active technical & system design prep",
      features: [
        "Unlimited mock interviews",
        "System Design, DSA, Behavioral & HR",
        "Real-time cognitive audio analytics",
        "Interactive System Design Canvas",
        "JD-calibrated multi-agent debates",
        "Priority evaluation pipeline",
      ],
      highlight: true,
      cta: "Start Pro prep",
    },
    {
      name: "Campus",
      price: "Custom",
      period: "",
      tagline: "For placement cells & engineering cohorts",
      features: [
        "Everything in Pro",
        "Cohort analytics dashboard",
        "Faculty & mentor admin panel",
        "Bulk student onboarding",
        "Custom rubric question banks",
        "Dedicated onboarding support",
      ],
      highlight: false,
      cta: "Contact team",
    },
  ],
  annual: [
    {
      name: "Starter",
      price: "Free",
      period: "",
      tagline: "For establishing your interview baseline",
      features: [
        "3 mock interviews per month",
        "Core feedback & scoring",
        "Resume upload & parsing",
        "Behavioral track access",
      ],
      highlight: false,
      cta: "Get started free",
    },
    {
      name: "Pro",
      price: "$15",
      period: "/mo",
      tagline: "Billed annually ($180/year)",
      features: [
        "Unlimited mock interviews",
        "System Design, DSA, Behavioral & HR",
        "Real-time cognitive audio analytics",
        "Interactive System Design Canvas",
        "JD-calibrated multi-agent debates",
        "Priority evaluation pipeline",
      ],
      highlight: true,
      cta: "Start Pro annual",
    },
    {
      name: "Campus",
      price: "Custom",
      period: "",
      tagline: "For placement cells & engineering cohorts",
      features: [
        "Everything in Pro",
        "Cohort analytics dashboard",
        "Faculty & mentor admin portal",
        "Bulk student onboarding",
        "Custom rubric question banks",
        "Dedicated onboarding support",
      ],
      highlight: false,
      cta: "Contact team",
    },
  ],
};

const faqs = [
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes. You can cancel your Pro subscription anytime from your account settings. Your access continues until the end of the current billing period.",
  },
  {
    q: "What interview types are supported?",
    a: "InterviewLab supports Behavioral, Technical (DSA), System Design (with interactive whiteboard canvas), and HR rounds. Each track runs tailored multi-agent rubrics.",
  },
  {
    q: "Is my audio and transcript data secure?",
    a: "Yes. Audio streams and transcripts are encrypted in transit and at rest, and are only used to compute your session feedback and Skill Passport.",
  },
  {
    q: "How does the Campus plan work?",
    a: "Campus plans are tailored for universities, bootcamps, and placement cells with cohort-wide Skill Passport tracking, bulk onboarding, and faculty dashboards.",
  },
];

export default function PricingPage() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const currentPlans = plans[billing];

  return (
    <div className="relative min-h-dvh bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      <MarketingNavbar />

      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="studio-grid-bg absolute inset-0 opacity-65" />
        <div className="absolute left-1/2 top-[-160px] h-[500px] w-[860px] -translate-x-1/2 rounded-full bg-[var(--color-brand-500)] opacity-[0.17] blur-[140px]" />
        <div className="absolute right-[-100px] top-[35%] h-[380px] w-[380px] rounded-full bg-[var(--color-cyan-400)] opacity-[0.12] blur-[130px]" />
      </div>

      <main className="mx-auto max-w-7xl px-6 pt-32 pb-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-brand-400)]">
            Pricing
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-6xl">
            Simple, transparent pricing.
          </h1>
          <p className="mt-4 text-base text-[var(--color-text-secondary)]">
            Start free and upgrade whenever you need unlimited multi-agent loops and full audio telemetry.
          </p>

          {/* Billing Toggle */}
          <div className="mt-9 inline-flex items-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-1">
            <button
              type="button"
              onClick={() => setBilling("monthly")}
              className={cn(
                "rounded-lg px-5 py-2 text-xs font-medium transition-colors",
                billing === "monthly"
                  ? "bg-[var(--color-brand-500)] text-white shadow-sm"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-5 py-2 text-xs font-medium transition-colors",
                billing === "annual"
                  ? "bg-[var(--color-brand-500)] text-white shadow-sm"
                  : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              )}
            >
              Annual
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.5 font-mono text-[10px]",
                  billing === "annual"
                    ? "bg-white/20 text-white"
                    : "bg-[var(--color-accent-500)]/15 text-[var(--color-accent-400)]"
                )}
              >
                -21%
              </span>
            </button>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {currentPlans.map((plan) => (
            <TiltCard3D
              key={plan.name}
              tiltStrength={5}
              glareColor={
                plan.highlight
                  ? "oklch(0.72 0.22 268 / 0.28)"
                  : "oklch(0.82 0.17 202 / 0.18)"
              }
              className={cn(
                "p-8 h-full transition-all",
                plan.highlight
                  ? "border-gradient bg-[var(--color-surface-1)] shadow-[var(--shadow-lg)]"
                  : "surface-card"
              )}
            >
              <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h2
                    className={cn(
                      "font-[family-name:var(--font-display)] text-xl font-semibold",
                      plan.highlight && "text-[var(--color-brand-300)]"
                    )}
                  >
                    {plan.name}
                  </h2>
                  {plan.highlight && (
                    <span className="rounded-full border border-[var(--color-brand-500)]/30 bg-[var(--color-brand-500)]/15 px-2.5 py-0.5 text-xs font-medium text-[var(--color-brand-300)]">
                      Most Popular
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm text-[var(--color-text-tertiary)]">{plan.tagline}</p>

                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-sm text-[var(--color-text-tertiary)]">{plan.period}</span>
                  )}
                </div>

                <ul className="mt-8 space-y-3 text-sm text-[var(--color-text-secondary)]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.highlight
                            ? "text-[var(--color-brand-400)]"
                            : "text-[var(--color-accent-400)]"
                        )}
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={ROUTES.REGISTER}
                className={cn(
                  "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-colors",
                  plan.highlight
                    ? "bg-[var(--color-brand-500)] text-white shadow-[var(--shadow-glow)] hover:bg-[var(--color-brand-600)]"
                    : "border border-[var(--color-border-default)] bg-[var(--color-surface-2)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-3)]"
                )}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </Link>
              </div>
            </TiltCard3D>
          ))}
        </div>

        {/* Enterprise & Capability Matrix */}
        <section className="mt-20">
          <div className="surface-card rounded-2xl overflow-hidden">
            <div className="border-b border-[var(--color-border-subtle)] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold">
                  Platform Capability Matrix
                </h2>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  Compare individual preparation vs. Campus &amp; Enterprise cohort deployments.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-[var(--color-text-tertiary)]">
                <span className="inline-flex items-center gap-1 text-[var(--color-accent-400)]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  SOC2-Aligned
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--color-cyan-400)]">
                  <Lock className="h-3.5 w-3.5" />
                  Zero Model Training on Audio
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--color-brand-300)]">
                  <Zap className="h-3.5 w-3.5" />
                  &lt;180ms WS SLA
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/50 text-[var(--color-text-tertiary)] font-mono uppercase">
                    <th className="px-6 py-3.5">Capability</th>
                    <th className="px-6 py-3.5">Starter</th>
                    <th className="px-6 py-3.5 text-[var(--color-brand-300)]">Pro</th>
                    <th className="px-6 py-3.5 text-[var(--color-cyan-400)]">Campus / Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-subtle)]">
                  {[
                    ["Monthly Mock Loops", "3 / month", "Unlimited", "Unlimited + Seat Pools"],
                    ["LangGraph Multi-Agent Debate", "Basic", "Full 3-Agent Loop", "Custom Company Rubrics"],
                    ["16kHz Cognitive Audio Telemetry", "Summary", "Real-Time HUD + MFCC", "Cohort + Individual Trends"],
                    ["Component 2 Design Canvas", "Read-only", "Interactive + SPOF Audit", "Shared Faculty Review"],
                    ["8D Skill Passport", "Baseline", "Verified Shareable Link", "Placement Admin Export"],
                  ].map(([feature, starter, pro, campus]) => (
                    <tr key={feature} className="hover:bg-[var(--color-surface-2)]/30 transition-colors">
                      <td className="px-6 py-3.5 font-medium text-[var(--color-text-primary)]">{feature}</td>
                      <td className="px-6 py-3.5 text-[var(--color-text-tertiary)]">{starter}</td>
                      <td className="px-6 py-3.5 text-[var(--color-text-primary)] font-medium">{pro}</td>
                      <td className="px-6 py-3.5 text-[var(--color-cyan-400)] font-medium">{campus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto mt-24 max-w-3xl">
          <div className="text-center mb-10">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-[var(--color-accent-400)]">
              FAQ
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={faq.q}
                  className="surface-card rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-medium text-[var(--color-text-primary)]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 shrink-0 text-[var(--color-text-tertiary)] transition-transform duration-200",
                        isOpen && "rotate-180 text-[var(--color-brand-400)]"
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[var(--color-border-subtle)] px-6 py-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
