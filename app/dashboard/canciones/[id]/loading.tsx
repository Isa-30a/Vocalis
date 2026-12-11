export default function SongDetailLoading() {
  return (
    <>
      <span role="status" className="sr-only">
        Cargando canción…
      </span>

      <main
        aria-hidden="true"
        id="contenido"
        className="mx-auto w-full max-w-4xl px-4 pb-12 sm:px-6"
      >
        <div className="pt-8 sm:pt-10">
          <div className="skeleton h-5 w-24 rounded-full" />
          <div className="skeleton mt-4 h-3 w-16 rounded-full" />
          <div className="skeleton mt-2 h-9 w-72 max-w-full rounded-full" />
          <div className="skeleton mt-2 h-4 w-40 rounded-full" />
          <div className="mt-4 flex gap-2">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-6 w-24 rounded-full" />
          </div>
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
          <div className="card border border-base-300 bg-base-100 shadow-sm">
            <div className="card-body gap-3 p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <div className="skeleton h-8 w-8 rounded-full" />
                <div className="skeleton h-3.5 w-16 rounded-full" />
              </div>
              <div className="space-y-2 pt-1">
                {[0, 1, 2, 3, 4, 5].map((line) => (
                  <div
                    key={line}
                    className="skeleton h-3 rounded-full"
                    style={{ width: `${90 - line * 8}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {[0, 1].map((card) => (
              <div
                key={card}
                className="card border border-base-300 bg-base-100 shadow-sm"
              >
                <div className="card-body gap-3 p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <div className="skeleton h-8 w-8 rounded-full" />
                    <div className="skeleton h-3.5 w-28 rounded-full" />
                  </div>
                  <div className="skeleton h-5 w-32 rounded-full" />
                  <div className="skeleton h-3 w-40 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
