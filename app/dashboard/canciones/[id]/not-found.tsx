import Link from "next/link";
import { SearchX } from "lucide-react";

export default function SongNotFound() {
  return (
    <main
      id="contenido"
      className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-6"
    >
      <div className="mt-10 rounded-3xl border border-dashed border-base-300 bg-base-100/70 px-6 py-12 text-center">
        <SearchX
          className="mx-auto h-8 w-8 text-base-content/30"
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className="mt-3 text-sm font-semibold">
          No encontramos esa canción
        </p>
        <p className="mt-1 text-xs text-base-content/55">
          Puede que se haya eliminado o que el enlace esté mal escrito.
        </p>
        <Link
          href="/dashboard/canciones"
          className="btn btn-primary mt-4 rounded-full"
        >
          Volver al catálogo
        </Link>
      </div>
    </main>
  );
}
