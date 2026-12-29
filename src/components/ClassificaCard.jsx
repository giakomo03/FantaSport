export function Squadra({ pos, nome, punti }) {
  let stile = 'border border-indigo-100 font-semibold'
  if (pos === 1) stile = 'bg-indigo-600 font-semibold text-white'
  if (!nome) stile = 'border border-dashed border-indigo-200 text-slate-400'

  return (
    <li className={`flex h-11 items-center gap-3 rounded-xl px-4 text-lg ${stile}`}>
      <span className="w-8 text-lg font-extrabold">{pos}°</span>
      <span className="flex-1">{nome || 'Posto libero'}</span>
      <span>{punti}</span>
    </li>
  )
}

function ClassificaCard({ titolo, children }) {
  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl">
      <h2 className="flex min-h-10 items-center text-2xl font-extrabold uppercase text-indigo-950">
        {titolo}
      </h2>
      <ol className="mt-4 space-y-1.5">{children}</ol>
    </section>
  )
}

export default ClassificaCard