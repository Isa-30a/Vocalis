import { CalendarDays, CirclePlay, ExternalLink } from "lucide-react";
import { formatSongDate, getYouTubeSearchUrl } from "../catalog";
import type { SongDetail } from "../types";

type LastSungSectionProps = {
  song: SongDetail;
  churchYouTubeUrl: string | null;
};

export function LastSungSection({
  song,
  churchYouTubeUrl,
}: LastSungSectionProps) {
  const { lastSung } = song;

  return (
    <section
      aria-labelledby="last-sung-title"
      className="card border border-base-300 bg-base-100 shadow-sm"
    >
      <div className="card-body gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <CalendarDays
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
          <div>
            <h2 id="last-sung-title" className="text-sm font-semibold">
              Última vez cantada
            </h2>
            <p className="text-[11px] text-base-content/55">
              Para encontrar una referencia en YouTube.
            </p>
          </div>
        </div>

        {lastSung ? (
          <div>
            <p className="text-lg font-semibold text-base-content/85">
              {formatSongDate(lastSung.at)}
            </p>
            <p className="mt-0.5 text-xs text-base-content/55">
              {lastSung.source === "manual"
                ? "Fecha registrada manualmente"
                : `Según el setlist${
                    lastSung.serviceLabel
                      ? ` · ${lastSung.serviceLabel}`
                      : ""
                  }`}
            </p>
          </div>
        ) : (
          <p className="text-sm text-base-content/55">
            Todavía no hay un servicio registrado con esta canción.
          </p>
        )}

        <div className="flex flex-wrap gap-2 pt-1">
          <a
            href={getYouTubeSearchUrl(song.title, song.artist)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary btn-sm gap-1.5 rounded-full"
          >
            <CirclePlay
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            Buscar en YouTube
          </a>

          {churchYouTubeUrl ? (
            <a
              href={churchYouTubeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm gap-1.5 rounded-full text-primary"
            >
              <ExternalLink
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              YouTube de la iglesia
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
