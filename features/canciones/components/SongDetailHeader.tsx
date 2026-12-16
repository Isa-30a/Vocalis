import Link from "next/link";
import { ArrowLeft, Clock3, Home, Pencil, PencilLine } from "lucide-react";
import { KeyBadge } from "@ui/KeyBadge";
import {
  formatSongDate,
  formatSongDuration,
  getArtistLabel,
} from "../catalog";
import type { SongDetail } from "../types";

type SongDetailHeaderProps = {
  song: SongDetail;
};

export function SongDetailHeader({ song }: SongDetailHeaderProps) {
  return (
    <header>
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/dashboard/canciones"
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-base-content/55 transition hover:bg-base-200 hover:text-base-content"
        >
          <ArrowLeft
            className="h-3.5 w-3.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          Canciones
        </Link>

        <Link
          href={`/dashboard/canciones/${song.id}/editar`}
          className="btn btn-outline btn-sm gap-1.5 rounded-full"
        >
          <Pencil
            className="h-3.5 w-3.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          Editar
        </Link>
      </div>

      <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            Canción
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
            {song.title}
          </h1>
          <p className="mt-1 text-sm text-base-content/60">
            {getArtistLabel(song.artist)}
          </p>
          {song.lastEdit ? (
            <p className="mt-2 inline-flex flex-wrap items-center gap-1.5 text-xs text-base-content/45">
              <PencilLine
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Editado por{" "}
              <span className="font-medium text-base-content/65">
                {song.lastEdit.actorName}
              </span>
              <span aria-hidden="true">·</span>
              <time
                dateTime={new Date(song.lastEdit.createdAt).toISOString()}
              >
                {formatSongDate(song.lastEdit.createdAt)}
              </time>
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-base-content/55">
            <span>Tono original</span>
            {song.originalKey ? (
              <KeyBadge musicalKey={song.originalKey} />
            ) : (
              <span className="inline-flex h-6 min-w-9 items-center justify-center rounded-lg border border-dashed border-base-300 px-2 text-xs text-base-content/35">
                —
              </span>
            )}
          </span>

          <span className="badge badge-ghost gap-1.5 text-xs font-medium">
            <Clock3
              className="h-3.5 w-3.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            {formatSongDuration(song.durationSeconds)}
          </span>

          {song.hasHomeVersion ? (
            <span className="badge badge-outline gap-1.5 text-xs font-medium">
              <Home
                className="h-3.5 w-3.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              Versión de casa
            </span>
          ) : null}
        </div>
      </div>
    </header>
  );
}
