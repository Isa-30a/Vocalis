import { cache } from "react";
import { and, asc, desc, eq, isNotNull, lte } from "drizzle-orm";
import { getDb } from "@/db";
import {
  setlistItems,
  setlists,
  songAudio,
  songDirectorKeys,
  songs,
} from "@/db/schema";
import type { LastSungInfo, Song, SongDetail } from "./types";

type SongRow = typeof songs.$inferSelect;
type DirectorKeyRow = typeof songDirectorKeys.$inferSelect;

function toSong(row: SongRow, directorKeys: DirectorKeyRow[]): Song {
  return {
    id: row.id,
    title: row.title,
    artist: row.artist,
    originalKey:
      row.originalKeyNote && row.originalKeySymbol
        ? {
            note: row.originalKeyNote,
            symbol: row.originalKeySymbol,
            mode: row.originalKeyMode ?? undefined,
          }
        : null,
    durationSeconds: row.durationSeconds,
    hasHomeVersion: row.hasHomeVersion,
    directorKeys: directorKeys.map((directorKey) => ({
      directorId: directorKey.directorId,
      key: {
        note: directorKey.keyNote,
        symbol: directorKey.keySymbol,
        mode: directorKey.keyMode,
      },
      context: directorKey.context ?? undefined,
    })),
  };
}

export async function getSongs(): Promise<Song[]> {
  const db = getDb();
  const [songRows, keyRows] = await Promise.all([
    db.select().from(songs).orderBy(asc(songs.title)),
    db
      .select()
      .from(songDirectorKeys)
      .orderBy(asc(songDirectorKeys.songId), asc(songDirectorKeys.directorId)),
  ]);

  const keysBySong = new Map<string, DirectorKeyRow[]>();

  for (const keyRow of keyRows) {
    const current = keysBySong.get(keyRow.songId) ?? [];
    current.push(keyRow);
    keysBySong.set(keyRow.songId, current);
  }

  return songRows.map((song) => toSong(song, keysBySong.get(song.id) ?? []));
}

async function loadSongRecord(
  id: string,
): Promise<{ row: SongRow; directorKeys: DirectorKeyRow[] } | null> {
  const db = getDb();
  const [song] = await db.select().from(songs).where(eq(songs.id, id)).limit(1);

  if (!song) {
    return null;
  }

  const directorKeys = await db
    .select()
    .from(songDirectorKeys)
    .where(eq(songDirectorKeys.songId, id))
    .orderBy(asc(songDirectorKeys.directorId));

  return { row: song, directorKeys };
}

export async function getSongById(id: string): Promise<Song | null> {
  const record = await loadSongRecord(id);

  return record ? toSong(record.row, record.directorKeys) : null;
}

async function getLastSung(
  songId: string,
  manualOverride: Date | null,
): Promise<LastSungInfo | null> {
  if (manualOverride) {
    return { at: manualOverride.getTime(), source: "manual" };
  }

  const db = getDb();
  const [lastSung] = await db
    .select({
      setlistId: setlists.id,
      serviceLabel: setlists.serviceLabel,
      serviceAt: setlists.serviceAt,
    })
    .from(setlistItems)
    .innerJoin(setlists, eq(setlists.id, setlistItems.setlistId))
    .where(
      and(
        eq(setlistItems.songId, songId),
        isNotNull(setlists.serviceAt),
        lte(setlists.serviceAt, new Date()),
      ),
    )
    .orderBy(desc(setlists.serviceAt))
    .limit(1);

  if (!lastSung?.serviceAt) {
    return null;
  }

  return {
    at: lastSung.serviceAt.getTime(),
    source: "setlist",
    serviceLabel: lastSung.serviceLabel,
    setlistId: lastSung.setlistId,
  };
}

export const getSongDetail = cache(
  async (id: string): Promise<SongDetail | null> => {
    const record = await loadSongRecord(id);

    if (!record) {
      return null;
    }

    const lastSung = await getLastSung(id, record.row.lastSungOverrideAt);

    return {
      ...toSong(record.row, record.directorKeys),
      lyrics: record.row.lyrics,
      lastSung,
    };
  },
);

export async function getSongAudio(songId: string) {
  const db = getDb();

  return db
    .select()
    .from(songAudio)
    .where(eq(songAudio.songId, songId))
    .orderBy(asc(songAudio.createdAt));
}
