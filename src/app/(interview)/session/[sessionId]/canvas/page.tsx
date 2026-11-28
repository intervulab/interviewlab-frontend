"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Cpu, Database, Globe, Layers, Radio, Server, Shield, Workflow } from "lucide-react";
import { ROUTES } from "@/lib/constants";

const paletteNodes = [
  { icon: Server, name: "App Server" },
  { icon: Database, name: "Primary Database" },
  { icon: Layers, name: "Load Balancer" },
  { icon: Cpu, name: "Redis Cache" },
  { icon: Radio, name: "Message Queue" },
  { icon: Globe, name: "Edge CDN" },
  { icon: Shield, name: "Auth Gateway" },
  { icon: Workflow, name: "API Gateway" },
];

export default function CanvasPage() {
  const params = useParams();
  const sessionId = (params?.sessionId as string) || "demo";

  return (
    <div className="flex h-full flex-col bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/85 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.INTERVIEW_SESSION(sessionId)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to interview
          </Link>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
            <Workflow className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
            Component 2 · System Design Canvas
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-2)]"
          >
            Clear canvas
          </button>
          <button
            type="button"
            className="rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-4 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] transition-all hover:brightness-110"
          >
            Sync topology
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Component Palette */}
        <aside className="hidden md:block w-60 border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/45 p-4 overflow-y-auto">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Primitives
          </h3>
          <div className="mt-4 space-y-2">
            {paletteNodes.map((comp) => {
              const Icon = comp.icon;
              return (
                <div
                  key={comp.name}
                  draggable
                  className="flex cursor-grab items-center gap-2.5 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] p-2.5 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-cyan-400)]/50 active:cursor-grabbing"
                >
                  <Icon className="h-4 w-4 text-[var(--color-cyan-400)]" />
                  <span>{comp.name}</span>
                </div>
              );
            })}
          </div>
        </aside>

        {/* Canvas Mount Area */}
        <main className="studio-grid-bg flex flex-1 items-center justify-center p-6">
          <div className="border-gradient max-w-md rounded-2xl bg-[var(--color-surface-1)]/95 p-8 text-center shadow-[var(--shadow-lg)]">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/15 text-[var(--color-cyan-400)]">
              <Workflow className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-xl font-bold">
              System Design Workspace
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Component 2 (Interactive Multimodal Whiteboard) mounts here to stream node &amp; edge topology over WebSocket.
            </p>
          </div>
        </main>

        {/* AI Critique Rail */}
        <aside className="hidden lg:block w-72 border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/45 p-5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Architecture Feedback
          </h3>
          <div className="mt-4 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/70 p-4">
            <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
              Drag components onto the canvas and connect services. AI agents will highlight single points of failure and throughput bottlenecks in real time.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
