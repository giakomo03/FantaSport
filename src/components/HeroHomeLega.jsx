function HeroHomeLega({ titolo, immagine, alt = '', partecipanti }) {
  return (
    <section className="grid grid-cols-1 items-center gap-6 bg-indigo-950 px-6 py-6 md:grid-cols-[auto_auto] md:justify-center md:gap-200">
      <div className="flex items-center gap-6">
        {immagine && (
          <div className="flex h-40 w-40 shrink-0 items-center justify-center rounded-full border-1 border-indigo-600 bg-indigo-200 shadow-2xl">
            <img src={immagine} alt={alt} className="h-full w-full rounded-full object-cover" />
          </div>
        )}
        <h2 className="text-4xl font-extrabold uppercase text-white lg:text-5xl">{titolo}</h2>
      </div>

      <div className="rounded-2xl border border-indigo-400 bg-white/10 px-8 py-5 text-white md:justify-self-end">
        <h3 className="text-2xl font-extrabold uppercase">Info lega</h3>
        <p className="mt-2 text-xl">
          N. partecipanti: <strong className="text-3xl">{partecipanti}/10</strong>
        </p>
      </div>
    </section>
  )
}

export default HeroHomeLega