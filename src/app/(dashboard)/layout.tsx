"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PageTransition } from "@/components/shared/page-transition";
import { RequireAuth } from "@/components/auth/require-auth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="flex h-dvh overflow-hidden bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header onMenuClick={() => setMobileNavOpen(true)} />
        <main className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          <RequireAuth>
            <PageTransition>
              <div className="mx-auto max-w-6xl">{children}</div>
            </PageTransition>
          </RequireAuth>
        </main>
      </div>
    </div>
  );
}
