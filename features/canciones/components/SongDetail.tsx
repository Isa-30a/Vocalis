import type { SongDirector } from "../catalog";
import type { SongDetail as SongDetailType } from "../types";
import { DirectorKeysSection } from "./DirectorKeysSection";
import { LastSungSection } from "./LastSungSection";
import { LyricsSection } from "./LyricsSection";
import { SongDetailHeader } from "./SongDetailHeader";

type SongDetailProps = {
  song: SongDetailType;
  directors: SongDirector[];
  churchYouTubeUrl: string | null;
};

export function SongDetail({
  song,
  directors,
  churchYouTubeUrl,
}: SongDetailProps) {
  return (
    <div className="pt-8 sm:pt-10">
      <SongDetailHeader song={song} />

      <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-start">
        <LyricsSection lyrics={song.lyrics} />

        <div className="space-y-4">
          <LastSungSection
            song={song}
            churchYouTubeUrl={churchYouTubeUrl}
          />
          <DirectorKeysSection directors={directors} />
        </div>
      </div>
    </div>
  );
}
