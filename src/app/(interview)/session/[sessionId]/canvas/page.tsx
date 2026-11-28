"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, CheckCircle2, Send, Workflow } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { submitSystemDesign } from "@/features/backend/api";
import { ApiClientError } from "@/lib/api-client";

export default function CanvasPage() {
  const params = useParams();
  const sessionId = params.sessionId as string;
  const canvasBase = process.env.NEXT_PUBLIC_CANVAS_APP_URL || "http://localhost:3001";
  const iframeSrc = `${canvasBase}?sessionId=${encodeURIComponent(sessionId)}`;

  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submitTopology = useCallback(
    async (topology: unknown) => {
      setError(null);
      try {
        await submitSystemDesign(sessionId, {
          topology,
          submittedAt: new Date().toISOString(),
        });
        setStatus("Canvas topology submitted for AI assessment.");
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Submit failed");
      }
    },
    [sessionId]
  );

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.data?.type === "topology" && event.data.topology) {
        submitTopology(event.data.topology);
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [submitTopology]);

  function requestTopology() {
    const frame = document.getElementById(
      "system-canvas-iframe"
    ) as HTMLIFrameElement | null;
    frame?.contentWindow?.postMessage({ type: "request_topology" }, "*");
    setStatus("Requesting topology from canvas…");
  }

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
            <Workflow className="h-3.5 w-3.5 text-[var(--color-brand-400)]" />
            Component 2 · System Design Canvas
          </span>
        </div>

        <button
          type="button"
          onClick={requestTopology}
          className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-4 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
        >
          <Send className="h-3.5 w-3.5" />
          Submit design
        </button>
      </header>

      {status && (
        <div className="flex items-center gap-2 border-b border-[var(--color-border-subtle)] bg-[var(--color-accent-500)]/10 px-5 py-2 text-xs text-[var(--color-accent-400)]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span>{status}</span>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="border-b border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/10 px-5 py-2 text-xs text-[var(--color-danger-400)]"
        >
          {error}
        </div>
      )}

      <iframe
        id="system-canvas-iframe"
        title="System Design Canvas"
        src={iframeSrc}
        className="flex-1 w-full border-0 bg-[var(--color-surface-1)]"
        allow="clipboard-read; clipboard-write"
      />
    </div>
  );
}
