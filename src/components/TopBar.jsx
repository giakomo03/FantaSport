const bottone = 'rounded-lg px-4 py-2 font-bold transition-colors'

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b-5 border-indigo-600 bg-white/90 backdrop-blur">
      <nav className="grid h-16 grid-cols-3 items-center px-6">
        <span className="justify-self-start text-4xl font-bold tracking-tight text-indigo-600">
          FantaSport
        </span>

        <div className="flex justify-center gap-8">
          <button className={`${bottone} text-green-800 text-2xl hover:bg-slate-100`}>
            Calcio
          </button>
          <button className={`${bottone} text-red-800 text-2xl hover:bg-slate-100`}>
            Formula 1
          </button>
        </div>

        <button
          className={`${bottone} justify-self-end border border-indigo-600 text-lg text-indigo-600 hover:bg-indigo-50`}>
          Accedi alla tua lega
        </button>
      </nav>
    </header>
  )
}