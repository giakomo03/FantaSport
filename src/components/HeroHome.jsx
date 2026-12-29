function HeroHome({ titolo, immagine, alt = '', children }) {
  return (
    <section className={`flex justify-center bg-indigo-950 px-5 py-5`}>
        <div className="grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div className="text-left">
                <h2 className="text-3xl font-extrabold uppercase text-white">{titolo}</h2>
                <div className="mt-6 text-lg text-indigo-100">{children}</div>
            </div>
            
            {immagine && (
                <div className="flex aspect-square w-full max-w-60 items-center justify-center justify-self-center rounded-full border-1 border-indigo-600 bg-indigo-200 p-4 shadow-2xl">
                    <img src={immagine} alt={alt} className="h-auto w-[84%] object-contain" />
                </div>
            )}
      </div>
    </section>
  )
}

export default HeroHome