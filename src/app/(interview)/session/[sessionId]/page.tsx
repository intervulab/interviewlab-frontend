"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Sparkles,
  Workflow,
} from "lucide-react";
import { AIAvatar } from "@/components/interview/ai-avatar";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { FreezeRecoveryCue } from "@/components/interview/freeze-recovery-cue";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAudioStore } from "@/features/audio/stores/audio-store";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function InterviewSessionPage() {
  const params = useParams();
  const sessionId = (params?.sessionId as string) || "demo";
  const [elapsed, setElapsed] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { isMuted, toggleMute } = useAudioStore();
  const [showFreezeCue, setShowFreezeCue] = useState(false);
  const [audioLevel] = useState<Float32Array>(() => {
    const arr = new Float32Array(32);
    for (let i = 0; i < 32; i += 1) {
      arr[i] = 0.25 + Math.abs(Math.sin(i * 0.5)) * 0.5;
    }
    return arr;
  });

  const [transcript] = useState([
    {
      id: "1",
      speaker: "ai" as const,
      text: "System initialized. Walk me through how you would design a distributed rate limiter across edge regions.",
      isFinal: true,
    },
    {
      id: "2",
      speaker: "candidate" as const,
      text: "I would use a token bucket algorithm backed by Redis with atomic Lua scripts...",
      isFinal: true,
    },
    {
      id: "3",
      speaker: "ai" as const,
      text: "Acknowledged. How do you handle split-brain behavior during a network partition?",
      isFinal: true,
    },
  ]);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      {/* Ambient Stage Glow */}
      <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
        <div className="studio-grid-bg absolute inset-0 opacity-45" />
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[var(--color-brand-500)] opacity-[0.14] blur-[140px]" />
        <div className="absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[var(--color-cyan-400)] opacity-[0.10] blur-[140px]" />
      </div>

      {/* Top Studio Bar */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/85 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href={ROUTES.DASHBOARD}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit
          </Link>
          <span className="h-4 w-px bg-[var(--color-border-subtle)]" />
          <span className="truncate font-[family-name:var(--font-display)] text-sm font-semibold">
            Studio Session · {sessionId}
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
              !isMuted
                ? "border-[var(--color-accent-400)]/35 bg-[var(--color-accent-500)]/12 text-[var(--color-accent-400)]"
                : "border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] text-[var(--color-text-tertiary)]"
            )}
          >
            <Radio className="h-3 w-3" />
            {!isMuted ? "MIC ACTIVE" : "MIC MUTED"}
          </span>
          <span className="hidden sm:inline-flex items-center rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-2.5 py-1 text-[var(--color-text-secondary)] tabular-nums">
            {formatTime(elapsed)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={ROUTES.INTERVIEW_CANVAS(sessionId)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:border-[var(--color-cyan-400)]/50 hover:bg-[var(--color-surface-2)]"
          >
            <Workflow className="h-3.5 w-3.5 text-[var(--color-cyan-400)]" />
            <span className="hidden sm:inline">System Design Canvas</span>
          </Link>
          <Link
            href={ROUTES.INTERVIEW_REPORT(sessionId)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-danger-500)]/15 border border-[var(--color-danger-500)]/30 px-3.5 py-2 text-xs font-semibold text-[var(--color-danger-400)] transition-colors hover:bg-[var(--color-danger-500)] hover:text-white"
          >
            <PhoneOff className="h-3.5 w-3.5" />
            End &amp; Report
          </Link>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="relative z-10 flex flex-1 flex-col lg:flex-row overflow-hidden">
        {/* Left: AI Stage & Audio Controls */}
        <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-8 lg:px-10 gap-6">
          <AIAvatar isSpeaking={isSpeaking} isProcessing={isProcessing} />

          <div className="w-full max-w-2xl text-center space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-brand-500)]/25 bg-[var(--color-brand-500)]/10 px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-brand-300)]">
              <Sparkles className="h-3 w-3" />
              <span>
                {isSpeaking
                  ? "AI Interviewer speaking…"
                  : isProcessing
                    ? "Evaluating answer…"
                    : "Listening for candidate response"}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold leading-snug text-[var(--color-text-primary)]">
              &ldquo;How do you handle split-brain behavior during a network partition?&rdquo;
            </h2>
          </div>

          <div className="flex flex-col items-center gap-4 w-full max-w-md">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute microphone" : "Mute microphone"}
              className={cn(
                "flex h-16 w-16 items-center justify-center rounded-2xl border transition-all",
                isMuted
                  ? "border-[var(--color-border-strong)] bg-[var(--color-surface-2)] text-[var(--color-text-secondary)]"
                  : "border-[var(--color-cyan-400)]/50 bg-gradient-to-br from-[var(--color-brand-500)] to-[var(--color-cyan-500)] text-white shadow-[0_6px_24px_oklch(0.62_0.25_268_/_0.42)] animate-mic-pulse"
              )}
            >
              {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
            </button>

            <div className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/80 p-3 flex items-center justify-center">
              <AudioWaveform isListening={!isMuted} audioData={audioLevel} barCount={32} />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsSpeaking((v) => !v)}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Toggle AI Speaking
              </button>
              <button
                type="button"
                onClick={() => setIsProcessing((v) => !v)}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Toggle Processing
              </button>
              <button
                type="button"
                onClick={() => setShowFreezeCue((v) => !v)}
                className="rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1.5 text-[11px] font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
              >
                Toggle Freeze Cue
              </button>
            </div>
          </div>
        </div>

        {/* Right: Telemetry HUD + Live Transcript */}
        <aside className="flex w-full lg:w-[390px] xl:w-[420px] shrink-0 flex-col border-t lg:border-t-0 lg:border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/50 backdrop-blur-xl">
          <div className="border-b border-[var(--color-border-subtle)] p-5">
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Cognitive Speech Telemetry
            </h3>
            <SpeechMetricsHud
              wpm={142}
              fillerWordPercent={1.4}
              hesitationScore={12}
              confidenceScore={88}
            />
          </div>

          <div className="flex-1 overflow-hidden p-5 min-h-[260px]">
            <TranscriptPanel entries={transcript} />
          </div>
        </aside>
      </div>

      <FreezeRecoveryCue
        isActive={showFreezeCue}
        onActionClick={() => setShowFreezeCue(false)}
      />
    </div>
  );
}
