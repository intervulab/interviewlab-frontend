"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { setAuthSession } from "@/lib/auth-storage";
import { registerCandidate } from "@/features/backend/api";
import { ApiClientError } from "@/lib/api-client";

export function RegisterForm() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [targetRole, setTargetRole] = useState("Backend Engineer");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const data = await registerCandidate({
        email,
        password,
        firstName,
        lastName,
        targetRole,
      });
      setAuthSession(data.token, data.user);
      router.push(ROUTES.PRACTICE);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[var(--color-danger-500)]/30 bg-[var(--color-danger-500)]/10 px-4 py-3 text-sm text-[var(--color-danger-400)]"
        >
          {error}
        </div>
      )}

      <form className="mt-7 space-y-4" onSubmit={onSubmit}>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="firstName"
              className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              First name
            </label>
            <input
              id="firstName"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Alex"
              className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
            />
          </div>
          <div>
            <label
              htmlFor="lastName"
              className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
            >
              Last name
            </label>
            <input
              id="lastName"
              required
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Rivera"
              className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="reg-email"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Email address
          </label>
          <input
            id="reg-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
          />
        </div>

        <div>
          <label
            htmlFor="reg-password"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Password <span className="text-[var(--color-text-tertiary)]">(min 8 chars)</span>
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="new-password"
              className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 pr-10 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="targetRole"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Target role
          </label>
          <input
            id="targetRole"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="Backend Engineer"
            className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3.5 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-500)]/20"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-brand-500)] text-sm font-semibold text-white shadow-[var(--shadow-glow)] transition-colors hover:bg-[var(--color-brand-600)] disabled:opacity-60"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-[var(--color-text-secondary)]">
        Already have an account?{" "}
        <Link
          href={ROUTES.LOGIN}
          className="font-medium text-[var(--color-brand-400)] hover:text-[var(--color-brand-300)] transition-colors"
        >
          Sign in
        </Link>
      </p>
    </>
  );
}
