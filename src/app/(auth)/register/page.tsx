import type { Metadata } from "next";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata: Metadata = {
  title: "Create Account",
};

export default function RegisterPage() {
  return (
    <div className="w-full animate-fade-in-up">
      <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[var(--color-text-primary)]">
        Create your account
      </h1>
      <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
        Calibrate your role and start practicing in under 2 minutes.
      </p>
      <RegisterForm />
    </div>
  );
}
