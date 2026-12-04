import { VocalisMark } from "@/components/brand/VocalisMark";
import { VocalisWordmark } from "@/components/brand/VocalisWordmark";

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
                <div className="skeleton h-8 w-20 rounded-full" />
                <div className="skeleton h-8 w-28 rounded-full" />
              </div>
              <div className="skeleton h-7 w-7 rounded-full" />
            </div>
          </div>
        </header>

        <main
          id="contenido"
          className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6"
        >
          <div className="pt-8 sm:pt-10">
            <div className="skeleton h-3 w-20 rounded-full" />
            <div className="skeleton mt-3 h-9 w-44 rounded-full" />
            <div className="skeleton mt-3 h-4 w-80 max-w-full rounded-full" />
          </div>

          <div className="card mt-5 border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body gap-0 p-4 sm:p-5">
              <div className="skeleton h-11 w-full rounded-2xl" />

              <div className="mt-3 flex gap-2 overflow-hidden">
                <div className="skeleton h-10 w-24 shrink-0 rounded-full" />
                <div className="skeleton h-10 w-24 shrink-0 rounded-full" />
                <div className="skeleton h-10 w-28 shrink-0 rounded-full" />
                <div className="skeleton h-10 w-24 shrink-0 rounded-full" />
              </div>

              <div className="skeleton mt-3 h-3 w-48 rounded-full" />

              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <div className="skeleton h-11 w-full rounded-full sm:w-44" />
                <div className="skeleton h-11 w-full rounded-full sm:w-40" />
              </div>

              <div className="skeleton mt-4 h-3 w-24 rounded-full" />
            </div>
          </div>

          <div className="mt-5 space-y-4">
            {[0, 1, 2].map((section) => (
              <section key={section}>
                <div className="flex items-center justify-between px-1 py-2">
                  <div className="skeleton h-3 w-3 rounded-full" />
                  <div className="skeleton h-3 w-5 rounded-full" />
                </div>

                <div className="card mt-1 overflow-hidden border border-base-300 bg-base-100 shadow-sm">
                  {[0, 1, 2, 3].map((row) => (
                    <div
                      key={row}
                      className="flex items-center gap-3 border-b border-base-300/60 px-4 py-3 last:border-b-0 sm:px-5 sm:py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="skeleton h-3.5 w-2/5 rounded-full" />
                        <div className="skeleton mt-2 h-2.5 w-1/4 rounded-full" />
                      </div>
                      <div className="skeleton h-6 w-12 rounded-full" />
                      <div className="skeleton h-4 w-4 rounded-full" />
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
