"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { PageTransition } from "@/components/shared/page-transition";
import { AuthGuard } from "@/components/auth/auth-guard";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="flex h-dvh overflow-hidden bg-[var(--color-surface-0)] text-[var(--color-text-primary)]">
        <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        <div className="flex flex-1 flex-col overflow-hidden min-w-0">
          <Header onMenuClick={() => setMobileOpen(true)} />
          <main className="flex-1 overflow-y-auto px-5 py-6 lg:px-8 lg:py-8">
            <PageTransition>
              <div className="mx-auto max-w-6xl">{children}</div>
            </PageTransition>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}
