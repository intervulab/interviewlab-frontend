"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { getStoredUser, USER_UPDATED_EVENT } from "@/lib/auth-storage";

const ROUTE_TITLES: Record<string, { title: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard",
    subtitle: "Overview & readiness telemetry",
  },
  practice: {
    title: "Practice Studio",
    subtitle: "Configure and launch an AI session",
  },
  interviews: {
    title: "Session History",
    subtitle: "Review transcripts & evaluations",
  },
  passport: {
    title: "Skill Passport",
    subtitle: "8-dimension capability profile",
  },
  resume: {
    title: "Resume Context",
    subtitle: "Personalize prompts from your background",
  },
  settings: {
    title: "Settings",
    subtitle: "Profile, microphone & appearance",
  },
};

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const [initials, setInitials] = useState("IL");

  useEffect(() => {
    const syncInitials = () => {
      const user = getStoredUser();
      if (user) {
        const f = user.profile?.firstName?.[0] || "";
        const l = user.profile?.lastName?.[0] || "";
        const computed = (f + l).toUpperCase() || user.email[0]?.toUpperCase() || "U";
        setInitials(computed);
      }
    };
    syncInitials();
    window.addEventListener(USER_UPDATED_EVENT, syncInitials);
    return () => window.removeEventListener(USER_UPDATED_EVENT, syncInitials);
  }, []);

  const segment = pathname.split("/").filter(Boolean)[0] || "dashboard";
  const meta = ROUTE_TITLES[segment] ?? {
    title: segment.charAt(0).toUpperCase() + segment.slice(1),
    subtitle: "InterviewLab Workspace",
  };

  return (
    <header className="sticky top-0 z-[var(--z-sticky)] flex h-16 shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/85 px-5 lg:px-8 backdrop-blur-xl">
      <div className="flex items-center gap-3.5 min-w-0">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        )}
        <div className="min-w-0">
          <h1 className="truncate font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[var(--color-text-primary)]">
            {meta.title}
          </h1>
          <p className="hidden sm:block truncate text-xs text-[var(--color-text-tertiary)]">
            {meta.subtitle}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)]" />
          <span className="font-mono text-[11px]">Engine Ready</span>
        </div>

        <ThemeToggle />

        <div
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-2)] font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--color-text-primary)]"
          aria-label="User avatar"
        >
          {initials}
        </div>
      </div>
    </header>
  );
}
