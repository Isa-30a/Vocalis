import type { Metadata } from "next";
import { AppHeader } from "@/components/layout/AppHeader";
import { SongCatalog } from "@features/canciones/components/SongCatalog";
import { getSongs } from "@features/canciones/queries";
import { getMembers } from "@features/equipo/queries";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Canciones — Vocalis",
  description:
    "Explora el repertorio de tu equipo con el tono original y el tono de cada director.",
};

export default async function SongsPage() {
  const user = await requireUser("/dashboard/canciones");
  const [songs, members] = await Promise.all([getSongs(), getMembers()]);

  return (
    <div className="min-h-screen">
      <AppHeader user={user} wide />

      <main
        id="contenido"
        className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6"
      >
        <SongCatalog songs={songs} members={members} />
      </main>
    </div>
  );
}
