import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getArtistLabel,
  getSongDirectors,
} from "@features/canciones/catalog";
import { Toast } from "@/components/ui/Toast";
import { SongDetail } from "@features/canciones/components/SongDetail";
import { CHURCH_YOUTUBE_URL } from "@features/canciones/config";
import { getSongDetail } from "@features/canciones/queries";
import { getMembers } from "@features/equipo/queries";

type SongPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({
  params,
}: SongPageProps): Promise<Metadata> {
  const { id } = await params;
  const song = await getSongDetail(id);

  if (!song) {
    return {
      title: "Canción no encontrada — Vocalis",
    };
  }

  return {
    title: `${song.title} — Vocalis`,
    description: `${song.title} de ${getArtistLabel(
      song.artist,
    )}. Letra, tono y última vez cantada.`,
  };
}

export default async function SongPage({
  params,
  searchParams,
}: SongPageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const showSavedToast = query.saved === "1";
  const [song, members] = await Promise.all([
    getSongDetail(id),
    getMembers(),
  ]);

  if (!song) {
    notFound();
  }

  const memberById = new Map(
    members.map((member) => [member.id, member]),
  );
  const directors = getSongDirectors(song, memberById);

  return (
    <>
      <main
        id="contenido"
        className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-6"
      >
        <SongDetail
          song={song}
          directors={directors}
          churchYouTubeUrl={CHURCH_YOUTUBE_URL}
        />
      </main>
      {showSavedToast ? (
        <Toast
          message="Cambios guardados correctamente."
          variant="success"
          trigger={`${song.id}:saved`}
          clearQueryParam="saved"
        />
      ) : null}
    </>
  );
}
