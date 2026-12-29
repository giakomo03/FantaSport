function HomeLegaCard({ titolo, bottone, lista }) {
  return (
    <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl">
      <div className="flex min-h-10 items-center justify-between">
        <h2 className="text-2xl font-extrabold uppercase text-indigo-950">{titolo}</h2>
        {bottone && (
          <button type="button" aria-label="Modifica rosa" className="h-10 w-10 cursor-pointer rounded-xl bg-indigo-600 text-lg text-white hover:bg-indigo-700">
            {bottone}
          </button>
        )}
      </div>

      <table className="mt-4 w-full">
        <thead>
          <tr className="border-b-2 border-indigo-100 text-xs uppercase text-slate-500">
            <th className="pb-2 text-left">Nome</th>
            <th className="pb-2 text-right">Statistiche</th>
          </tr>
        </thead>
        <tbody>
          {lista.map((g) => (
            <tr key={g.nome} className="h-14 border-b border-slate-100">
              <td>
                <span className="flex items-center gap-3 text-lg font-semibold">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${g.ruolo === 'C' ? 'bg-green-800' : 'bg-red-800'}`}>
                    {g.ruolo}
                  </span>
                  {g.nome}
                </span>
              </td>
              <td className="text-right text-base text-slate-600">{g.stat}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}

export default HomeLegaCard