import type { Member } from "@features/equipo/types";
import type { MusicalKey, Song } from "./types";

export type SongDirector = {
  member: Member;
  key: MusicalKey;
  context?: "acústico" | "banda";
};

export const UNKNOWN_ARTIST = "Desconocido";

export const MUSICAL_KEY_OPTIONS = [
  { note: "Do", symbol: "C" },
  { note: "Do#", symbol: "C#" },
  { note: "Re", symbol: "D" },
  { note: "Re#", symbol: "D#" },
  { note: "Mi", symbol: "E" },
  { note: "Fa", symbol: "F" },
  { note: "Fa#", symbol: "F#" },
  { note: "Sol", symbol: "G" },
  { note: "Sol#", symbol: "G#" },
  { note: "La", symbol: "A" },
  { note: "La#", symbol: "A#" },
  { note: "Si", symbol: "B" },
] as const;

const NOTE_ORDER: string[] = MUSICAL_KEY_OPTIONS.map((key) => key.note);

export function getKeySymbol(note: string): string | null {
  return (
    MUSICAL_KEY_OPTIONS.find((key) => key.note === note)?.symbol ?? null
  );
}

const titleCollator = new Intl.Collator("es", { sensitivity: "base" });

export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function getArtistLabel(artist: string): string {
  return artist === UNKNOWN_ARTIST ? "Sin artista" : artist;
}

export function formatSongDuration(seconds: number): string {
  if (seconds <= 0) {
    return "Sin duración";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function formatSongDate(timestamp: number): string {
  return new Intl.DateTimeFormat("es", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(timestamp));
}

export function getYouTubeSearchUrl(title: string, artist: string): string {
  const query = artist === UNKNOWN_ARTIST ? title : `${title} ${artist}`;

  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}

export function formatSongDurationInput(seconds: number): string {
  if (seconds <= 0) {
    return "";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}

export function parseSongDurationInput(value: string): number | null {
  const trimmed = value.trim();

  if (!trimmed) {
    return 0;
  }

  const match = trimmed.match(/^(\d{1,3}):([0-5]\d)$/);

  if (!match) {
    return null;
  }

  const total = Number(match[1]) * 60 + Number(match[2]);

  return total <= 86_400 ? total : null;
}

export function formatDateInput(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}

export function parseDateInput(
  value: string,
): { valid: true; timestamp: number | null } | { valid: false } {
  const trimmed = value.trim();

  if (!trimmed) {
    return { valid: true, timestamp: null };
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return { valid: false };
  }

  const date = new Date(`${trimmed}T12:00:00.000Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== trimmed
  ) {
    return { valid: false };
  }

  return { valid: true, timestamp: date.getTime() };
}

export function getSongDirectors(
  song: Song,
  memberById: Map<string, Member>,
): SongDirector[] {
  return song.directorKeys
    .flatMap((directorKey) => {
      const member = memberById.get(directorKey.directorId);

      if (!member) {
        return [];
      }

      return [
        {
          member,
          key: directorKey.key,
          context: directorKey.context,
        },
      ];
    })
    .sort((a, b) => a.member.name.localeCompare(b.member.name, "es"));
}

export function getDirectors(
  songs: Song[],
  memberById: Map<string, Member>,
): Member[] {
  const directorIds = new Set<string>();

  for (const song of songs) {
    for (const directorKey of song.directorKeys) {
      directorIds.add(directorKey.directorId);
    }
  }

  return [...directorIds]
    .map((directorId) => memberById.get(directorId))
    .filter((member): member is Member => Boolean(member))
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}

export function getArtists(songs: Song[]): string[] {
  return [...new Set(songs.map((song) => song.artist))].sort((a, b) => {
    if (a === UNKNOWN_ARTIST) {
      return 1;
    }

    if (b === UNKNOWN_ARTIST) {
      return -1;
    }

    return a.localeCompare(b, "es");
  });
}

export function getCatalogKeys(songs: Song[]): MusicalKey[] {
  const keysByNote = new Map<string, MusicalKey>();

  for (const song of songs) {
    if (song.originalKey) {
      keysByNote.set(song.originalKey.note, song.originalKey);
    }

    for (const directorKey of song.directorKeys) {
      keysByNote.set(directorKey.key.note, directorKey.key);
    }
  }

  return [...keysByNote.values()].sort((a, b) => {
    const aIndex = NOTE_ORDER.indexOf(a.note);
    const bIndex = NOTE_ORDER.indexOf(b.note);

    if (aIndex === -1 || bIndex === -1) {
      return a.note.localeCompare(b.note, "es");
    }

    return aIndex - bIndex;
  });
}

export function songMatchesSearch(
  song: Song,
  normalizedQuery: string,
  memberById: Map<string, Member>,
): boolean {
  if (!normalizedQuery) {
    return true;
  }

  const directorNames = song.directorKeys
    .map((directorKey) => memberById.get(directorKey.directorId)?.name ?? "")
    .join(" ");

  return normalizeSearch(
    `${song.title} ${song.artist} ${directorNames}`,
  ).includes(normalizedQuery);
}

export function getSongInitial(title: string): string {
  const normalized = normalizeSearch(title).replace(/^[^a-z0-9]+/, "");
  const first = normalized.charAt(0).toUpperCase();

  return /[a-z]/i.test(first) ? first : "#";
}

export function groupSongsByLetter(
  songs: Song[],
): Array<{ letter: string; songs: Song[] }> {
  const groups = new Map<string, Song[]>();

  for (const song of songs) {
    const letter = getSongInitial(song.title);
    const group = groups.get(letter) ?? [];
    group.push(song);
    groups.set(letter, group);
  }

  return [...groups.entries()]
    .map(([letter, groupedSongs]) => ({
      letter,
      songs: groupedSongs.sort((a, b) =>
        titleCollator.compare(a.title, b.title),
      ),
    }))
    .sort((a, b) => {
      if (a.letter === "#") {
        return 1;
      }

      if (b.letter === "#") {
        return -1;
      }

      return a.letter.localeCompare(b.letter, "es");
    });
}
