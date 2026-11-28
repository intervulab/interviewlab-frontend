"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { isAuthenticated } from "@/lib/auth-storage";
import { ROUTES } from "@/lib/constants";

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [status, setStatus] = useState<"checking" | "authed" | "redirecting">("checking");

  useEffect(() => {
    if (isAuthenticated()) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus("authed");
    } else {
      setStatus("redirecting");
      router.replace(`${ROUTES.LOGIN}?next=${encodeURIComponent(pathname)}`);
    }
  }, [router, pathname]);

  if (status !== "authed") {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-sm text-[var(--color-text-secondary)]">
        {status === "redirecting" ? "Redirecting to sign in…" : "Loading workspace…"}
      </div>
    );
  }

  return <>{children}</>;
}
