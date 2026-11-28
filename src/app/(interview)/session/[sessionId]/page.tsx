"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Brain,
  Mic,
  MicOff,
  PhoneOff,
  Radio,
  Send,
  Sparkles,
  Swords,
  Workflow,
} from "lucide-react";
import { AIAvatar } from "@/components/interview/ai-avatar";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { FreezeRecoveryCue } from "@/components/interview/freeze-recovery-cue";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { useAudioStore } from "@/features/audio/stores/audio-store";
import { getSessionBlueprint } from "@/features/interview/data/demo-telemetry";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function InterviewSessionPage() {
  const params = useParams();
  const sessionId = (params?.sessionId as string) || "demo";
  const blueprint = getSessionBlueprint(sessionId);

  const [elapsed, setElapsed] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { isMuted, toggleMute } = useAudioStore();
  const [showFreezeCue, setShowFreezeCue] = useState(false);
  const [roundIndex, setRoundIndex] = useState(2);
  const [activeAgent, setActiveAgent] = useState<
    "Principal Interviewer" | "Devil's Advocate" | "Rubric Grader"
  >("Devil's Advocate");
  const [draftAnswer, setDraftAnswer] = useState("");
  const [currentPrompt, setCurrentPrompt] = useState(blueprint.currentPrompt);
  const [canvasBadge, setCanvasBadge] = useState<string | null>(null);

  const [metrics, setMetrics] = useState({
    wpm: 142,
    fillerWordPercent: 1.4,
    hesitationScore: 12,
    confidenceScore: 88,
  });

  const [audioLevel, setAudioLevel] = useState<Float32Array>(() => {
    const arr = new Float32Array(32);
    for (let i = 0; i < 32; i += 1) {
      arr[i] = 0.25 + Math.abs(Math.sin(i * 0.5)) * 0.5;
    }
    return arr;
  });

  const [transcript, setTranscript] = useState(blueprint.initialTranscript);

  const timersRef = useRef<number[]>([]);
  const msgSeqRef = useRef(10);

  useEffect(() => {
    let cancelled = false;
    const syncFromStorage = () => {
      if (cancelled) return;
      try {
        const saved = sessionStorage.getItem(`interviewlab:canvas:${sessionId}`);
        if (saved) {
          const parsed = JSON.parse(saved) as { nodes?: unknown[]; edges?: unknown[] };
          if (Array.isArray(parsed.nodes) && Array.isArray(parsed.edges)) {
            setCanvasBadge(`${parsed.nodes.length}n · ${parsed.edges.length}e`);
          }
        }
      } catch {
        // Ignore storage access errors
      }
    };
    const initTimer = window.setTimeout(syncFromStorage, 0);

    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "INTERVIEWLAB_CANVAS_SYNC" && event.data?.sessionId === sessionId) {
        const nCount = Array.isArray(event.data.nodes) ? event.data.nodes.length : 0;
        const eCount = Array.isArray(event.data.edges) ? event.data.edges.length : 0;
        setCanvasBadge(`${nCount}n · ${eCount}e`);
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      cancelled = true;
      window.clearTimeout(initTimer);
      window.removeEventListener("message", onMessage);
    };
  }, [sessionId]);

  useEffect(() => {
    const timer = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isMuted) return;
    let phase = 0;
    const waveTimer = window.setInterval(() => {
      phase += 0.35;
      const next = new Float32Array(32);
      for (let i = 0; i < 32; i += 1) {
        const base = isSpeaking ? 0.42 : 0.22;
        next[i] = Math.min(0.95, base + Math.abs(Math.sin(i * 0.45 + phase)) * 0.52);
      }
      setAudioLevel(next);
    }, 180);
    return () => window.clearInterval(waveTimer);
  }, [isMuted, isSpeaking]);

  useEffect(() => {
    const activeTimers = timersRef.current;
    return () => {
      activeTimers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  function submitCandidateResponse(textToSubmit: string) {
    const clean = textToSubmit.trim();
    if (!clean) return;

    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];

    msgSeqRef.current += 1;
    const candId = `cand-${msgSeqRef.current}`;

    setDraftAnswer("");
    setShowFreezeCue(false);
    setTranscript((prev) => [
      ...prev,
      {
        id: candId,
        speaker: "candidate",
        text: clean,
        isFinal: true,
      },
    ]);

    setIsSpeaking(false);
    setIsProcessing(true);
    setActiveAgent("Rubric Grader");

    const wordCount = clean.split(/\s+/).length;
    setMetrics((prev) => ({
      wpm: Math.min(162, Math.max(118, 128 + (wordCount % 26))),
      fillerWordPercent: Number(Math.max(0.4, prev.fillerWordPercent - 0.2).toFixed(1)),
      hesitationScore: Math.max(6, prev.hesitationScore - 2),
      confidenceScore: Math.min(96, prev.confidenceScore + 2),
    }));

    const t1 = window.setTimeout(() => {
      setIsProcessing(false);
      setIsSpeaking(true);
      setActiveAgent("Devil's Advocate");
      const nextPrompt = blueprint.followups[(roundIndex - 1) % blueprint.followups.length];
      setCurrentPrompt(nextPrompt);
      setRoundIndex((r) => Math.min(5, r + 1));
      msgSeqRef.current += 1;
      const aiId = `ai-${msgSeqRef.current}`;
      setTranscript((prev) => [
        ...prev,
        {
          id: aiId,
          speaker: "ai",
          text: nextPrompt,
          isFinal: true,
        },
      ]);

      const t2 = window.setTimeout(() => {
        setIsSpeaking(false);
        setActiveAgent("Principal Interviewer");
      }, 2200);
      timersRef.current.push(t2);
    }, 850);

    timersRef.current.push(t1);
  }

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
          <div className="min-w-0">
            <span className="block truncate font-[family-name:var(--font-display)] text-sm font-semibold">
              {blueprint.trackLabel} · {sessionId}
            </span>
            <span className="hidden md:block font-mono text-[10px] text-[var(--color-text-tertiary)]">
              Round {roundIndex} / 5 · WS 24ms · 16kHz PCM
            </span>
          </div>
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
          <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--color-magenta-400)]/30 bg-[var(--color-magenta-500)]/10 px-2.5 py-1 text-[var(--color-magenta-400)]">
            <Swords className="h-3 w-3" />
            {activeAgent}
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
            {canvasBadge && (
              <span className="rounded bg-[var(--color-cyan-500)]/15 px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-cyan-400)]">
                {canvasBadge}
              </span>
            )}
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
      <div className="relative z-10 flex flex-1 flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        {/* Left: AI Stage & Audio Controls */}
        <div className="flex lg:flex-1 flex-col items-center justify-center lg:overflow-y-auto px-6 py-6 lg:px-10 gap-5 shrink-0">
          <AIAvatar isSpeaking={isSpeaking} isProcessing={isProcessing} />

          <div className="w-full max-w-2xl text-center space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-brand-500)]/25 bg-[var(--color-brand-500)]/10 px-3 py-1 font-mono text-[11px] font-medium text-[var(--color-brand-300)]">
              <Sparkles className="h-3 w-3" />
              <span>
                {isSpeaking
                  ? `${activeAgent} speaking…`
                  : isProcessing
                    ? "LangGraph panel evaluating answer…"
                    : "Listening for candidate response"}
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold leading-snug text-[var(--color-text-primary)]">
              &ldquo;{currentPrompt}&rdquo;
            </h2>
          </div>

          <div className="flex flex-col items-center gap-4 w-full max-w-lg">
            <div className="flex items-center gap-4">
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
            </div>

            <div className="w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/80 p-3 flex items-center justify-center">
              <AudioWaveform isListening={!isMuted} audioData={audioLevel} barCount={32} />
            </div>

            {/* Interactive Text / Demo Turn Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submitCandidateResponse(draftAnswer);
              }}
              className="flex w-full items-center gap-2"
            >
              <input
                type="text"
                value={draftAnswer}
                onChange={(e) => setDraftAnswer(e.target.value)}
                placeholder="Type an answer or speak into mic to test multi-agent follow-ups…"
                className="h-10 flex-1 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 text-xs text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-cyan-400)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send response"
                className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-3.5 text-xs font-semibold text-white hover:brightness-110 transition-all"
              >
                <Send className="h-3.5 w-3.5" />
                Send
              </button>
            </form>

            {/* Studio Simulation Controls */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => submitCandidateResponse(blueprint.sampleAnswer)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-cyan-400)]/30 bg-[var(--color-cyan-500)]/10 px-3 py-1.5 text-[11px] font-medium text-[var(--color-cyan-400)] hover:bg-[var(--color-cyan-500)]/20"
              >
                <Brain className="h-3 w-3" />
                Simulate Candidate Answer
              </button>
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
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
                Cognitive Speech Telemetry
              </h3>
              <span className="font-mono text-[10px] text-[var(--color-accent-400)]">
                C5 LIVE
              </span>
            </div>
            <SpeechMetricsHud
              wpm={metrics.wpm}
              fillerWordPercent={metrics.fillerWordPercent}
              hesitationScore={metrics.hesitationScore}
              confidenceScore={metrics.confidenceScore}
            />
          </div>

          <div className="lg:flex-1 lg:overflow-hidden p-5 min-h-[340px]">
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
