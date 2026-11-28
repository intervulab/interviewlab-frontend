"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { isSessionActive } from "@/lib/session";

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<"checking" | "authed" | "redirecting">("checking");

  useEffect(() => {
    if (isSessionActive()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus("authed");
      return;
    }

    setStatus("redirecting");
    const nextUrl = pathname ? `?next=${encodeURIComponent(pathname)}` : "";
    router.replace(`${ROUTES.LOGIN}${nextUrl}`);
  }, [router, pathname]);

  if (status !== "authed") {
    return (
      <div className="flex min-h-[60vh] flex-1 flex-col items-center justify-center gap-3 bg-[var(--color-surface-0)] text-sm text-[var(--color-text-secondary)]">
        <Loader2 className="h-5 w-5 animate-spin text-[var(--color-cyan-400)]" />
        <span>
          {status === "redirecting"
            ? "Authentication required — redirecting to sign in…"
            : "Verifying studio session…"}
        </span>
      </div>
    );
  }

  return <>{children}</>;
}
