import { FileText, Repeat2 } from "lucide-react";
import { parseLyrics, type LyricBlock } from "../lyrics";

type LyricsSectionProps = {
  lyrics: string | null;
};

function LyricBlockView({ block }: { block: LyricBlock }) {
  if (block.kind === "text") {
    return (
      <div className="whitespace-pre-wrap break-words text-sm leading-7 text-base-content/80">
        {block.lines.join("\n")}
      </div>
    );
  }

  if (block.kind === "reference") {
    return (
      <div className="flex flex-wrap items-center gap-1.5 text-xs text-base-content/55">
        <Repeat2
          className="h-3.5 w-3.5 shrink-0 text-primary"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        {block.targetId ? (
          <a
            href={`#${block.targetId}`}
            aria-label={`Ir a ${block.label}`}
            className="font-semibold text-primary hover:underline"
          >
            {block.label}
          </a>
        ) : (
          <span className="font-semibold">{block.label}</span>
        )}
        <span>
          · repetir
          {block.repeat > 1 ? ` ×${block.repeat}` : ""}
        </span>
      </div>
    );
  }

  return (
    <section
      id={block.id}
      className="scroll-mt-6 space-y-1.5"
      aria-label={block.label}
    >
      <div className="flex items-center gap-2">
        <h3 className="text-[10px] font-bold uppercase tracking-[0.16em] text-secondary">
          {block.label}
        </h3>
        {block.repeat > 1 ? (
          <span
            className="badge badge-ghost badge-sm font-mono text-[10px]"
            aria-label={`Se repite ${block.repeat} veces`}
          >
            ×{block.repeat}
          </span>
        ) : null}
      </div>
      <div className="whitespace-pre-wrap break-words text-sm leading-7 text-base-content/80">
        {block.lines.join("\n")}
      </div>
    </section>
  );
}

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
          <div className="space-y-4">
            {blocks.map((block, index) => (
              <LyricBlockView
                key={
                  block.kind === "section"
                    ? block.id
                    : `lyrics-block-${index}`
                }
                block={block}
              />
            ))}
          </div>
        ) : (
          <p className="text-sm text-base-content/55">
            Todavía no hay letra registrada para esta canción.
          </p>
        )}
      </div>
    </section>
  );
}
