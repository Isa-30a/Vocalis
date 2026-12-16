import { FileText } from "lucide-react";
import { parseLyrics } from "../lyrics";
import { LyricsContent } from "./LyricsContent";

type LyricsSectionProps = {
  lyrics: string | null;
};

export function LyricsSection({ lyrics }: LyricsSectionProps) {
  const hasLyrics = Boolean(lyrics?.trim());
  const blocks = hasLyrics && lyrics ? parseLyrics(lyrics) : [];

  return (
    <section
      aria-labelledby="lyrics-title"
      className="card border border-base-300 bg-base-100 shadow-sm"
    >
      <div className="card-body gap-3 p-4 sm:p-5">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
            <FileText
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </span>
          <h2 id="lyrics-title" className="text-sm font-semibold">
            Letra
          </h2>
        </div>

        {hasLyrics ? (
          <LyricsContent blocks={blocks} />
        ) : (
          <p className="text-sm text-base-content/55">
            Todavía no hay letra registrada para esta canción.
          </p>
        )}
      </div>
    </section>
  );
}
