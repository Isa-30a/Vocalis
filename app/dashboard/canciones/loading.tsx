export default function SongsLoading() {
  return (
    <>
      <span role="status" className="sr-only">
        Cargando canciones…
      </span>

      <main
        aria-hidden="true"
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

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              <div className="skeleton h-11 w-full rounded-full" />
              <div className="skeleton h-11 w-full rounded-full" />
            </div>

            <div className="skeleton mt-3 h-3 w-24 rounded-full" />
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[0, 1, 2].map((section) => (
            <section key={section}>
              <div className="flex items-center gap-2.5 px-1 py-2">
                <div className="skeleton h-6 w-6 rounded-full" />
                <div className="h-px flex-1 bg-base-300/60" />
                <div className="skeleton h-2.5 w-16 rounded-full" />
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
    </>
  );
}
