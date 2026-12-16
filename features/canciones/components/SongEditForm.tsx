"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { CircleAlert, CircleCheck, Info, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { updateSongAction } from "../actions";
import {
  formatDateInput,
  formatSongDate,
  formatSongDurationInput,
  MUSICAL_KEY_OPTIONS,
} from "../catalog";
import { INITIAL_FORM_STATE } from "../form-state";
import type { SongDetail } from "../types";

type FieldErrorProps = {
  id: string;
  message?: string;
};

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert" className="mt-1 text-xs text-error">
      {message}
    </p>
  );
}

type SongEditFormProps = {
  song: SongDetail;
};

export function SongEditForm({ song }: SongEditFormProps) {
  const [state, formAction, pending] = useActionState(
    updateSongAction.bind(null, song.id),
    INITIAL_FORM_STATE,
  );
  const [lyrics, setLyrics] = useState(song.lyrics ?? "");
  const fieldErrors = state.fieldErrors ?? {};
  const { visible: toastVisible, dismiss: dismissToast } = useToast(
    state.responseId,
  );
  const toast =
    state.status === "error"
      ? { alert: "alert-error", icon: CircleAlert }
      : state.status === "info"
        ? { alert: "alert-info", icon: Info }
        : { alert: "alert-success", icon: CircleCheck };
  const ToastIcon = toast.icon;

  return (
    <form action={formAction} className="space-y-5">
      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 p-4 sm:p-5">
          <h2 className="text-sm font-semibold">Información de la canción</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="song-title"
                className="label text-xs font-medium text-base-content/70"
              >
                Título
              </label>
              <input
                id="song-title"
                name="title"
                type="text"
                required
                maxLength={200}
                defaultValue={song.title}
                aria-invalid={Boolean(fieldErrors.title)}
                aria-describedby={
                  fieldErrors.title ? "song-title-error" : undefined
                }
                className="input input-bordered h-11 w-full"
              />
              <FieldError
                id="song-title-error"
                message={fieldErrors.title}
              />
            </div>

            <div>
              <label
                htmlFor="song-artist"
                className="label text-xs font-medium text-base-content/70"
              >
                Artista
              </label>
              <input
                id="song-artist"
                name="artist"
                type="text"
                maxLength={200}
                defaultValue={song.artist}
                placeholder="Desconocido"
                aria-invalid={Boolean(fieldErrors.artist)}
                aria-describedby={
                  fieldErrors.artist ? "song-artist-error" : undefined
                }
                className="input input-bordered h-11 w-full"
              />
              <FieldError
                id="song-artist-error"
                message={fieldErrors.artist}
              />
            </div>

            <div>
              <label
                htmlFor="song-duration"
                className="label text-xs font-medium text-base-content/70"
              >
                Duración
              </label>
              <input
                id="song-duration"
                name="duration"
                type="text"
                inputMode="numeric"
                placeholder="4:30"
                defaultValue={formatSongDurationInput(song.durationSeconds)}
                aria-invalid={Boolean(fieldErrors.duration)}
                aria-describedby={
                  fieldErrors.duration
                    ? "song-duration-error"
                    : "song-duration-help"
                }
                className="input input-bordered h-11 w-full"
              />
              <p
                id="song-duration-help"
                className="mt-1 text-[11px] text-base-content/50"
              >
                Formato m:ss. Déjalo vacío si no la sabes.
              </p>
              <FieldError
                id="song-duration-error"
                message={fieldErrors.duration}
              />
            </div>

            <div>
              <label
                htmlFor="song-key"
                className="label text-xs font-medium text-base-content/70"
              >
                Tono original
              </label>
              <select
                id="song-key"
                name="originalKeyNote"
                defaultValue={song.originalKey?.note ?? ""}
                aria-invalid={Boolean(fieldErrors.originalKey)}
                aria-describedby={
                  fieldErrors.originalKey ? "song-key-error" : undefined
                }
                className="select select-bordered h-11 w-full"
              >
                <option value="">Sin tono</option>
                {MUSICAL_KEY_OPTIONS.map((key) => (
                  <option key={key.note} value={key.note}>
                    {key.note} ({key.symbol})
                  </option>
                ))}
              </select>
              <FieldError
                id="song-key-error"
                message={fieldErrors.originalKey}
              />
            </div>

            <div>
              <label
                htmlFor="song-key-mode"
                className="label text-xs font-medium text-base-content/70"
              >
                Modo
              </label>
              <select
                id="song-key-mode"
                name="originalKeyMode"
                defaultValue={song.originalKey?.mode ?? "major"}
                className="select select-bordered h-11 w-full"
              >
                <option value="major">Mayor</option>
                <option value="minor">Menor</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-3 self-end pb-2">
              <input
                type="checkbox"
                name="hasHomeVersion"
                defaultChecked={song.hasHomeVersion}
                className="checkbox checkbox-primary checkbox-sm"
              />
              <span className="text-sm font-medium">Versión de casa</span>
            </label>
          </div>
        </div>
      </section>

      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-4 p-4 sm:p-5">
          <h2 id="song-lyrics-heading" className="text-sm font-semibold">
            Letra
          </h2>

          <div className="space-y-3">
            <textarea
              id="song-lyrics"
              name="lyrics"
              rows={14}
              value={lyrics}
              onChange={(event) => setLyrics(event.target.value)}
              placeholder="Usa [Verso], [Coro] (x2) y [Coro] (repetir) para compactar repeticiones."
              aria-labelledby="song-lyrics-heading"
              aria-invalid={Boolean(fieldErrors.lyrics)}
              aria-describedby={
                fieldErrors.lyrics ? "song-lyrics-error" : undefined
              }
              className="textarea textarea-bordered min-h-64 w-full font-mono text-sm leading-6 placeholder:text-base-content/35"
            />

            <details className="rounded-xl border border-base-300/70 bg-base-200/40 px-3 py-2 text-xs text-base-content/60">
              <summary className="cursor-pointer font-medium text-base-content/70">
                Formato compacto
              </summary>
              <ul className="mt-2 list-disc space-y-1.5 pl-4">
                <li>
                  <code>[Verso]</code>, <code>[Coro]</code> y{" "}
                  <code>[Puente]</code> crean secciones.
                </li>
                <li>
                  <code>[Coro] (x2)</code> muestra la sección una vez con un
                  badge ×2.
                </li>
                <li>
                  <code>[Coro] (repetir)</code> o{" "}
                  <code>[Coro] (repetir x2)</code> repite una sección anterior
                  sin volver a escribirla.
                </li>
              </ul>
            </details>
          </div>

          <FieldError id="song-lyrics-error" message={fieldErrors.lyrics} />
        </div>
      </section>

      <section className="card border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body gap-3 p-4 sm:p-5">
          <h2 className="text-sm font-semibold">Última vez cantada</h2>
          <p className="text-xs text-base-content/55">
            Déjalo vacío para usar automáticamente la última fecha del setlist.
            {song.lastSung
              ? ` Fecha automática actual: ${formatSongDate(
                  song.lastSung.at,
                )}${
                  song.lastSung.source === "setlist" &&
                  song.lastSung.serviceLabel
                    ? ` (${song.lastSung.serviceLabel})`
                    : ""
                }.`
              : ""}
          </p>

          <div className="max-w-xs">
            <label
              htmlFor="song-last-sung"
              className="label text-xs font-medium text-base-content/70"
            >
              Fecha manual
            </label>
            <input
              id="song-last-sung"
              name="lastSungDate"
              type="date"
              defaultValue={
                song.lastSungOverrideAt
                  ? formatDateInput(song.lastSungOverrideAt)
                  : ""
              }
              aria-invalid={Boolean(fieldErrors.lastSungDate)}
              aria-describedby={
                fieldErrors.lastSungDate
                  ? "song-last-sung-error"
                  : undefined
              }
              className="input input-bordered h-11 w-full"
            />
            <FieldError
              id="song-last-sung-error"
              message={fieldErrors.lastSungDate}
            />
          </div>
        </div>
      </section>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="submit"
          disabled={pending}
          className="btn btn-primary gap-1.5 rounded-full"
        >
          {pending ? (
            "Guardando…"
          ) : (
            <>
              <Save
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Guardar cambios
            </>
          )}
        </button>
        <Link
          href={`/dashboard/canciones/${song.id}`}
          className="btn btn-ghost gap-1.5 rounded-full"
        >
          <X
            className="h-4 w-4"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          Cancelar
        </Link>
        <p className="text-xs text-base-content/50">
          Los cambios se registran con tu nombre.
        </p>
      </div>

      {toastVisible && state.message ? (
        <div
          role={state.status === "error" ? "alert" : "status"}
          aria-live={state.status === "error" ? "assertive" : "polite"}
          className="toast toast-top toast-end"
        >
          <div className={`alert ${toast.alert}`}>
            <ToastIcon strokeWidth={1.75} aria-hidden="true" />
            <span>{state.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Cerrar aviso"
              className="btn btn-ghost btn-xs btn-circle"
            >
              <X className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </form>
  );
}
