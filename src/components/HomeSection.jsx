function HomeSection({ titolo, bottone, colore = 'text-indigo-600', immagine, alt = '', children }) {
  return (
    <section className="mx-auto pb-12">
      <div className={`flex flex-col items-center gap-10 rounded-3xl border border-indigo-100 bg-white p-10 shadow-xl md:flex-row ${colore}`}>
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-6xl font-extrabold uppercase leading-none text-indigo-950">{titolo}</h2>
          <div className="mt-4 text-lg text-slate-700">{children}</div>
        </div>

        <div className="flex w-full max-w-150 shrink-0 flex-col gap-3">
          {immagine && (
            <img src={immagine} alt={alt} className="h-60 w-full rounded-xl object-cover" />
          )}
          <button className="cursor-pointer rounded-xl bg-current py-3 text-sm font-bold hover:opacity-90">
            <span className="text-white">{bottone}</span>
          </button>
        </div>
      </div>
    </section>
  )
}

export default HomeSection