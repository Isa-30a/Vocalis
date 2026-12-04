import { cache } from "react";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import type { UserProfile } from "@/lib/user";

const DEFAULT_CALLBACK_URL = "/dashboard";

function getSafeCallbackUrl(value: string): string {
  if (!value.startsWith("/") || value.startsWith("//")) {
    return DEFAULT_CALLBACK_URL;
  }

  return value;
}

export const getSessionUser = cache(
  async (): Promise<UserProfile | null> => {
    const session = await auth();
    return session?.user ?? null;
  },
);

export async function requireUser(
  callbackUrl = DEFAULT_CALLBACK_URL,
): Promise<UserProfile> {
  const user = await getSessionUser();

  if (!user) {
    redirect(
      `/login?callbackUrl=${encodeURIComponent(getSafeCallbackUrl(callbackUrl))}`,
    );
  }

  return user;
}
