import { useState } from 'react'

// Tutti i campi possibili: compaiono solo quelli presenti nei dati
const CAMPI = [
  { chiave: 'pos', titolo: 'Pos.', stile: 'text-left text-lg font-extrabold text-red-900' },
  { chiave: 'pilota', titolo: 'Pilota', stile: 'text-left font-bold text-indigo-950' },
  { chiave: 'scuderia', titolo: 'Scuderia', stile: 'text-left text-slate-500' },
  { chiave: 'tempo', titolo: 'Tempo', stile: 'text-right text-slate-600' },
  { chiave: 'vittorie', titolo: 'Vittorie', stile: 'text-right text-slate-600' },
  { chiave: 'punti', titolo: 'Punti', stile: 'text-right font-bold text-indigo-950' },
]

function TabellaSchede({ titolo, schede, compatta = false }) {
  const [attiva, setAttiva] = useState(0)
  const { righe } = schede[attiva]

  // in modalità compatta la scuderia va sotto il nome del pilota
  const scuderiaSotto = compatta && righe.some((r) => r.pilota)
  const colonne = CAMPI.filter(
    (c) =>
      righe.some((r) => r[c.chiave] !== undefined) &&
      !(scuderiaSotto && c.chiave === 'scuderia'),
  )

  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-extrabold uppercase text-indigo-950">{titolo}</h2>

        <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1">
          {schede.map((scheda, i) => (
            <button
              key={scheda.nome}
              type="button"
              onClick={() => setAttiva(i)}
              className={`cursor-pointer rounded-lg px-4 py-2 text-sm font-bold ${
                i === attiva ? 'bg-red-900 text-white' : 'text-slate-600 hover:bg-white'
              }`}
            >
              {scheda.nome}
            </button>
          ))}
        </div>
      </div>

      <div key={attiva} className="mt-4 max-h-[510px] overflow-auto">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 bg-white">
            <tr className="text-[11px] uppercase tracking-wider text-slate-400">
              {colonne.map((c) => (
                <th
                  key={c.chiave}
                  className={`px-2 pb-2 ${c.stile.includes('text-right') ? 'text-right' : 'text-left'}`}
                >
                  {c.titolo}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {righe.map((r) => (
              <tr key={r.pilota ?? r.scuderia} className="h-12 border-t border-slate-100 text-sm">
                {colonne.map((c) => (
                  <td key={c.chiave} className={`px-2 ${c.stile}`}>
                    {c.chiave === 'pos' && r.pos !== 'NC' ? `${r.pos}°` : r[c.chiave]}
                    {c.chiave === 'pilota' && scuderiaSotto && (
                      <div className="text-xs font-normal text-slate-500">{r.scuderia}</div>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default TabellaSchede