"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Award,
  FileText,
  History,
  LayoutDashboard,
  LogOut,
  Mic,
  Plus,
  Settings,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ROUTES, SIDEBAR_WIDTH } from "@/lib/constants";
import { BrandMark } from "@/components/shared/brand-mark";
import {
  clearUserSession,
  getSessionUser,
  SESSION_UPDATED_EVENT,
  type SessionUser,
} from "@/lib/session";

const navItems = [
  { href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { href: ROUTES.PRACTICE, label: "Practice", icon: Mic },
  { href: ROUTES.INTERVIEWS, label: "Interviews", icon: History },
  { href: ROUTES.PASSPORT, label: "Skill Passport", icon: Award },
  { href: ROUTES.RESUME, label: "Resume", icon: FileText },
  { href: ROUTES.SETTINGS, label: "Settings", icon: Settings },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({ mobileOpen = false, onClose }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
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

  function handleSignOut() {
    clearUserSession();
    onClose?.();
    router.push(ROUTES.LOGIN);
  }

  const content = (
    <div className="flex h-full flex-col justify-between bg-[var(--color-surface-1)]/70">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-[var(--color-border-subtle)] px-5">
          <BrandMark href={ROUTES.DASHBOARD} size="sm" />
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text-primary)] lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="px-4 pt-5 pb-2">
          <Link
            href={ROUTES.PRACTICE}
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--color-brand-500)] to-[var(--color-cyan-500)] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_4px_18px_oklch(0.62_0.25_268_/_0.35),inset_0_1px_0_0_oklch(1_0_0_/_0.2)] transition-all hover:brightness-110"
          >
            <Plus className="h-4 w-4" />
            New Interview
          </Link>
        </div>

        <nav className="px-3 py-3 space-y-1" aria-label="Workspace">
          <p className="px-3 pb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)]">
            Workspace
          </p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-[var(--color-brand-500)]/14 text-[var(--color-text-primary)] border border-[var(--color-brand-500)]/30"
                    : "border border-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text-primary)]"
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4 shrink-0 transition-colors",
                    isActive
                      ? "text-[var(--color-cyan-400)]"
                      : "text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)]"
                  )}
                />
                <span className="truncate">{item.label}</span>
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--color-accent-400)] shadow-[0_0_8px_var(--color-accent-400)]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-[var(--color-border-subtle)] p-4">
        <div className="rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/75 p-3.5 space-y-3">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-semibold text-[var(--color-text-primary)]">
                {user?.name ?? "Candidate Studio"}
              </span>
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--color-cyan-400)]" />
            </div>
            <p className="mt-0.5 truncate text-[11px] text-[var(--color-text-tertiary)]">
              {user?.targetRole ?? "AudioWorklet + Multi-Agent Ready"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border-default)] bg-[var(--color-surface-1)] px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-danger-500)]/40 hover:bg-[var(--color-danger-500)]/10 hover:text-[var(--color-text-primary)]"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className="hidden lg:flex shrink-0 flex-col border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]"
        style={{ width: SIDEBAR_WIDTH }}
      >
        {content}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col border-r border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] shadow-2xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
