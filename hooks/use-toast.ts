"use client";

import { useCallback, useEffect, useState } from "react";

const DEFAULT_AUTO_HIDE_MS = 4000;

export function useToast(
  trigger: string | null | undefined,
  autoHideMs = DEFAULT_AUTO_HIDE_MS,
) {
  const [dismissedTrigger, setDismissedTrigger] = useState<string | null>(null);
  const activeTrigger = trigger ?? null;
  const visible = activeTrigger !== null && dismissedTrigger !== activeTrigger;

  useEffect(() => {
    if (!activeTrigger) {
      return;
    }

    const timer = window.setTimeout(
      () => setDismissedTrigger(activeTrigger),
      autoHideMs,
    );

    return () => window.clearTimeout(timer);
  }, [activeTrigger, autoHideMs]);

  const dismiss = useCallback(() => {
    setDismissedTrigger(activeTrigger);
  }, [activeTrigger]);

  return { visible, dismiss };
}
