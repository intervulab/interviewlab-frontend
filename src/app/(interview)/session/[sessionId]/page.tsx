"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  Loader2,
  Mic,
  MicOff,
  Radio,
  Send,
  Sparkles,
  Square,
  Wifi,
  WifiOff,
  Workflow,
} from "lucide-react";
import { AIAvatar } from "@/components/interview/ai-avatar";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { TranscriptPanel } from "@/components/interview/transcript-panel";
import { SpeechMetricsHud } from "@/components/interview/speech-metrics-hud";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getSession, submitAnswer, generateReport } from "@/features/backend/api";
import type { InterviewQuestionDto, InterviewSessionDto } from "@/features/backend/types";
import { ROUTES } from "@/lib/constants";
import { ApiClientError } from "@/lib/api-client";
import type { RealTimeMetrics } from "@/types/api.types";
import { useLiveAudioAnalytics } from "@/features/realtime/hooks/useLiveAudioAnalytics";
import { useSpeechRecognition } from "@/features/audio/hooks/useSpeechRecognition";
import { useDebounce } from "@/hooks/useDebounce";
import { cn } from "@/lib/utils";

function firstUnanswered(questions: InterviewQuestionDto[]) {
  return questions.find((q) => !q.answer) ?? null;
}

export default function InterviewSessionPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.sessionId as string;

  const [session, setSession] = useState<InterviewSessionDto | null>(null);
  const [activeQuestion, setActiveQuestion] = useState<InterviewQuestionDto | null>(null);
  const [answerText, setAnswerText] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [ending, setEnding] = useState(false);
  const [metrics, setMetrics] = useState({
    wpm: 0,
    fillerPct: 0,
    hesitation: 0,
    confidence: 0,
  });
  const [transcript, setTranscript] = useState<
    Array<{ id: string; speaker: "ai" | "candidate"; text: string; isFinal: boolean }>
  >([]);

  const mediaRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const pendingAudioRef = useRef<{ blob: Blob; durationSeconds: number } | null>(null);
  const [recording, setRecording] = useState(false);
  const recordStartRef = useRef<number | null>(null);
  const typedBeforeRecordRef = useRef("");

  const releaseMediaStream = useCallback(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (mediaRef.current && mediaRef.current.state !== "inactive") {
        try {
          mediaRef.current.stop();
        } catch {
          /* ignore */
        }
      }
      releaseMediaStream();
    };
  }, [releaseMediaStream]);

  const {
    metrics: liveMetrics,
    wsState,
    liveActive,
    startLiveAnalytics,
    stopLiveAnalytics,
    pushTranscriptDraft,
    pushTranscriptFinal,
  } = useLiveAudioAnalytics(sessionId);

  const speech = useSpeechRecognition();

  const debouncedAnswer = useDebounce(answerText, 450);
  const debouncedVoice = useDebounce(speech.combinedTranscript, 450);

  const loadSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getSession(sessionId);
      setSession(data);
      const next = firstUnanswered(data.questions);
      setActiveQuestion(next);
      const entries = data.questions.flatMap((q) => {
        const list: Array<{
          id: string;
          speaker: "ai" | "candidate";
          text: string;
          isFinal: boolean;
        }> = [
          {
            id: `q-${q.id}`,
            speaker: "ai",
            text: q.questionText,
            isFinal: true,
          },
        ];
        if (q.answer?.transcriptText) {
          list.push({
            id: `a-${q.id}`,
            speaker: "candidate",
            text: q.answer.transcriptText,
            isFinal: true,
          });
        } else if (q.answer?.audioFileUrl) {
          list.push({
            id: `a-${q.id}`,
            speaker: "candidate",
            text: "Voice answer (submitted)",
            isFinal: true,
          });
        }
        return list;
      });
      setTranscript(entries);
      if (next) {
        setTranscript((prev) => {
          if (prev.some((e) => e.id === `q-${next.id}`)) return prev;
          return [
            ...prev,
            { id: `q-${next.id}`, speaker: "ai", text: next.questionText, isFinal: true },
          ];
        });
      }
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Failed to load session");
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useEffect(() => {
    let active = true;
    (async () => {
      if (!active) return;
      await loadSession();
    })();
    return () => {
      active = false;
    };
  }, [loadSession]);

  useEffect(() => {
    if (!recording) return;
    const merged = [typedBeforeRecordRef.current, speech.combinedTranscript]
      .filter(Boolean)
      .join(" ")
      .trim();
    if (merged) setAnswerText(merged);
  }, [recording, speech.combinedTranscript]);

  useEffect(() => {
    const draft = [debouncedAnswer, debouncedVoice].filter(Boolean).join(" ").trim();
    if (draft) {
      pushTranscriptDraft(draft);
    }
  }, [debouncedAnswer, debouncedVoice, pushTranscriptDraft]);

  const displayMetrics = useMemo(() => {
    if (!liveMetrics) return metrics;
    return {
      wpm: liveMetrics.currentWPM ?? metrics.wpm,
      fillerPct: liveMetrics.fillerWords ?? metrics.fillerPct,
      hesitation: liveMetrics.hesitationSpikes ?? metrics.hesitation,
      confidence:
        Math.round((liveMetrics.volumeLevel ?? 0) * 100) || metrics.confidence,
    };
  }, [liveMetrics, metrics]);

  const applyMetrics = (rt?: RealTimeMetrics, raw?: Record<string, unknown>) => {
    const m = raw || {};
    setMetrics({
      wpm: rt?.currentWPM ?? (m.averageWPM as number) ?? (m.speechPaceWpm as number) ?? 0,
      fillerPct: (m.fillerWordPercentage as number) ?? rt?.fillerWords ?? 0,
      hesitation: rt?.hesitationSpikes ?? (m.hesitationCount as number) ?? 0,
      confidence: (m.confidenceScore as number) ?? (m.clarityScore as number) ?? 0,
    });
  };

  function finalizeRecordingChunks(): Blob | undefined {
    if (!chunksRef.current.length) return undefined;
    return new Blob(chunksRef.current, { type: "audio/webm" });
  }

  function stashPendingRecording() {
    const blob = finalizeRecordingChunks();
    if (!blob || blob.size === 0) {
      pendingAudioRef.current = null;
      return;
    }
    const durationSeconds =
      recordStartRef.current != null
        ? (Date.now() - recordStartRef.current) / 1000
        : 0;
    pendingAudioRef.current = { blob, durationSeconds };
  }

  function buildTranscriptPayload() {
    return [
      answerText.trim(),
      speech.combinedTranscript.trim(),
      speech.finalTranscript.trim(),
    ]
      .filter(Boolean)
      .join(" ")
      .trim();
  }

  async function toggleRecording() {
    if (recording && mediaRef.current) {
      const rec = mediaRef.current;
      if (rec.state !== "inactive") {
        await new Promise<void>((resolve) => {
          rec.onstop = () => resolve();
          rec.stop();
        });
      }
      releaseMediaStream();
      speech.stopListening();
      await new Promise((r) => setTimeout(r, 350));
      stashPendingRecording();
      setRecording(false);
      const mergedStop = buildTranscriptPayload();
      if (mergedStop) setAnswerText(mergedStop);
      return;
    }
    try {
      if (liveActive) {
        stopLiveAnalytics();
      }
      typedBeforeRecordRef.current = answerText.trim();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];
      pendingAudioRef.current = null;
      speech.resetTranscript();
      const recorder = new MediaRecorder(stream);
      mediaRef.current = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorder.start(250);
      recordStartRef.current = Date.now();
      setRecording(true);
      const sttOk = speech.startListening();
      if (!sttOk && speech.supported) {
        setError("Live captions unavailable — type your answer or check mic access.");
      }
    } catch {
      releaseMediaStream();
      setError("Microphone permission denied");
    }
  }

  function appendCandidateTranscript(text: string, isFinal = true) {
    const trimmed = text.trim();
    if (!trimmed) return;
    pushTranscriptFinal(trimmed);
    setTranscript((prev) => [
      ...prev.filter((e) => e.id !== "voice-live"),
      {
        id: `a-${Date.now()}`,
        speaker: "candidate",
        text: trimmed,
        isFinal,
      },
    ]);
  }

  const transcriptForPanel = useMemo(() => {
    if (!recording) return transcript;
    const live = [answerText, speech.combinedTranscript].filter(Boolean).join(" ").trim();
    if (!live) return transcript;
    return [
      ...transcript,
      { id: "voice-live", speaker: "candidate" as const, text: live, isFinal: false },
    ];
  }, [transcript, recording, answerText, speech.combinedTranscript]);

  async function handleSubmit() {
    if (!activeQuestion) return;
    setSubmitting(true);
    setError(null);
    setFeedback(null);
    try {
      let audioBlob: Blob | undefined = pendingAudioRef.current?.blob;
      let durationSeconds: number | undefined = pendingAudioRef.current?.durationSeconds;

      if (mediaRef.current && mediaRef.current.state !== "inactive") {
        speech.stopListening();
        await new Promise<void>((resolve) => {
          const rec = mediaRef.current!;
          rec.onstop = () => resolve();
          rec.stop();
        });
        releaseMediaStream();
        setRecording(false);
        stashPendingRecording();
        audioBlob = pendingAudioRef.current?.blob;
        durationSeconds = pendingAudioRef.current?.durationSeconds;
      } else if (!audioBlob && chunksRef.current.length) {
        releaseMediaStream();
        stashPendingRecording();
        audioBlob = pendingAudioRef.current?.blob;
        durationSeconds = pendingAudioRef.current?.durationSeconds;
      }

      const mergedTranscript = buildTranscriptPayload();
      if (!mergedTranscript && !audioBlob) {
        setError("Type an answer or record audio before submitting.");
        return;
      }

      if (mergedTranscript) {
        pushTranscriptFinal(mergedTranscript);
      }

      const result = await submitAnswer(activeQuestion.id, {
        transcriptText: mergedTranscript || undefined,
        audioBlob,
        durationSeconds,
      });

      const savedText =
        result.answer?.transcriptText?.trim() || mergedTranscript || "";
      if (savedText) {
        appendCandidateTranscript(savedText);
      } else if (audioBlob) {
        const secs =
          durationSeconds != null ? ` (${Math.round(durationSeconds)}s)` : "";
        appendCandidateTranscript(`Voice answer recorded${secs}`);
      }

      applyMetrics(
        result.realTimeMetrics,
        result.answer?.audioAnalysis?.rawMetricsJson as Record<string, unknown> | undefined
      );

      const evalText = result.agent?.evaluation?.feedback;
      if (evalText) setFeedback(evalText);

      setAnswerText("");
      speech.resetTranscript();
      chunksRef.current = [];
      pendingAudioRef.current = null;

      if (result.agent?.session_complete) {
        await generateReport(sessionId);
        router.push(ROUTES.INTERVIEW_REPORT(sessionId));
        return;
      }

      if (result.agent?.next_question) {
        const refreshed = await getSession(sessionId);
        setSession(refreshed);
        const next = firstUnanswered(refreshed.questions);
        setActiveQuestion(next);
        if (next) {
          setTranscript((prev) => [
            ...prev,
            { id: `q-${next.id}`, speaker: "ai", text: next.questionText, isFinal: true },
          ]);
        }
      } else {
        await loadSession();
      }
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Submit failed");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleEnd() {
    setEnding(true);
    try {
      await generateReport(sessionId);
      router.push(ROUTES.INTERVIEW_REPORT(sessionId));
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Could not finalize report");
    } finally {
      setEnding(false);
    }
  }

  const questionText =
    activeQuestion?.questionText ?? "Session complete — generate your performance report.";

  const audioLevel = useMemo(() => {
    const arr = new Float32Array(32);
    for (let i = 0; i < 32; i += 1) {
      arr[i] = recording ? 0.22 + Math.abs(Math.sin(i * 0.7)) * 0.65 : 0.08;
    }
    return arr;
  }, [recording]);

  if (loading) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 text-sm text-[var(--color-text-secondary)]">
        <Loader2 className="h-5 w-5 animate-spin text-[var(--color-brand-400)]" />
        <span>Initializing interview studio…</span>
      </div>
    );
  }

  const wsConnected = wsState === "connected";

  return (
    <div className="flex h-full flex-col overflow-hidden bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      {/* ── STUDIO TOPBAR ── */}
      <header className="z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/80 px-5 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Exit
          </Link>
          {session?.targetRole && (
            <span className="hidden sm:inline-flex items-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] px-2.5 py-1 text-xs font-medium text-[var(--color-text-primary)]">
              {session.targetRole}
            </span>
          )}
        </div>

        {/* Live Connection & Microphone Status Pills */}
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px]",
              wsConnected
                ? "border-[var(--color-accent-500)]/30 bg-[var(--color-accent-500)]/12 text-[var(--color-accent-400)]"
                : "border-[var(--color-warning-500)]/30 bg-[var(--color-warning-500)]/12 text-[var(--color-warning-400)]"
            )}
          >
            {wsConnected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
            WS {wsState}
          </span>

          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px]",
              recording
                ? "border-[var(--color-danger-500)]/40 bg-[var(--color-danger-500)]/15 text-[var(--color-danger-400)]"
                : liveActive
                  ? "border-[var(--color-brand-500)]/40 bg-[var(--color-brand-500)]/15 text-[var(--color-brand-300)]"
                  : "border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-text-tertiary)]"
            )}
          >
            {recording ? (
              <>
                <Radio className="h-3 w-3 animate-pulse" />
                MIC REC
              </>
            ) : liveActive ? (
              <>
                <Activity className="h-3 w-3 animate-pulse" />
                LIVE METRICS
              </>
            ) : (
              <>
                <MicOff className="h-3 w-3" />
                MIC STANDBY
              </>
            )}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href={ROUTES.INTERVIEW_CANVAS(sessionId)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 py-2 text-xs font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-2)]"
          >
            <Workflow className="h-3.5 w-3.5 text-[var(--color-brand-400)]" />
            <span className="hidden sm:inline">System Design Canvas</span>
            <span className="sm:hidden">Canvas</span>
          </Link>
          <button
            type="button"
            onClick={handleEnd}
            disabled={ending}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-surface-2)] border border-[var(--color-border-default)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-3)] disabled:opacity-60"
          >
            {ending ? "Finalizing…" : "End & Report"}
          </button>
        </div>
      </header>

      {error && (
        <div
          role="alert"
          className="mx-5 mt-3 rounded-xl border border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/10 px-4 py-2.5 text-xs font-medium text-[var(--color-danger-400)]"
        >
          {error}
        </div>
      )}

      {/* ── STUDIO WORKSPACE ── */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">
        {/* Main Stage */}
        <div className="flex flex-1 flex-col items-center justify-between gap-6 p-5 sm:p-8 lg:overflow-y-auto">
          {/* Visual Video / Audio Simulation Frame */}
          <div className="studio-grid-bg relative flex w-full max-w-3xl flex-col items-center justify-center rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)]/80 px-6 py-8 text-center shadow-[var(--shadow-md)]">
            <AIAvatar isSpeaking={!activeQuestion} isProcessing={submitting} />

            <div className="mt-5 max-w-2xl space-y-3">
              <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[var(--color-text-primary)] sm:text-2xl">
                {questionText}
              </h2>

              {feedback && (
                <div className="inline-flex items-start gap-2 rounded-xl border border-[var(--color-brand-500)]/30 bg-[var(--color-brand-500)]/10 px-4 py-2.5 text-left text-xs leading-relaxed text-[var(--color-text-primary)]">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-brand-400)]" />
                  <span>{feedback}</span>
                </div>
              )}
            </div>
          </div>

          {/* Answer Composer + Controls */}
          <div className="w-full max-w-3xl space-y-4">
            {(recording || speech.listening) && (
              <div className="flex items-center justify-between text-xs font-mono text-[var(--color-accent-400)]">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[var(--color-accent-400)] animate-pulse" />
                  {speech.listening
                    ? "Live captions active (browser STT)"
                    : "Capturing audio…"}
                </span>
              </div>
            )}

            {speech.sttError && (
              <p className="text-xs text-[var(--color-warning-400)]">{speech.sttError}</p>
            )}

            <textarea
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder={
                speech.supported
                  ? "Speak while recording — live captions appear here — or type your response…"
                  : "Type your response (or record audio directly)…"
              }
              rows={4}
              className="w-full rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] p-4 text-sm leading-relaxed text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20 min-h-[112px]"
            />

            {/* Waveform & Control Dock */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-5 py-3.5">
              <div className="flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
                <AudioWaveform isListening={recording} audioData={audioLevel} barCount={24} />
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    if (liveActive) stopLiveAnalytics();
                    else
                      startLiveAnalytics().catch(() =>
                        setError("Could not start live audio metrics.")
                      );
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors",
                    liveActive
                      ? "border-[var(--color-brand-500)]/40 bg-[var(--color-brand-500)]/15 text-[var(--color-brand-300)]"
                      : "border-[var(--color-border-default)] bg-[var(--color-surface-0)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  <Activity className="h-3.5 w-3.5" />
                  {liveActive ? "Pause metrics" : "Live metrics"}
                </button>

                <button
                  type="button"
                  onClick={toggleRecording}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors",
                    recording
                      ? "bg-[var(--color-danger-500)] hover:bg-[var(--color-danger-600)] animate-mic-pulse"
                      : "bg-[var(--color-brand-500)] hover:bg-[var(--color-brand-600)]"
                  )}
                >
                  {recording ? (
                    <>
                      <Square className="h-3.5 w-3.5 fill-current" />
                      Stop recording
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" />
                      Record answer
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={submitting || !activeQuestion}
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent-600)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--color-accent-500)] disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      Submit answer
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Telemetry Rail */}
        <aside className="w-full lg:w-[360px] shrink-0 border-t lg:border-t-0 lg:border-l border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/60 p-5 flex flex-col gap-5 lg:overflow-hidden">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
              Real-Time Speech HUD
            </p>
            <SpeechMetricsHud
              wpm={displayMetrics.wpm}
              fillerWordPercent={displayMetrics.fillerPct}
              hesitationScore={Math.min(100, displayMetrics.hesitation * 10)}
              confidenceScore={displayMetrics.confidence}
            />
          </div>

          <div className="flex-1 min-h-[260px] lg:min-h-0">
            <TranscriptPanel entries={transcriptForPanel} />
          </div>
        </aside>
      </div>
    </div>
  );
}
