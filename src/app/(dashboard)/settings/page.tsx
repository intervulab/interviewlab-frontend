"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Mic, MicOff, Monitor, Moon, Sun, User } from "lucide-react";
import { useTheme } from "@/providers/theme-provider";
import { getStoredUser, updateStoredUserProfile } from "@/lib/auth-storage";
import { AudioWaveform } from "@/components/interview/audio-waveform";
import { cn } from "@/lib/utils";

const themeOptions = [
  { id: "dark" as const, label: "Dark", icon: Moon },
  { id: "light" as const, label: "Light", icon: Sun },
  { id: "system" as const, label: "System", icon: Monitor },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [profileSaved, setProfileSaved] = useState(false);

  const [testingMic, setTestingMic] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const [levels, setLevels] = useState<Float32Array | undefined>(undefined);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const user = getStoredUser();
    if (user) {
      const fullName = [user.profile?.firstName, user.profile?.lastName]
        .filter(Boolean)
        .join(" ")
        .trim();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setName(fullName);
      setEmail(user.email);
      setTargetRole(user.profile?.targetRole || "");
    }
  }, []);

  function stopMicTest() {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = null;
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setTestingMic(false);
    setLevels(undefined);
  }

  async function toggleMicTest() {
    if (testingMic) {
      stopMicTest();
      return;
    }
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setTestingMic(true);

      const tick = () => {
        analyser.getByteFrequencyData(dataArray);
        const normalized = new Float32Array(28);
        for (let i = 0; i < 28; i += 1) {
          normalized[i] = Math.max(0.08, (dataArray[i % dataArray.length] ?? 0) / 255);
        }
        setLevels(normalized);
        rafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicError("Microphone permission denied or unavailable.");
      stopMicTest();
    }
  }

  useEffect(() => {
    return () => stopMicTest();
  }, []);

  function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    const parts = name.trim().split(/\s+/).filter(Boolean);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");
    updateStoredUserProfile({
      firstName,
      lastName,
      targetRole: targetRole.trim() || null,
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }

  return (
    <div className="space-y-8 pb-12 max-w-4xl">
      <div className="border-b border-[var(--color-border-subtle)] pb-6">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight sm:text-3xl">
          Settings
        </h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
          Manage your candidate profile, microphone input, and studio theme.
        </p>
      </div>

      {/* Profile Section */}
      <form onSubmit={handleProfileSave} className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <User className="h-4 w-4 text-[var(--color-brand-400)]" />
            Candidate Profile
          </div>
          {profileSaved && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-accent-500)]/30 bg-[var(--color-accent-500)]/12 px-2.5 py-0.5 text-xs font-medium text-[var(--color-accent-400)]"
            >
              <Check className="h-3 w-3" />
              Saved to workspace
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-name"
              className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Full name
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="h-10 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-brand-500)] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="settings-email"
              className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Email
            </label>
            <input
              id="settings-email"
              type="email"
              value={email}
              disabled
              className="h-10 w-full rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-2)]/60 px-3.5 text-sm text-[var(--color-text-tertiary)] cursor-not-allowed"
            />
          </div>
          <div className="sm:col-span-2">
            <label
              htmlFor="settings-role"
              className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Target Role
            </label>
            <input
              id="settings-role"
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              placeholder="Backend Engineer"
              className="h-10 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-0)] px-3.5 text-sm text-[var(--color-text-primary)] focus:border-[var(--color-brand-500)] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-brand-500)] px-4 py-2 text-xs font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)]"
          >
            Save profile
          </button>
        </div>
      </form>

      {/* Audio Settings */}
      <section className="surface-card rounded-2xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold">Audio &amp; Microphone Check</h3>
            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
              Verify your 16kHz input stream before entering a live interview session.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleMicTest}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors",
              testingMic
                ? "bg-[var(--color-danger-500)] text-white hover:bg-[var(--color-danger-600)]"
                : "border border-[var(--color-border-default)] bg-[var(--color-surface-2)] text-[var(--color-text-primary)] hover:bg-[var(--color-surface-3)]"
            )}
          >
            {testingMic ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
            {testingMic ? "Stop mic test" : "Test microphone"}
          </button>
        </div>

        {micError && (
          <p className="text-xs text-[var(--color-danger-400)]">{micError}</p>
        )}

        <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] py-5 px-4">
          <AudioWaveform isListening={testingMic} audioData={levels} barCount={28} />
          <span className="mt-2 font-mono text-[11px] text-[var(--color-text-tertiary)]">
            {testingMic ? "Listening — speak normally to check input gain" : "Microphone idle"}
          </span>
        </div>
      </section>

      {/* Appearance */}
      <section className="surface-card rounded-2xl p-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold">Appearance</h3>
          <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
            Choose how InterviewLab renders across your studio workspace.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 max-w-md">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTheme(opt.id)}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-medium transition-all",
                  active
                    ? "border-[var(--color-brand-500)] bg-[var(--color-brand-500)]/12 text-[var(--color-brand-300)]"
                    : "border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] text-[var(--color-text-secondary)] hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{opt.label}</span>
                {active && <Check className="h-3 w-3 text-[var(--color-brand-400)]" />}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
