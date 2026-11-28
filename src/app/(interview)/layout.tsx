import { AuthGuard } from "@/components/auth/auth-guard";

/**
 * Interview session layout — minimal chrome, full-screen experience.
 * Protected by AuthGuard so unauthenticated visitors cannot enter live rooms directly.
 */
export default function InterviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <div className="flex h-dvh flex-col overflow-hidden bg-[var(--color-surface-0)]">
        {children}
      </div>
    </AuthGuard>
  );
}
