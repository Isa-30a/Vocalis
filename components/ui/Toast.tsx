"use client";

import { useEffect } from "react";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export type ToastVariant = "success" | "info" | "error";

type ToastProps = {
  message: string;
  variant?: ToastVariant;
  trigger?: string | null;
  clearQueryParam?: string;
};

const ICONS = {
  success: CircleCheck,
  info: Info,
  error: CircleAlert,
} as const;

export function Toast({
  message,
  variant = "success",
  trigger,
  clearQueryParam,
}: ToastProps) {
  const { visible, dismiss } = useToast(trigger);

  useEffect(() => {
    if (!clearQueryParam || !trigger) {
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.delete(clearQueryParam);
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, [clearQueryParam, trigger]);

  if (!visible) {
    return null;
  }

  const Icon = ICONS[variant];
  const isError = variant === "error";

  return (
    <div
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      className="toast toast-top toast-end"
    >
      <div className={`alert alert-${variant}`}>
        <Icon strokeWidth={1.75} aria-hidden="true" />
        <span>{message}</span>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Cerrar aviso"
          className="btn btn-ghost btn-xs btn-circle"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
