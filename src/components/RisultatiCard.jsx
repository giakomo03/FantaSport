const PARTITE = [
  { ora: "12:30", casa: "Juventus", ospite: "Inter", risultato: "3 - 0", stato: "FT" },
  { ora: "15:00", casa: "Milan", ospite: "Roma", risultato: "1 - 1", stato: "FT" },
  { ora: "15:00", casa: "Napoli", ospite: "Atalanta", risultato: "2 - 1", stato: "FT" },
  { ora: "18:00", casa: "Lazio", ospite: "Fiorentina", risultato: "0 - 2", stato: "FT" },
  { ora: "18:00", casa: "Bologna", ospite: "Torino", risultato: "1 - 0", stato: "FT" },
  { ora: "20:45", casa: "Como", ospite: "Genoa", risultato: "2 - 2", stato: "FT" },
]

export default function RisultatiCard() {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80">
      <div className="mb-5 flex items-center gap-2">
        <div className="grid flex-1 grid-cols-3 rounded-xl bg-slate-100 p-1">
          <span className="rounded-lg py-2 text-center text-sm font-semibold text-slate-700">
            Ieri
          </span>
          <span className="rounded-lg bg-[#196f2d] py-2 text-center text-sm font-semibold text-white shadow-sm">
            Oggi
          </span>
          <span className="rounded-lg py-2 text-center text-sm font-semibold text-slate-700">
            Domani
          </span>
        </div>

        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4c35e6] text-white">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
        </div>
      </div>

      {/* Intestazione */}
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
          RISULTATI DEL 20 DICEMBRE
        </h2>
        <span className="shrink-0 text-xs text-slate-400">Dati di esempio</span>
      </div>

      {/* Lista partite */}
      <div className="divide-y divide-slate-100">
        {PARTITE.map((partita, idx) => (
          <div
            key={`${partita.casa}-${partita.ospite}-${idx}`}
            className="grid grid-cols-[52px_1fr_84px_1fr] items-center gap-2 py-3.5 text-sm sm:grid-cols-[64px_1fr_96px_1fr] sm:gap-3"
          >
            <span className="text-xs font-medium text-slate-400 tabular-nums">
              {partita.ora}
            </span>

            <span className="truncate text-right font-semibold text-slate-900">
              {partita.casa}
            </span>

            <div className="flex flex-col items-center justify-center leading-none">
              <span className="mb-1 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                {partita.stato}
              </span>
              <span className="text-lg font-black tracking-tight text-slate-950 tabular-nums sm:text-xl">
                {partita.risultato}
              </span>
            </div>

            <span className="truncate text-left font-semibold text-slate-900">
              {partita.ospite}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}