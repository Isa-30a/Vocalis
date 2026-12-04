"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ListMusic } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Inicio", icon: Home },
  { href: "/dashboard/canciones", label: "Canciones", icon: ListMusic },
];

function isActive(pathname: string, href: string) {
  return href === "/dashboard"
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);
}

type AppNavProps = {
  variant: "header" | "bottom";
};

export function AppNav({ variant }: AppNavProps) {
  const pathname = usePathname();

  if (variant === "header") {
    return (
      <nav
        aria-label="Navegación principal"
        className="hidden items-center gap-1 md:flex"
      >
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold transition",
                active
                  ? "bg-base-200 text-primary"
                  : "text-base-content/60 hover:bg-base-200 hover:text-base-content",
              ].join(" ")}
            >
              <Icon
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              {label}
            </Link>
          );
        })}
      </nav>
    );
  }

  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-base-300/70 bg-base-100/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid w-full max-w-md grid-cols-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition",
                active ? "text-primary" : "text-base-content/50",
              ].join(" ")}
            >
              <Icon
                className="h-5 w-5"
                strokeWidth={active ? 2 : 1.75}
                aria-hidden="true"
              />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
