function F1ResultsCard({ titolo, lista }) {
    const mostraTempo = lista.some((r) => r.tempo != null && r.tempo !== "");
    const mostraPunti = lista.some((r) => r.punti != null && r.punti !== "");
    const mostraVittorie = lista.some((r) => r.vittorie != null && r.vittorie !== "");

    return (
        <section className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-xl">
            <div className="flex min-h-8 items-center justify-between gap-4">
                <h2 className="text-2xl font-extrabold uppercase tracking-tight text-indigo-950">
                    {titolo}
                </h2>
            </div>

            <div className="mt-4 max-h-[510px] overflow-auto">
                <table className="w-full border-collapse">
                    <thead className="sticky top-0 bg-white">
                        <tr className="border-b border-indigo-100 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            <th className="w-14 pb-2 text-left">Pos.</th>
                            <th className="pb-2 text-left">Pilota</th>
                            <th className="pb-2 text-left">Scuderia</th>
                            {mostraTempo && (
                                <th className="pb-2 text-right">Tempo</th>
                            )}
                            {mostraPunti && (
                                <th className="w-16 pb-2 text-right">Punti</th>
                            )}
                            {mostraVittorie && (
                                <th className="w-16 pb-2 text-right">Vittorie</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {lista.map((r, index) => (
                            <tr
                                key={`${r.pilota}-${index}`}
                                className="h-12 border-b border-slate-100 text-sm last:border-b-0"
                            >
                                <td className="text-lg font-extrabold text-red-900 tabular-nums">
                                    {r.pos === "NC" ? r.pos : `${r.pos}°`}
                                </td>
                                <td className="font-bold text-indigo-950">
                                    {r.pilota}
                                </td>
                                <td className="text-slate-500">
                                    {r.scuderia}
                                </td>
                                {mostraTempo && (
                                    <td className="text-right text-slate-600 tabular-nums">
                                        {r.tempo ?? "—"}
                                    </td>
                                )}
                                {mostraPunti && (
                                    <td className="text-right font-bold text-indigo-950 tabular-nums">
                                        {r.punti ?? "—"}
                                    </td>
                                )}
                                {mostraVittorie && (
                                    <td className="text-right font-bold text-indigo-950 tabular-nums">
                                        {r.vittorie ?? "—"}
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

export default F1ResultsCard;