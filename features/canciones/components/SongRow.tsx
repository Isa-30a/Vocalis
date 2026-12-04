import { AudioLines, ChevronDown, Clock, Home } from "lucide-react";
import type { Member } from "@features/equipo/types";
import { Avatar } from "@ui/AvatarStack";
import { KeyBadge } from "@ui/KeyBadge";
import type { MusicalKey, Song } from "../types";
import {
  formatSongDuration,
  getArtistLabel,
  getSongKey,
  keysDiffer,
  songHasKeyVariation,
  type SongDirector,
} from "../catalog";

type SongRowProps = {
  song: Song;
  directors: SongDirector[];
  activeDirector: Member | null;
  expanded: boolean;
  onToggle: () => void;
};

function DirectorStack({
  directors,
  variation,
  showNames = false,
}: {
  directors: SongDirector[];
  variation: boolean;
  showNames?: boolean;
}) {
  if (directors.length === 0) {
    return null;
  }

  const visible = directors.slice(0, 3);
  const remaining = directors.length - visible.length;
  const visibleNames = directors
    .slice(0, 2)
    .map(({ member }) => member.name.split(" ")[0]);

  return (
    <span className="flex min-w-0 items-center gap-1.5">
      <span className="sr-only">
        Dirigido por {directors.map(({ member }) => member.name).join(", ")}
      </span>
      <span aria-hidden="true" className="flex shrink-0 -space-x-1.5">
        {visible.map(({ member }) => (
          <span key={member.id} className="rounded-full ring-2 ring-base-100">
            <Avatar member={member} size="xs" />
          </span>
        ))}
        {remaining > 0 ? (
          <span className="grid h-5 w-5 place-items-center rounded-full bg-base-200 text-[9px] font-semibold text-base-content/55 ring-2 ring-base-100">
            +{remaining}
          </span>
        ) : null}
      </span>
      {showNames ? (
        <span
          aria-hidden="true"
          className="min-w-0 truncate text-[11px] text-base-content/55"
        >
          {visibleNames.join(", ")}
          {directors.length > 2 ? ` +${directors.length - 2}` : ""}
        </span>
      ) : null}
      {variation ? (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-accent/15 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-secondary">
          <AudioLines
            className="h-2.5 w-2.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          varía
        </span>
      ) : null}
    </span>
  );
}

function KeyComparison({
  originalKey,
  directorKey,
  directorName,
}: {
  originalKey: MusicalKey | null;
  directorKey: MusicalKey | null;
  directorName: string;
}) {
  const same = Boolean(
    originalKey &&
      directorKey &&
      !keysDiffer(directorKey, originalKey),
  );
  const title = `Original: ${
    originalKey ? `${originalKey.note} (${originalKey.symbol})` : "sin registrar"
  } · ${directorName}: ${
    directorKey ? `${directorKey.note} (${directorKey.symbol})` : "sin registrar"
  }`;

  if (!originalKey && !directorKey) {
    return (
      <span
        title={title}
        className="inline-flex h-6 min-w-9 items-center justify-center rounded-lg border border-dashed border-base-300 px-2 text-xs text-base-content/35"
      >
        <span className="sr-only">{title}</span>
        <span aria-hidden="true">—</span>
      </span>
    );
  }

  return (
    <span title={title} className="inline-flex flex-col items-end gap-0.5">
      <span className="sr-only">{title}</span>
      <span
        aria-hidden="true"
        className="inline-flex items-center gap-1 rounded-lg border border-base-300 bg-base-100 px-2 py-1 font-mono text-xs leading-none"
      >
        <span className="text-base-content/50">{originalKey?.note ?? "—"}</span>
        <span className="text-[10px] text-base-content/30">
          {same ? "=" : "→"}
        </span>
        <span className="font-semibold text-primary">
          {directorKey?.note ?? "—"}
        </span>
      </span>
    </span>
  );
}

export function SongRow({
  song,
  directors,
  activeDirector,
  expanded,
  onToggle,
}: SongRowProps) {
  const originalKey = song.originalKey;
  const directorKey = activeDirector
    ? getSongKey(song, activeDirector.id)
    : null;
  const variation = songHasKeyVariation(song, activeDirector?.id ?? null);
  const duration = formatSongDuration(song.durationSeconds);
  const panelId = `song-panel-${song.id}`;
  const keyTitle = originalKey
    ? `Tono original: ${originalKey.note} (${originalKey.symbol})`
    : "Tono original: sin registrar";

  return (
    <li className="border-b border-base-300/60 last:border-b-0">
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={onToggle}
        className={[
          "grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-4 py-3 text-left transition sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_auto_auto] sm:px-5 sm:py-2.5",
          expanded ? "bg-base-200/60" : "hover:bg-base-200/50",
        ].join(" ")}
      >
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold">
            {song.title}
          </span>
          <span className="mt-0.5 flex min-w-0 items-center gap-2">
            <span className="truncate text-xs text-base-content/55">
              {getArtistLabel(song.artist)}
            </span>
            <span className="flex min-w-0 sm:hidden">
              <DirectorStack directors={directors} variation={variation} />
            </span>
          </span>
        </span>

        <span className="hidden min-w-0 items-center sm:flex">
          <DirectorStack
            directors={directors}
            variation={variation}
            showNames
          />
        </span>

        <span className="justify-self-end">
          {activeDirector ? (
            <KeyComparison
              originalKey={originalKey}
              directorKey={directorKey}
              directorName={activeDirector.name}
            />
          ) : originalKey ? (
            <span title={keyTitle}>
              <KeyBadge musicalKey={originalKey} />
            </span>
          ) : (
            <span
              title={keyTitle}
              className="inline-flex h-6 min-w-9 items-center justify-center rounded-lg border border-dashed border-base-300 px-2 text-xs text-base-content/35"
            >
              —
            </span>
          )}
        </span>

        <ChevronDown
          className={[
            "h-4 w-4 shrink-0 text-base-content/35 transition-transform",
            expanded ? "rotate-180" : "",
          ].join(" ")}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {expanded ? (
        <div
          id={panelId}
          role="region"
          aria-label={`Detalles de ${song.title}`}
          className="border-t border-base-300/70 bg-base-200/50 px-4 py-4 sm:px-5"
        >
          <div className="grid gap-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-base-content/55">
                Tono original
              </p>
              {song.originalKey ? (
                <div className="mt-1.5">
                  <KeyBadge musicalKey={song.originalKey} size="md" />
                </div>
              ) : (
                <p className="mt-1.5 text-xs text-base-content/55">
                  Sin tono registrado
                </p>
              )}
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-base-content/55">
                Tono por director
              </p>
              {directors.length > 0 ? (
                <ul className="mt-1.5 space-y-2">
                  {directors.map(({ member, key, context }) => (
                    <li key={member.id} className="flex items-center gap-2">
                      <Avatar member={member} size="xs" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-xs font-medium">
                          {member.name}
                        </span>
                        {context ? (
                          <span className="block text-[10px] capitalize text-base-content/55">
                            {context}
                          </span>
                        ) : null}
                      </span>
                      <KeyBadge musicalKey={key} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-1.5 text-xs text-base-content/55">
                  Ningún director tiene tono registrado.
                </p>
              )}
            </div>
          </div>

          {duration || song.hasHomeVersion ? (
            <div className="mt-4 flex flex-wrap gap-3 border-t border-base-300/60 pt-3 text-xs text-base-content/55">
              {duration ? (
                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {duration}
                </span>
              ) : null}
              {song.hasHomeVersion ? (
                <span className="inline-flex items-center gap-1.5">
                  <Home
                    className="h-3.5 w-3.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  Versión de casa
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}
