"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  BarChart3,
  Command,
  Menu,
  Mic,
  Search,
  Workflow,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ROUTES } from "@/lib/constants";
import {
  getInitialsFromUser,
  getSessionUser,
  SESSION_UPDATED_EVENT,
  type SessionUser,
} from "@/lib/session";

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

const QUICK_ACTIONS = [
  {
    label: "Start Live AI Interview",
    hint: "Component 1 + 4",
    href: ROUTES.PRACTICE,
    icon: Mic,
  },
  {
    label: "Open Interactive Demo Studio",
    hint: "Sys-Design-04",
    href: ROUTES.INTERVIEW_SESSION("sys-design-04"),
    icon: Command,
  },
  {
    label: "Launch System Design Canvas",
    hint: "Component 2",
    href: ROUTES.INTERVIEW_CANVAS("sys-design-04"),
    icon: Workflow,
  },
  {
    label: "Inspect Executive Report",
    hint: "Component 5 Telemetry",
    href: ROUTES.INTERVIEW_REPORT("sys-design-04"),
    icon: BarChart3,
  },
  {
    label: "View 8D Skill Passport",
    hint: "Benchmark Radar",
    href: ROUTES.PASSPORT,
    icon: Award,
  },
];

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [filter, setFilter] = useState("");
  const [user, setUser] = useState<SessionUser | null>(null);

  useEffect(() => {
    const sync = () => setUser(getSessionUser());
    queueMicrotask(sync);
    window.addEventListener(SESSION_UPDATED_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(SESSION_UPDATED_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const segment = pathname.split("/").filter(Boolean)[0] || "dashboard";
  const meta = ROUTE_TITLES[segment] ?? {
    title: segment.charAt(0).toUpperCase() + segment.slice(1),
    subtitle: "InterviewLab Workspace",
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => {
          if (v) setFilter("");
          return !v;
        });
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setFilter("");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const filteredActions = QUICK_ACTIONS.filter(
    (a) =>
      a.label.toLowerCase().includes(filter.toLowerCase()) ||
      a.hint.toLowerCase().includes(filter.toLowerCase())
  );

  function closePalette() {
    setPaletteOpen(false);
    setFilter("");
  }

  return (
    <>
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

        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            aria-label="Open quick jump"
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden md:inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-border-default)] hover:text-[var(--color-text-primary)]"
          >
            <Search className="h-3.5 w-3.5 text-[var(--color-text-tertiary)]" />
            <span>Quick jump…</span>
            <kbd className="rounded border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-tertiary)]">
              ⌘K
            </kbd>
          </button>

          <Link
            href={ROUTES.INTERVIEW_SESSION("sys-design-04")}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--color-accent-400)]/25 bg-[var(--color-surface-1)] px-3 py-1.5 text-xs text-[var(--color-text-secondary)] hover:border-[var(--color-accent-400)]/50 transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_8px_var(--color-accent-400)] animate-pulse" />
            <span className="font-mono text-[11px]">Engine Ready</span>
          </Link>

          <ThemeToggle />

          <div
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border-default)] bg-[var(--color-surface-2)] font-[family-name:var(--font-display)] text-xs font-semibold text-[var(--color-text-primary)]"
            aria-label="User avatar"
            title={user ? `${user.name} (${user.email})` : "Signed in user"}
          >
            {getInitialsFromUser(user)}
          </div>
        </div>
      </header>

      {paletteOpen && (
        <div
          className="fixed inset-0 z-[var(--z-modal)] flex items-start justify-center bg-black/60 px-4 pt-24 backdrop-blur-sm"
          onClick={closePalette}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick jump palette"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--color-border-default)] bg-[var(--color-surface-1)] shadow-[var(--shadow-lg)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-4 py-3">
              <Search className="h-4 w-4 text-[var(--color-cyan-400)]" />
              <input
                type="text"
                autoFocus
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filteredActions.length > 0) {
                    const first = filteredActions[0];
                    closePalette();
                    router.push(first.href);
                  }
                }}
                placeholder="Jump to studio, canvas, report, or passport…"
                className="flex-1 bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close quick jump"
                className="rounded-lg p-1 text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-2 space-y-1">
              {filteredActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.href}
                    type="button"
                    onClick={() => {
                      closePalette();
                      router.push(action.href);
                    }}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition-colors hover:bg-[var(--color-surface-2)]"
                  >
                    <span className="flex items-center gap-3 font-medium text-[var(--color-text-primary)]">
                      <Icon className="h-4 w-4 text-[var(--color-brand-400)]" />
                      {action.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-text-tertiary)]">
                      {action.hint}
                    </span>
                  </button>
                );
              })}
              {filteredActions.length === 0 && (
                <p className="py-6 text-center text-xs text-[var(--color-text-tertiary)]">
                  No matching studio views.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
