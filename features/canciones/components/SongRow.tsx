import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Avatar } from "@ui/AvatarStack";
import { KeyBadge } from "@ui/KeyBadge";
import type { Song } from "../types";
import { getArtistLabel, type SongDirector } from "../catalog";

type SongRowProps = {
  song: Song;
  directors: SongDirector[];
};

function DirectorStack({
  directors,
  showNames = false,
}: {
  directors: SongDirector[];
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
    </span>
  );
}

export function SongRow({ song, directors }: SongRowProps) {
  const originalKey = song.originalKey;
  const keyTitle = originalKey
    ? `Tono original: ${originalKey.note} (${originalKey.symbol})`
    : "Tono original: sin registrar";

  return (
    <li className="border-b border-base-300/60 last:border-b-0">
      <Link
        href={`/dashboard/canciones/${song.id}`}
        className="grid w-full grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 px-4 py-3 text-left transition hover:bg-base-200/50 sm:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_auto_auto] sm:px-5 sm:py-2.5"
      >
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-base-content/85">
            {song.title}
          </span>
          <span className="mt-0.5 flex min-w-0 items-center gap-2">
            <span className="truncate text-xs text-base-content/55">
              {getArtistLabel(song.artist)}
            </span>
            <span className="flex min-w-0 sm:hidden">
              <DirectorStack directors={directors} />
            </span>
          </span>
        </span>

        <span className="hidden min-w-0 items-center sm:flex">
          <DirectorStack directors={directors} showNames />
        </span>

        <span className="justify-self-end">
          {originalKey ? (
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

        <ChevronRight
          className="h-4 w-4 shrink-0 text-base-content/35"
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </Link>
    </li>
  );
}
