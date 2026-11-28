"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/constants";
import { BrandMark } from "@/components/shared/brand-mark";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/#features", label: "Platform" },
  { href: "/#architecture", label: "Architecture" },
  { href: ROUTES.PRICING, label: "Pricing" },
  { href: ROUTES.ABOUT, label: "About" },
];

export function MarketingNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-0)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <BrandMark href={ROUTES.HOME} showTag />

        <nav className="hidden md:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "bg-[var(--color-surface-2)] text-[var(--color-text-primary)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-2)]/60 hover:text-[var(--color-text-primary)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <ThemeToggle />
          <Link
            href={ROUTES.LOGIN}
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)]"
          >
            Sign in
          </Link>
          <Link
            href={ROUTES.REGISTER}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-brand-500)] px-4 py-2 text-sm font-medium text-white shadow-[0_2px_14px_oklch(0.62_0.21_265_/_0.35),inset_0_1px_0_0_oklch(1_0_0_/_0.2)] transition-all hover:bg-[var(--color-brand-600)]"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border-subtle)] bg-[var(--color-surface-1)] text-[var(--color-text-primary)]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-0)] px-6 py-4 md:hidden">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-2)] hover:text-[var(--color-text-primary)]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border-subtle)] pt-4">
            <Link
              href={ROUTES.LOGIN}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-xl border border-[var(--color-border-default)] py-2.5 text-center text-sm font-medium text-[var(--color-text-primary)]"
            >
              Sign in
            </Link>
            <Link
              href={ROUTES.REGISTER}
              onClick={() => setMobileOpen(false)}
              className="w-full rounded-xl bg-[var(--color-brand-500)] py-2.5 text-center text-sm font-medium text-white"
            >
              Start for free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
