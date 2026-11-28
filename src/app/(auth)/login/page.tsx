import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign In",
};

export default function LoginPage() {
  return (
    <div className="w-full animate-fade-in-up">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
        Welcome back
      </h1>
      <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
        Sign in to continue your interview preparation.
      </p>
      <LoginForm />
    </div>
  );
}
