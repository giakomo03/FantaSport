const LOGO = "https://img.thesports.com/football/team/"

 export const CLASSIFICA_DEFAULT = [
  { pos: 1, squadra: "Inter", pt: 39, v: 12, n: 3, p: 2, gf: 36, gs: 13, forma: "DWDDW", logo: "a8cd83c5eca342bbafa6ab8134c27e80" },
  { pos: 2, squadra: "Napoli", pt: 37, v: 11, n: 4, p: 2, gf: 30, gs: 12, forma: "WDLDD", logo: "9c738b85e092484ea03b3aab3fd68450" },
  { pos: 3, squadra: "Juventus", pt: 36, v: 11, n: 3, p: 3, gf: 31, gs: 15, forma: "WLWLW", logo: "3b1eace38b5847ab87a09bbdd885f1c4" },
  { pos: 4, squadra: "Milan", pt: 34, v: 10, n: 4, p: 3, gf: 28, gs: 14, forma: "WWWDD", logo: "4fda9a77bc9c4d8c97d68f792dbb95d1" },
  { pos: 5, squadra: "Roma", pt: 33, v: 10, n: 3, p: 4, gf: 25, gs: 13, forma: "WWLLL", logo: "7a192686d30c1ad031d2fb605eaf2f2a" },
  { pos: 6, squadra: "Atalanta", pt: 31, v: 9, n: 4, p: 4, gf: 29, gs: 19, forma: "DWDWD", logo: "1fb162414c1d48018423ea8b749ac1b8" },
  { pos: 7, squadra: "Como", pt: 30, v: 8, n: 6, p: 3, gf: 26, gs: 17, forma: "WWLWD", logo: "1c6cbee0ec814ae9bd3748ecaadf2cd9" },
  { pos: 8, squadra: "Bologna", pt: 28, v: 8, n: 4, p: 5, gf: 23, gs: 18, forma: "DDWLW", logo: "de1764657d2642e0893928e7ed86a19c" },
  { pos: 9, squadra: "Lazio", pt: 26, v: 7, n: 5, p: 5, gf: 22, gs: 19, forma: "WWDWW", logo: "a7d8df44da2f4c73a00009220fcd94a4" },
  { pos: 10, squadra: "Fiorentina", pt: 25, v: 7, n: 4, p: 6, gf: 24, gs: 23, forma: "LLWLL", logo: "523aa15f3fef481788e7f52de04a458d" },
  { pos: 11, squadra: "Torino", pt: 23, v: 6, n: 5, p: 6, gf: 19, gs: 22, forma: "LLDDW", logo: "a2bb8abc4044455eaebc95b97e4f7192" },
  { pos: 12, squadra: "Udinese", pt: 22, v: 6, n: 4, p: 7, gf: 18, gs: 24, forma: "DWLLW", logo: "facf1e6e177848b3ac6a9405f2493c33" },
  { pos: 13, squadra: "Sassuolo", pt: 20, v: 5, n: 5, p: 7, gf: 20, gs: 26, forma: "LDLWW", logo: "616bf242a532f72e970648f2ead423cf" },
  { pos: 14, squadra: "Genoa", pt: 19, v: 5, n: 4, p: 8, gf: 17, gs: 25, forma: "WLDLL", logo: "0bb9d6f52ebc48018824c0e63bd5479d" },
  { pos: 15, squadra: "Parma", pt: 18, v: 4, n: 6, p: 7, gf: 15, gs: 24, forma: "LLLWL", logo: "4bcaf303d62c48df9e94380c0d8981a2" },
  { pos: 16, squadra: "Cagliari", pt: 17, v: 4, n: 5, p: 8, gf: 16, gs: 27, forma: "LLLDL", logo: "bbe4920c1e3346f693b3c02f8cb38fa1" },
  { pos: 17, squadra: "Lecce", pt: 15, v: 4, n: 3, p: 10, gf: 13, gs: 26, forma: "LLWLL", logo: "28a386e37fde4527a230d963d6e0d8be" },
  { pos: 18, squadra: "Monza", pt: 13, v: 3, n: 4, p: 10, gf: 14, gs: 29, forma: "WLWDL", logo: "4acf18ef058c463a85204bb7ea49dbc7" },
  { pos: 19, squadra: "Venezia", pt: 11, v: 2, n: 5, p: 10, gf: 12, gs: 30, forma: "LDWDL", logo: "217846278dae47c8955cf5eaa230e6e8" },
  { pos: 20, squadra: "Frosinone", pt: 10, v: 2, n: 4, p: 11, gf: 13, gs: 35, forma: "LWDWL", logo: "6056c4b18e804ef0aec7331ef83c80e6" },
]

const ZONE = [
  { nome: "Champions League", colore: "#fa8072", da: 1, a: 4 },
  { nome: "Europa League", colore: "#41c3ff", da: 5, a: 5 },
  { nome: "Conference League", colore: "#65d82f", da: 6, a: 6 },
  { nome: "Retrocessione", colore: "#b1a7a7", da: 18, a: 20 },
]

const ESITI = {
  W: { lettera: "V", stile: "bg-green-600" },
  D: { lettera: "N", stile: "bg-slate-400" },
  L: { lettera: "P", stile: "bg-red-600" },
}

const STATS = { partite: 170, casa: "46%", pareggi: "25%", trasferta: "29%", mediaGol: "2,54" }

export default function ClassificaApprofondita({
  titolo = "CLASSIFICA APPROFONDITA",
  righe = CLASSIFICA_DEFAULT,
}) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80">
      <h2 className="mb-4 text-xl font-black tracking-tight text-slate-900 uppercase">
        {titolo}
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              <th className="py-2.5 pr-2 pl-2 text-left">#</th>
              <th className="py-2.5 px-2 text-left">Squadra</th>
              <th className="py-2.5 px-1.5 text-right">PT</th>
              <th className="py-2.5 px-1.5 text-right">G</th>
              <th className="py-2.5 px-1.5 text-right">V</th>
              <th className="py-2.5 px-1.5 text-right">N</th>
              <th className="py-2.5 px-1.5 text-right">P</th>
              <th className="py-2.5 px-1.5 text-right">GF</th>
              <th className="py-2.5 px-1.5 text-right">GS</th>
              <th className="py-2.5 px-1.5 text-right">DR</th>
              {/*<th className="py-2.5 pl-3 text-left">Ultime 5</th>*/}
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 tabular-nums">
            {righe.map((row) => {
              const zona = ZONE.find((z) => row.pos >= z.da && row.pos <= z.a)
              const giocate = row.v + row.n + row.p
              const dr = row.gf - row.gs

              return (
                <tr key={row.pos} className="hover:bg-slate-50/80">
                  <td
                    className="border-l-4 py-3 pr-2 pl-2 font-extrabold text-[#196f2d]"
                    style={{ borderLeftColor: zona?.colore ?? "transparent" }}
                  >
                    {row.pos}
                  </td>
                  <td className="py-3 px-2 font-semibold text-slate-900">
                    <div className="flex items-center gap-2 whitespace-nowrap">
                      <img src={`${LOGO}${row.logo}.png`} alt="" className="h-6 w-6 object-contain" />
                      {row.squadra}
                    </div>
                  </td>
                  <td className="py-3 px-1.5 text-right font-extrabold text-slate-950">{row.pt}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{giocate}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{row.v}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{row.n}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{row.p}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{row.gf}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{row.gs}</td>
                  <td className="py-3 px-1.5 text-right text-slate-600">{dr > 0 ? `+${dr}` : dr}</td>
                  {/*<td className="py-3 pl-3">
                    <div className="flex gap-1">
                      {row.forma.split("").map((esito, i) => (
                        <span
                          key={i}
                          className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold text-white ${ESITI[esito].stile}`}
                        >
                          {ESITI[esito].lettera}
                        </span>
                      ))}
                    </div>
                  </td>*/}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600">
        {ZONE.map((z) => (
          <span key={z.nome} className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: z.colore }} />
            {z.nome}
          </span>
        ))}
      </div>

      

      
    </div>
  )
}