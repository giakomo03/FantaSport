function MarcatoriCard({ titolo, lista }) {
    const haValore = (campo) => lista.some((r) => r[campo] != null && r[campo] !== "");

    const mostraSquadra = haValore("squadra");
    const mostraPresenze = haValore("presenze");
    const mostraAssist = haValore("assist");
    const mostraGol = haValore("gol");

    return (
        <section className="rounded-3xl border border-green-100 bg-white p-6 shadow-xl">
            <div className="flex min-h-8 items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold uppercase tracking-tight text-indigo-950">
                    {titolo}
                </h2>
            </div>

            <div className="mt-4 max-h-[662px] overflow-auto">
                <table className="w-full border-collapse">
                    <thead className="sticky top-0 bg-white">
                        <tr className="border-b border-green-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            <th className="w-14 pb-2 text-left">Pos.</th>
                            <th className="pb-2 text-left">Giocatore</th>
                            {mostraSquadra && <th className="pb-2 text-left">Squadra</th>}
                            {mostraPresenze && <th className="w-16 pb-2 text-right">Pres.</th>}
                            {mostraAssist && <th className="w-16 pb-2 text-right">Assist</th>}
                            {mostraGol && <th className="w-16 pb-2 text-right">Gol</th>}
                        </tr>
                    </thead>
                    <tbody>
                        {lista.map((r, index) => (
                            <tr
                                key={`${r.nome}-${index}`}
                                className="h-12 border-b border-slate-100 text-sm last:border-b-0"
                            >
                                <td className="text-lg font-extrabold text-green-800 tabular-nums">
                                    {r.pos}°
                                </td>
                                <td className="font-bold text-indigo-950">{r.nome}</td>
                                {mostraSquadra && (
                                    <td className="text-slate-500">{r.squadra ?? "—"}</td>
                                )}
                                {mostraPresenze && (
                                    <td className="text-right text-slate-600 tabular-nums">
                                        {r.presenze ?? "—"}
                                    </td>
                                )}
                                {mostraAssist && (
                                    <td className="text-right text-slate-600 tabular-nums">
                                        {r.assist ?? "—"}
                                    </td>
                                )}
                                {mostraGol && (
                                    <td className="text-right font-bold text-indigo-950 tabular-nums">
                                        {r.gol ?? "—"}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

          
        </section>
    );
}

export default MarcatoriCard;