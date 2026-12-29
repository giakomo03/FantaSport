import ClassificaCard from "../components/ClassificaCard"
  import { Squadra } from "../components/ClassificaCard"
  import RisultatiCard from "../components/RisultatiCard"
  import ClassificaCalcio from "../components/ClassificaCalcio"
  import HomeCard from "../components/HomeCard"
import fotoCalcio from "../assets/fotoCalcio.png"

  export const MARCATORI = [
  { pos: 1, nome: "M. Ferri", squadra: "Inter", gol: 18 },
  { pos: 2, nome: "P. Sala", squadra: "Napoli", gol: 16 },
  { pos: 3, nome: "L. Conti", squadra: "Juventus", gol: 15 },
  { pos: 4, nome: "R. Fontana", squadra: "Milan", gol: 14 },
  { pos: 5, nome: "A. Greco", squadra: "Roma", gol: 13 },
  { pos: 6, nome: "D. Marino", squadra: "Atalanta", gol: 12 },
  { pos: 7, nome: "F. Rizzo", squadra: "Como", gol: 11 },
  { pos: 8, nome: "G. Lombardi", squadra: "Bologna", gol: 11 },
  { pos: 9, nome: "S. Moretti", squadra: "Lazio", gol: 10 },
  { pos: 10, nome: "T. Barbieri", squadra: "Fiorentina", gol: 10 },
  { pos: 11, nome: "E. Galli", squadra: "Torino", gol: 9 },
  { pos: 12, nome: "N. Costa", squadra: "Udinese", gol: 9 },
  { pos: 13, nome: "V. Mancini", squadra: "Sassuolo", gol: 9 },
  { pos: 14, nome: "C. Giordano", squadra: "Genoa", gol: 8 },
  { pos: 15, nome: "I. Santoro", squadra: "Parma", gol: 8 },
  { pos: 16, nome: "O. Pellegrini", squadra: "Cagliari", gol: 8 },
  { pos: 17, nome: "B. Carbone", squadra: "Lecce", gol: 7 },
  { pos: 18, nome: "U. Marchetti", squadra: "Monza", gol: 7 },
  { pos: 19, nome: "Z. Esposito", squadra: "Venezia", gol: 7 },
  { pos: 20, nome: "M. Romano", squadra: "Frosinone", gol: 7 },
  { pos: 21, nome: "L. Colombo", squadra: "Inter", gol: 6 },
  { pos: 22, nome: "A. Ricci", squadra: "Napoli", gol: 6 },
  { pos: 23, nome: "F. Gallo", squadra: "Juventus", gol: 6 },
  { pos: 24, nome: "G. De Luca", squadra: "Milan", gol: 6 },
  { pos: 25, nome: "S. Conti", squadra: "Roma", gol: 6 },
  { pos: 26, nome: "D. Bianco", squadra: "Atalanta", gol: 5 },
  { pos: 27, nome: "E. Martini", squadra: "Como", gol: 5 },
  { pos: 28, nome: "N. Leone", squadra: "Bologna", gol: 5 },
  { pos: 29, nome: "R. Longo", squadra: "Lazio", gol: 5 },
  { pos: 30, nome: "T. Gentile", squadra: "Fiorentina", gol: 5 },
  { pos: 31, nome: "V. Martinelli", squadra: "Torino", gol: 4 },
  { pos: 32, nome: "C. Vitale", squadra: "Udinese", gol: 4 },
  { pos: 33, nome: "I. Lombardo", squadra: "Sassuolo", gol: 4 },
  { pos: 34, nome: "O. Serra", squadra: "Genoa", gol: 4 },
  { pos: 35, nome: "B. Coppola", squadra: "Parma", gol: 4 },
  { pos: 36, nome: "U. De Santis", squadra: "Cagliari", gol: 4 },
  { pos: 37, nome: "P. D'Angelo", squadra: "Lecce", gol: 3 },
  { pos: 38, nome: "M. Marchetti", squadra: "Monza", gol: 3 },
  { pos: 39, nome: "L. Parisi", squadra: "Venezia", gol: 3 },
  { pos: 40, nome: "A. Villa", squadra: "Frosinone", gol: 3 },
  { pos: 41, nome: "F. Conte", squadra: "Inter", gol: 3 },
  { pos: 42, nome: "G. Ferraro", squadra: "Napoli", gol: 3 },
  { pos: 43, nome: "S. Fabbri", squadra: "Juventus", gol: 2 },
  { pos: 44, nome: "D. Rinaldi", squadra: "Milan", gol: 2 },
  { pos: 45, nome: "E. Caruso", squadra: "Roma", gol: 2 },
  { pos: 46, nome: "N. Ferrara", squadra: "Atalanta", gol: 2 },
  { pos: 47, nome: "R. Galli", squadra: "Como", gol: 2 },
  { pos: 48, nome: "T. Sartori", squadra: "Bologna", gol: 2 },
  { pos: 49, nome: "V. Mazza", squadra: "Lazio", gol: 1 },
  { pos: 50, nome: "C. Testa", squadra: "Fiorentina", gol: 1 },
]

export const ASSISTMAN = [
  { pos: 1, nome: "E. Bruni", squadra: "Como", assist: 12 },
  { pos: 2, nome: "S. Villa", squadra: "Inter", assist: 11 },
  { pos: 3, nome: "A. Greco", squadra: "Roma", assist: 10 },
  { pos: 4, nome: "G. Serra", squadra: "Bologna", assist: 9 },
  { pos: 5, nome: "L. Conti", squadra: "Juventus", assist: 9 },
  { pos: 6, nome: "N. Leone", squadra: "Lazio", assist: 8 },
  { pos: 7, nome: "M. Cattaneo", squadra: "Napoli", assist: 8 },
  { pos: 8, nome: "F. Orlando", squadra: "Milan", assist: 8 },
  { pos: 9, nome: "D. Sanna", squadra: "Atalanta", assist: 7 },
  { pos: 10, nome: "P. Farina", squadra: "Fiorentina", assist: 7 },
  { pos: 11, nome: "R. Rizzi", squadra: "Torino", assist: 7 },
  { pos: 12, nome: "T. Monti", squadra: "Udinese", assist: 6 },
  { pos: 13, nome: "V. Grassi", squadra: "Sassuolo", assist: 6 },
  { pos: 14, nome: "C. Damico", squadra: "Genoa", assist: 6 },
  { pos: 15, nome: "I. Bellini", squadra: "Parma", assist: 6 },
  { pos: 16, nome: "O. Basile", squadra: "Cagliari", assist: 5 },
  { pos: 17, nome: "B. Benedetti", squadra: "Lecce", assist: 5 },
  { pos: 18, nome: "U. Silvestri", squadra: "Monza", assist: 5 },
  { pos: 19, nome: "Z. Riva", squadra: "Venezia", assist: 5 },
  { pos: 20, nome: "M. Donati", squadra: "Frosinone", assist: 5 },
  { pos: 21, nome: "L. Piras", squadra: "Inter", assist: 4 },
  { pos: 22, nome: "A. Vitali", squadra: "Napoli", assist: 4 },
  { pos: 23, nome: "F. Battaglia", squadra: "Juventus", assist: 4 },
  { pos: 24, nome: "G. Rossetti", squadra: "Milan", assist: 4 },
  { pos: 25, nome: "S. Bernardi", squadra: "Roma", assist: 4 },
  { pos: 26, nome: "D. Neri", squadra: "Atalanta", assist: 4 },
  { pos: 27, nome: "E. Morelli", squadra: "Como", assist: 3 },
  { pos: 28, nome: "N. Negri", squadra: "Bologna", assist: 3 },
  { pos: 29, nome: "R. Marini", squadra: "Lazio", assist: 3 },
  { pos: 30, nome: "T. Caputo", squadra: "Fiorentina", assist: 3 },
  { pos: 31, nome: "V. Guerriero", squadra: "Torino", assist: 3 },
  { pos: 32, nome: "C. Palmieri", squadra: "Udinese", assist: 3 },
  { pos: 33, nome: "I. Messina", squadra: "Sassuolo", assist: 3 },
  { pos: 34, nome: "O. Giuliani", squadra: "Genoa", assist: 2 },
  { pos: 35, nome: "B. Soriano", squadra: "Parma", assist: 2 },
  { pos: 36, nome: "U. Barone", squadra: "Cagliari", assist: 2 },
  { pos: 37, nome: "P. Gatti", squadra: "Lecce", assist: 2 },
  { pos: 38, nome: "M. Pellegrino", squadra: "Monza", assist: 2 },
  { pos: 39, nome: "L. Pagano", squadra: "Venezia", assist: 2 },
  { pos: 40, nome: "A. Ruggeri", squadra: "Frosinone", assist: 2 },
  { pos: 41, nome: "F. Montagna", squadra: "Inter", assist: 2 },
  { pos: 42, nome: "G. Fiore", squadra: "Napoli", assist: 2 },
  { pos: 43, nome: "S. Martino", squadra: "Juventus", assist: 1 },
  { pos: 44, nome: "D. Amato", squadra: "Milan", assist: 1 },
  { pos: 45, nome: "E. Grasso", squadra: "Roma", assist: 1 },
  { pos: 46, nome: "N. Sartor", squadra: "Atalanta", assist: 1 },
  { pos: 47, nome: "R. Valente", squadra: "Como", assist: 1 },
  { pos: 48, nome: "T. Poli", squadra: "Bologna", assist: 1 },
  { pos: 49, nome: "V. Foti", squadra: "Lazio", assist: 1 },
  { pos: 50, nome: "C. Lupi", squadra: "Fiorentina", assist: 1 },
]

  function Calcio() {
    return (
      <>
        <section className="grid grid-cols-1 items-start gap-6 px-6 py-8 lg:grid-cols-3">
          
          <div className="flex flex-col rounded-3xl gap-6 lg:col-span-2">
              <RisultatiCard/>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <ClassificaCard titolo="Classifica Marcatori">
                <div className="max-h-[655px] divide-y divide-slate-100 overflow-y-auto pr-1">
                  {MARCATORI.map((giocatore) => (
                    <Squadra
                      key={giocatore.pos}
                      pos={giocatore.pos}
                      nome={giocatore.nome}
                      punti={giocatore.gol}
                    />
                  ))}
                </div>
              </ClassificaCard>

              <ClassificaCard titolo="Classifica assistman">
                <div className="max-h-[655px] divide-y divide-slate-100 overflow-y-auto pr-1">
                  {ASSISTMAN.map((giocatore) => (
                    <Squadra
                      key={giocatore.pos}
                      pos={giocatore.pos}
                      nome={giocatore.nome}
                      punti={giocatore.assist}
                    />
                  ))}
                </div>
              </ClassificaCard>
          </div>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-1">
            <HomeCard titolo="Serie A TIM" colore="text-green-800" immagine={fotoCalcio} alt="Calcio" />
       
         
              <ClassificaCalcio/>
          </div>
       
        </section> 


        
      </>
    )
  }

  export default Calcio