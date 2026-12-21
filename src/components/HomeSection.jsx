function HomeSection({ titolo, bottone, colore, children }) {
  return (
    <section className={`rounded-2xl border-2 border-current bg-white p-6 shadow-md ${colore}`}>
      <h2 className="text-center text-2xl font-extrabold uppercase">{titolo}</h2>

      <div className="mt-4 min-h-24 text-center text-slate-700">{children}</div>

      <div className="mt-4 flex justify-end">
        <button className="rounded-lg border-2 border-current px-4 py-1 text-sm font-bold uppercase hover:bg-slate-100">
          {bottone}
        </button>
      </div>
    </section>
  )
}

export default HomeSection