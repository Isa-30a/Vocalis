export const KEY_MODES = ["major", "minor"] as const;

export type KeyMode = (typeof KEY_MODES)[number];

export type MusicalKey = {
  note: string;
  symbol: string;
  mode?: KeyMode;
};

export type DirectorKey = {
  directorId: string;
  key: MusicalKey;
  context?: "acústico" | "banda";
};

export type Song = {
  id: string;
  title: string;
  artist: string;
  originalKey: MusicalKey | null;
  durationSeconds: number;
  hasHomeVersion: boolean;
  directorKeys: DirectorKey[];
};

export type LastSungInfo = {
  at: number;
  source: "manual" | "setlist";
  serviceLabel?: string;
  setlistId?: string;
};

export type SongEditSummary = {
  actorName: string;
  createdAt: number;
};

export type SongDetail = Song & {
  lyrics: string | null;
  lastSung: LastSungInfo | null;
  lastSungOverrideAt: number | null;
  lastEdit: SongEditSummary | null;
};

export type SongSummary = Pick<
  Song,
  "id" | "title" | "artist" | "durationSeconds"
>;
