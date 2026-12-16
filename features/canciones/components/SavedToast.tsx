"use client";

import { useEffect } from "react";
import { CircleCheck, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type SavedToastProps = {
  show: boolean;
  message?: string;
};

export function SavedToast({
  show,
  message = "Cambios guardados correctamente.",
}: SavedToastProps) {
  const { visible, dismiss } = useToast(show ? "saved" : null);

  useEffect(() => {
    if (!show) {
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.delete("saved");
    window.history.replaceState(
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  }, [show]);

  if (!visible) {
    return null;
  }

  return (
    <div role="status" aria-live="polite" className="toast toast-top toast-end">
      <div className="alert alert-success">
        <CircleCheck strokeWidth={1.75} aria-hidden="true" />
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
