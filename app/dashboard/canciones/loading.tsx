import { VocalisMark } from "@/components/brand/VocalisMark";
import { VocalisWordmark } from "@/components/brand/VocalisWordmark";
import { Skeleton } from "@ui/Skeleton";

export default function SongsLoading() {
  return (
    <>
      <span role="status" className="sr-only">
        Cargando canciones…
      </span>

      <div aria-hidden="true" className="min-h-screen">
        <header className="border-b border-base-300/70 bg-base-100/80 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:h-16 sm:px-6">
            <div className="flex items-center gap-2">
              <VocalisMark className="h-8 w-auto sm:h-9" />
              <VocalisWordmark className="text-xl sm:text-2xl" />
            </div>

            <div className="flex items-center gap-1 sm:gap-3">
              <div className="hidden items-center gap-1 md:flex">
                <Skeleton className="h-8 w-20" />
                <Skeleton className="h-8 w-28" />
              </div>
              <Skeleton className="h-7 w-7" />
            </div>
          </div>
        </header>

        <main
          id="contenido"
          className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6"
        >
          <div className="pt-8 sm:pt-10">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="mt-3 h-9 w-44" />
            <Skeleton className="mt-3 h-4 w-80 max-w-full" />
          </div>

          <div className="mt-5 rounded-3xl border border-base-300 bg-base-100 p-4 shadow-sm sm:p-5">
            <Skeleton className="h-11 w-full rounded-2xl" />

            <div className="mt-3 flex gap-2 overflow-hidden">
              <Skeleton className="h-10 w-24 shrink-0" />
              <Skeleton className="h-10 w-24 shrink-0" />
              <Skeleton className="h-10 w-28 shrink-0" />
              <Skeleton className="h-10 w-24 shrink-0" />
            </div>

            <Skeleton className="mt-3 h-3 w-48" />

            <div className="mt-3 grid grid-cols-2 gap-2 sm:flex">
              <Skeleton className="col-span-2 h-11 w-full sm:w-40" />
              <Skeleton className="h-11 w-full sm:w-36" />
              <Skeleton className="h-11 w-full sm:w-32" />
            </div>

            <Skeleton className="mt-4 h-3 w-24" />
          </div>

          <div className="mt-5 space-y-4">
            {[0, 1, 2].map((section) => (
              <section key={section}>
                <div className="flex items-center justify-between px-1 py-2">
                  <Skeleton className="h-3 w-3" />
                  <Skeleton className="h-3 w-5" />
                </div>

                <div className="mt-1 overflow-hidden rounded-3xl border border-base-300 bg-base-100 shadow-sm">
                  {[0, 1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="flex items-center gap-3 border-b border-base-300/60 px-4 py-3 last:border-b-0 sm:px-5 sm:py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <Skeleton className="h-3.5 w-2/5" />
                        <Skeleton className="mt-2 h-2.5 w-1/4" />
                      </div>
                      <Skeleton className="h-6 w-12" />
                      <Skeleton className="h-4 w-4" />
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
