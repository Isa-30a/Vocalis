export default function EditSongLoading() {
  return (
    <>
      <span role="status" className="sr-only">
        Cargando formulario…
      </span>

      <main
        aria-hidden="true"
        id="contenido"
        className="mx-auto w-full max-w-3xl px-4 pb-12 sm:px-6"
      >
        <div className="pt-8 sm:pt-10">
          <div className="skeleton h-5 w-36 rounded-full" />
          <div className="skeleton mt-4 h-3 w-24 rounded-full" />
          <div className="skeleton mt-2 h-9 w-72 max-w-full rounded-full" />
          <div className="skeleton mt-2 h-4 w-40 rounded-full" />
        </div>

        <div className="mt-5 space-y-5">
          {[0, 1, 2].map((card) => (
            <div
              key={card}
              className="card border border-base-300 bg-base-100 shadow-sm"
            >
              <div className="card-body gap-4 p-4 sm:p-5">
                <div className="skeleton h-4 w-40 rounded-full" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="skeleton h-11 w-full rounded-xl sm:col-span-2" />
                  <div className="skeleton h-11 w-full rounded-xl" />
                  <div className="skeleton h-11 w-full rounded-xl" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
