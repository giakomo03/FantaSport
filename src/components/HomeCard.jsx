function HomeCard({ titolo, bottone, colore, immagine, alt = '', children }) {
  let mostraBottone = true;
  if (bottone === undefined || bottone === null || bottone === '') {
    mostraBottone = false;
  }
  
  return (
    <section className={`flex flex-col items-center gap-6 rounded-3xl bg-current p-6 shadow-xl sm:flex-row ${colore}`}>
      {immagine && (
        <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-white">
          <img src={immagine} alt={alt} className="h-24 w-24 object-contain" />
        </div>
      )}

      <div className="flex w-full flex-1 flex-col gap-2 text-center sm:text-left">
        <h2 className="text-3xl font-bold uppercase leading-none text-white text-center">{titolo}</h2>
        <div className="text-white/85">{children}</div>
        {mostraBottone && (
          <button className="mt-2 w-full cursor-pointer rounded-xl bg-white py-3 text-sm font-bold hover:bg-white/90">
            {bottone}
          </button>
        )}
      </div>
    </section>
  )
}

export default HomeCard