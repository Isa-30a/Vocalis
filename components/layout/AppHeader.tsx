import Link from "next/link";
import type { UserProfile } from "@/lib/user";
import { VocalisMark } from "@/components/brand/VocalisMark";
import { VocalisWordmark } from "@/components/brand/VocalisWordmark";
import { AppNav } from "@/components/layout/AppNav";
import { UserMenu } from "@/components/layout/UserMenu";

type AppHeaderProps = {
  user: UserProfile;
  wide?: boolean;
};

export function AppHeader({ user, wide = false }: AppHeaderProps) {
  return (
    <header className="border-b border-base-300/70 bg-base-100/80 backdrop-blur">
      <div
        className={[
          "mx-auto flex h-14 w-full items-center justify-between px-4 sm:h-16 sm:px-6",
          wide ? "max-w-6xl" : "max-w-3xl",
        ].join(" ")}
      >
        <Link
          href="/dashboard"
          aria-label="Vocalis, inicio"
          className="flex items-center gap-2 rounded-full"
        >
          <VocalisMark className="h-8 w-auto sm:h-9" />
          <VocalisWordmark className="text-xl sm:text-2xl" />
        </Link>

        <div className="flex items-center gap-1 sm:gap-3">
          <AppNav variant="header" />
          <UserMenu user={user} />
        </div>
      </div>
    </header>
  );
}
