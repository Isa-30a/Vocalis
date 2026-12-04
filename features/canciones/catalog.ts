import type { Member } from "@features/equipo/types";
import type { MusicalKey, Song } from "./types";

export type SongDirector = {
  member: Member;
  key: MusicalKey;
  context?: "acústico" | "banda";
};

export const UNKNOWN_ARTIST = "Desconocido";

const NOTE_ORDER = [
  "Do",
  "Do#",
  "Re",
  "Re#",
  "Mi",
  "Fa",
  "Fa#",
  "Sol",
  "Sol#",
  "La",
  "La#",
  "Si",
];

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

export function keysDiffer(a: MusicalKey, b: MusicalKey): boolean {
  return (
    a.note !== b.note || (a.mode ?? "major") !== (b.mode ?? "major")
  );
}

export function songHasKeyVariation(
  song: Song,
  directorId: string | null = null,
): boolean {
  const originalKey = song.originalKey;

  if (directorId) {
    const directorKey = getSongKey(song, directorId);

    return Boolean(
      originalKey && directorKey && keysDiffer(directorKey, originalKey),
    );
  }

  const directorKeys = song.directorKeys.map((directorKey) => directorKey.key);

  if (originalKey) {
    return directorKeys.some((key) => keysDiffer(key, originalKey));
  }

  return (
    new Set(directorKeys.map((key) => `${key.note}|${key.mode ?? "major"}`))
      .size > 1
  );
}

export function getSongKey(
  song: Song,
  directorId: string | null,
): MusicalKey | null {
  if (!directorId) {
    return song.originalKey;
  }

  return (
    song.directorKeys.find(
      (directorKey) => directorKey.directorId === directorId,
    )?.key ?? null
  );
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

export function formatSongDuration(seconds: number): string | null {
  if (seconds <= 0) {
    return null;
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}
