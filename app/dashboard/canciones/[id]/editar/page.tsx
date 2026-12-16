import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getArtistLabel } from "@features/canciones/catalog";
import { SongEditForm } from "@features/canciones/components/SongEditForm";
import { getSongDetail } from "@features/canciones/queries";

type EditSongPageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: EditSongPageProps): Promise<Metadata> {
  const { id } = await params;
  const song = await getSongDetail(id);

  if (!song) {
    return { title: "Canción no encontrada — Vocalis" };
  }

  return {
    title: `Editar ${song.title} — Vocalis`,
    description: `Edita la información y la letra de ${song.title}.`,
  };
}

export default async function EditSongPage({ params }: EditSongPageProps) {
  const { id } = await params;
  const song = await getSongDetail(id);

  if (!song) {
    notFound();
  }

  return (
    <main
      id="contenido"
      className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-6"
    >
      <div className="pt-8 sm:pt-10">
        <Link
          href={`/dashboard/canciones/${song.id}`}
          className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-base-content/55 transition hover:bg-base-200 hover:text-base-content"
        >
          <ArrowLeft
            className="h-3.5 w-3.5"
            strokeWidth={2}
            aria-hidden="true"
          />
          Volver a la canción
        </Link>

        <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
          Editar canción
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
          {song.title}
        </h1>
        <p className="mt-1 text-sm text-base-content/60">
          {getArtistLabel(song.artist)}
        </p>
      </div>

      <div className="mt-5">
        <SongEditForm key={song.id} song={song} />
      </div>
    </main>
  );
}
