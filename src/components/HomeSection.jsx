function HomeSection({ titolo, bottone, colore, immagine, alt = '', children }) {
  return (
    <section className={`rounded-2xl border-2 border-current bg-current/10 p-6 shadow-md ${colore}`}>
      
      <div className="mt-4 flex flex-col items-center gap-6 md:flex-row">
        {immagine && (
          <img
            src={immagine}
            alt={alt}
            className="h-48 w-full rounded-xl object-cover md:w-72"
          />
        )}

        <div className="flex-1 text-center">
          <h2 className="text-2xl font-extrabold uppercase">{titolo}</h2>
          <div className="flex-1 text-center text-xl mt-6 text-slate-700">{children}</div>
        </div>
      </div>

      <div className="mt-4 flex justify-end">
        <button className="rounded-lg border-2 border-current px-4 py-1 text-sm font-bold uppercase hover:bg-slate-100">
          {bottone}
        </button>
      </div>
    </section>
  )
}

export default HomeSection