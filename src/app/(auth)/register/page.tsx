"use client";

import { Suspense, useState, FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { createUserSession, sanitizeNextPath } from "@/lib/session";

function RegisterFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = sanitizeNextPath(searchParams.get("next"), ROUTES.PRACTICE);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [targetRole, setTargetRole] = useState("Backend Engineer");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    createUserSession({ name, email, targetRole });
    router.push(nextPath);
  }

  return (
    <div className="w-full max-w-sm animate-fade-in-up">
      <div className="mb-8">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--color-text-primary)]">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Start mastering technical rounds in under two minutes.
        </p>
      </div>

      <form className="space-y-4" onSubmit={onSubmit}>
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Full name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none"
            autoComplete="name"
          />
        </div>

        <div>
          <label
            htmlFor="register-email"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Email address
          </label>
          <input
            id="register-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none"
            autoComplete="email"
          />
        </div>

        <div>
          <label
            htmlFor="register-role"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Target engineering role
          </label>
          <input
            id="register-role"
            type="text"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            placeholder="Backend Engineer"
            className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-4 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="register-password"
            className="mb-1.5 block text-xs font-medium text-[var(--color-text-secondary)]"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="register-password"
              type={showPassword ? "text" : "password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min. 8 characters"
              className="h-11 w-full rounded-xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] pl-4 pr-11 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] transition-colors focus:border-[var(--color-brand-500)] focus:outline-none"
              autoComplete="new-password"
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

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] text-sm font-semibold text-white shadow-[0_6px_24px_oklch(0.62_0.25_268_/_0.35)] transition-all hover:brightness-110"
        >
          <span>Create account</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-[var(--color-text-secondary)]">
        Already have an account?{" "}
        <Link
          href={
            nextPath !== ROUTES.PRACTICE
              ? `${ROUTES.LOGIN}?next=${encodeURIComponent(nextPath)}`
              : ROUTES.LOGIN
          }
          className="font-medium text-[var(--color-brand-400)] hover:text-[var(--color-brand-300)] transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-sm py-12 text-center text-sm text-[var(--color-text-secondary)]">
          Loading registration…
        </div>
      }
    >
      <RegisterFormContent />
    </Suspense>
  );
}
