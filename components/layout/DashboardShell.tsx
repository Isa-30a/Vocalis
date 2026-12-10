"use client";

import { usePathname } from "next/navigation";
import { SessionProvider } from "next-auth/react";
import type { UserProfile } from "@/lib/user";
import { AppHeader } from "./AppHeader";
import { AppNav } from "./AppNav";

// Pages that use the full-width dashboard canvas.
const WIDE_ROUTES = ["/dashboard/canciones"];

function isWideRoute(pathname: string) {
  return WIDE_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

type DashboardShellProps = {
  user: UserProfile;
  children: React.ReactNode;
};

export function DashboardShell({ user, children }: DashboardShellProps) {
  const pathname = usePathname();

  return (
    <SessionProvider>
      <div className="min-h-screen">
        <AppHeader user={user} wide={isWideRoute(pathname)} />

        <div className="pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-0">
          {children}
        </div>

        <AppNav variant="bottom" />
      </div>
    </SessionProvider>
  );
}
