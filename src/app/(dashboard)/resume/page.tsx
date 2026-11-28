"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  FileText,
  Trash2,
  UploadCloud,
  ArrowRight,
} from "lucide-react";
import { RESUME_CONFIG, ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function ResumePage() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    sizeLabel: string;
  } | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  function validateAndSelect(file: File | undefined) {
    if (!file) return;
    setError(null);

    const ext = "." + (file.name.split(".").pop()?.toLowerCase() ?? "");
    const allowedExts = RESUME_CONFIG.ACCEPTED_FORMATS as readonly string[];
    if (!allowedExts.includes(ext)) {
      setError(`Unsupported format. Please upload ${allowedExts.join(", ")}.`);
      return;
    }

    const maxBytes = RESUME_CONFIG.MAX_FILE_SIZE_MB * 1024 * 1024;
    if (file.size > maxBytes) {
      setError(`File exceeds ${RESUME_CONFIG.MAX_FILE_SIZE_MB}MB limit.`);
      return;
    }

    const kb = file.size / 1024;
    const sizeLabel =
      kb >= 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    setSelectedFile({ name: file.name, sizeLabel });
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="border-b border-[var(--color-border-subtle)] pb-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Resume &amp; Job Context
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Attach your resume and target job description so the multi-agent panel probes your real projects.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/10 px-4 py-3 text-sm text-[var(--color-danger-400)]"
        >
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Upload Dropzone */}
        <div className="lg:col-span-3 space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragActive(false);
              validateAndSelect(e.dataTransfer.files?.[0]);
            }}
            className={cn(
              "flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 text-center transition-colors",
              dragActive
                ? "border-[var(--color-brand-500)] bg-[var(--color-brand-500)]/8"
                : "border-[var(--color-border-default)] bg-[var(--color-surface-1)] hover:border-[var(--color-border-strong)]"
            )}
          >
            <input
              ref={inputRef}
              type="file"
              accept={RESUME_CONFIG.ACCEPTED_FORMATS.join(",")}
              onChange={(e) => validateAndSelect(e.target.files?.[0])}
              className="hidden"
              aria-label="Upload resume file"
            />

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)] text-[var(--color-brand-400)]">
              <UploadCloud className="h-6 w-6" />
            </div>

            <h3 className="mt-5 font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-text-primary)]">
              Drop your resume here
            </h3>
            <p className="mt-1.5 text-xs text-[var(--color-text-tertiary)]">
              Supports PDF, DOCX, or DOC up to {RESUME_CONFIG.MAX_FILE_SIZE_MB}MB
            </p>

            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="mt-6 rounded-xl bg-[var(--color-brand-500)] px-5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
            >
              Browse files
            </button>
          </div>

          {selectedFile && (
            <div className="surface-card flex items-center justify-between gap-4 rounded-xl px-4 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-500)]/15 text-[var(--color-accent-400)]">
                  <FileText className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
                    {selectedFile.name}
                  </p>
                  <p className="flex items-center gap-1.5 text-xs text-[var(--color-accent-400)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Ready ({selectedFile.sizeLabel})
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedFile(null);
                  if (inputRef.current) inputRef.current.value = "";
                }}
                aria-label="Remove selected resume"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-tertiary)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-danger-400)] transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Target JD Context */}
        <div className="surface-card rounded-2xl p-6 lg:col-span-2 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <h3 className="font-[family-name:var(--font-display)] text-base font-semibold">
              Target Job Description
            </h3>
            <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
              Paste key responsibilities or stack requirements to calibrate follow-up probes.
            </p>
            <textarea
              rows={8}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="e.g., Designing high-throughput distributed event pipelines in Go/Node.js, Redis caching, PostgreSQL partitioning..."
              className="w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] p-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
            />
          </div>

          <Link
            href={ROUTES.PRACTICE}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-2)] px-4 py-2.5 text-sm font-medium text-[var(--color-text-primary)] transition-colors hover:bg-[var(--color-surface-3)]"
          >
            Continue to Practice Studio
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
