import F1ResultsCard from '../components/F1ResultsCard.jsx'
import F1Calendar from '../components/F1Calendar.jsx'
import HomeCard from '../components/HomeCard.jsx'
import fotoF1 from '../assets/fotoF1.png'
import F1ClassificaSwitch from '../components/F1ClassificaSwitch.jsx'
import TabellaSchede from '../components/TabellaSchede.jsx'





export default function F1(){

const gara = [
    { pos: 1, pilota: "M. Verstappen", scuderia: "Red Bull", tempo: "1:42:00.785", punti: 25 },
    { pos: 2, pilota: "C. Leclerc", scuderia: "Ferrari", tempo: "+7.335", punti: 18 },
    { pos: 3, pilota: "K. Antonelli", scuderia: "Mercedes", tempo: "+24.573", punti: 15 },
    { pos: 4, pilota: "L. Norris", scuderia: "McLaren", tempo: "+40.506", punti: 12 },
    { pos: 5, pilota: "O. Piastri", scuderia: "McLaren", tempo: "+49.644", punti: 10 },
    { pos: 6, pilota: "L. Hamilton", scuderia: "Ferrari", tempo: "+53.188", punti: 8 },
    { pos: 7, pilota: "L. Lawson", scuderia: "Racing Bulls", tempo: "+81.666", punti: 6 },
    { pos: 8, pilota: "N. Hulkenberg", scuderia: "Audi", tempo: "+83.386", punti: 4 },
    { pos: 9, pilota: "G. Russell", scuderia: "Mercedes", tempo: "+84.677", punti: 2 },
    { pos: 10, pilota: "I. Hadjar", scuderia: "Red Bull", tempo: "+90.862", punti: 1 },
    { pos: 11, pilota: "P. Gasly", scuderia: "Alpine", tempo: "+1 giro", punti: 0 },
    { pos: 12, pilota: "O. Bearman", scuderia: "Haas", tempo: "+1 giro", punti: 0 },
    { pos: 13, pilota: "E. Ocon", scuderia: "Haas", tempo: "+1 giro", punti: 0 },
    { pos: 14, pilota: "C. Sainz", scuderia: "Williams", tempo: "+1 giro", punti: 0 },
    { pos: 15, pilota: "A. Lindblad", scuderia: "Racing Bulls", tempo: "+1 giro", punti: 0 },
    { pos: 16, pilota: "F. Alonso", scuderia: "Aston Martin", tempo: "+1 giro", punti: 0 },
    { pos: 17, pilota: "S. Perez", scuderia: "Cadillac", tempo: "+2 giri", punti: 0 },
    { pos: 18, pilota: "A. Albon", scuderia: "Williams", tempo: "Rit.", punti: 0 },
    { pos: 19, pilota: "V. Bottas", scuderia: "Cadillac", tempo: "+3 giri", punti: 0 },
    { pos: "NC", pilota: "L. Stroll", scuderia: "Aston Martin", tempo: "Rit.", punti: 0 },
    { pos: "NC", pilota: "F. Colapinto", scuderia: "Alpine", tempo: "Rit.", punti: 0 },
    { pos: "NC", pilota: "G. Bortoleto", scuderia: "Audi", tempo: "Rit.", punti: 0 },
]

const qualifiche = [
    { pos: 1, pilota: "M. Verstappen", scuderia: "Red Bull", tempo: "1:31.373" },
    { pos: 2, pilota: "C. Leclerc", scuderia: "Ferrari", tempo: "1:31.427" },
    { pos: 3, pilota: "L. Hamilton", scuderia: "Ferrari", tempo: "1:31.496" },
    { pos: 4, pilota: "K. Antonelli", scuderia: "Mercedes", tempo: "1:31.562" },
    { pos: 5, pilota: "L. Norris", scuderia: "McLaren", tempo: "1:31.712" },
    { pos: 6, pilota: "G. Russell", scuderia: "Mercedes", tempo: "1:31.747" },
    { pos: 7, pilota: "O. Piastri", scuderia: "McLaren", tempo: "1:31.860" },
    { pos: 8, pilota: "P. Gasly", scuderia: "Alpine", tempo: "1:32.225" },
    { pos: 9, pilota: "L. Lawson", scuderia: "Racing Bulls", tempo: "1:32.369" },
    { pos: 10, pilota: "A. Lindblad", scuderia: "Racing Bulls", tempo: "1:32.781" },
    { pos: 11, pilota: "N. Hulkenberg", scuderia: "Audi", tempo: "1:32.784" },
    { pos: 12, pilota: "O. Bearman", scuderia: "Haas", tempo: "1:32.908" },
    { pos: 13, pilota: "E. Ocon", scuderia: "Haas", tempo: "1:33.323" },
    { pos: 14, pilota: "C. Sainz", scuderia: "Williams", tempo: "1:33.526" },
    { pos: 15, pilota: "G. Bortoleto", scuderia: "Audi", tempo: "1:33.658" },
    { pos: 16, pilota: "F. Colapinto", scuderia: "Alpine", tempo: "1:33.787" },
    { pos: 17, pilota: "F. Alonso", scuderia: "Aston Martin", tempo: "1:34.223" },
    { pos: 18, pilota: "A. Albon", scuderia: "Williams", tempo: "1:34.289" },
    { pos: 19, pilota: "L. Stroll", scuderia: "Aston Martin", tempo: "1:34.946" },
    { pos: 20, pilota: "S. Perez", scuderia: "Cadillac", tempo: "1:35.123" },
    { pos: 21, pilota: "V. Bottas", scuderia: "Cadillac", tempo: "1:35.984" },
    { pos: 22, pilota: "I. Hadjar", scuderia: "Red Bull", tempo: "—" },
]

const sprint = [
    { pos: 1, pilota: "M. Verstappen", scuderia: "Red Bull", tempo: "39:48.162", punti: 8 },
    { pos: 2, pilota: "L. Hamilton", scuderia: "Ferrari", tempo: "+2.591", punti: 7 },
    { pos: 3, pilota: "C. Leclerc", scuderia: "Ferrari", tempo: "+16.871", punti: 6 },
    { pos: 4, pilota: "K. Antonelli", scuderia: "Mercedes", tempo: "+17.238", punti: 5 },
    { pos: 5, pilota: "L. Lawson", scuderia: "Racing Bulls", tempo: "+20.632", punti: 4 },
    { pos: 6, pilota: "O. Bearman", scuderia: "Haas", tempo: "+24.321", punti: 3 },
    { pos: 7, pilota: "N. Hulkenberg", scuderia: "Audi", tempo: "+27.525", punti: 2 },
    { pos: 8, pilota: "L. Norris", scuderia: "McLaren", tempo: "+28.272", punti: 1 },
    { pos: 9, pilota: "P. Gasly", scuderia: "Alpine", tempo: "+36.220", punti: 0 },
    { pos: 10, pilota: "E. Ocon", scuderia: "Haas", tempo: "+37.640", punti: 0 },
    { pos: 11, pilota: "F. Alonso", scuderia: "Aston Martin", tempo: "+50.464", punti: 0 },
    { pos: 12, pilota: "C. Sainz", scuderia: "Williams", tempo: "+52.467", punti: 0 },
    { pos: 13, pilota: "A. Lindblad", scuderia: "Racing Bulls", tempo: "+55.792", punti: 0 },
    { pos: 14, pilota: "O. Piastri", scuderia: "McLaren", tempo: "+1 giro", punti: 0 },
    { pos: 15, pilota: "A. Albon", scuderia: "Williams", tempo: "+6 giri", punti: 0 },
    { pos: 16, pilota: "G. Bortoleto", scuderia: "Audi", tempo: "+14 giri", punti: 0 },
    { pos: 17, pilota: "V. Bottas", scuderia: "Cadillac", tempo: "+14 giri", punti: 0 },
    { pos: 18, pilota: "I. Hadjar", scuderia: "Red Bull", tempo: "+18 giri", punti: 0 },
    { pos: 19, pilota: "F. Colapinto", scuderia: "Alpine", tempo: "+18 giri", punti: 0 },
    { pos: 20, pilota: "G. Russell", scuderia: "Mercedes", tempo: "+19 giri", punti: 0 },
    { pos: 21, pilota: "S. Perez", scuderia: "Cadillac", tempo: "+19 giri", punti: 0 },
    { pos: 22, pilota: "L. Stroll", scuderia: "Aston Martin", tempo: "+19 giri", punti: 0 },
]

const qualificheSprint = [
    { pos: 1, pilota: "M. Verstappen", scuderia: "Red Bull", tempo: "1:31.156" },
    { pos: 2, pilota: "G. Russell", scuderia: "Mercedes", tempo: "1:31.276" },
    { pos: 3, pilota: "C. Leclerc", scuderia: "Ferrari", tempo: "1:31.399" },
    { pos: 4, pilota: "O. Piastri", scuderia: "McLaren", tempo: "1:31.454" },
    { pos: 5, pilota: "L. Norris", scuderia: "McLaren", tempo: "1:31.587" },
    { pos: 6, pilota: "L. Hamilton", scuderia: "Ferrari", tempo: "1:31.702" },
    { pos: 7, pilota: "K. Antonelli", scuderia: "Mercedes", tempo: "1:31.849" },
    { pos: 8, pilota: "L. Lawson", scuderia: "Racing Bulls", tempo: "1:32.341" },
    { pos: 9, pilota: "I. Hadjar", scuderia: "Red Bull", tempo: "—" },
    { pos: 10, pilota: "P. Gasly", scuderia: "Alpine", tempo: "—" },
    { pos: 11, pilota: "F. Colapinto", scuderia: "Alpine", tempo: "1:33.249" },
    { pos: 12, pilota: "N. Hulkenberg", scuderia: "Audi", tempo: "1:33.420" },
    { pos: 13, pilota: "O. Bearman", scuderia: "Haas", tempo: "1:33.423" },
    { pos: 14, pilota: "G. Bortoleto", scuderia: "Audi", tempo: "1:33.466" },
    { pos: 15, pilota: "F. Alonso", scuderia: "Aston Martin", tempo: "1:33.734" },
    { pos: 16, pilota: "E. Ocon", scuderia: "Haas", tempo: "1:34.368" },
    { pos: 17, pilota: "A. Lindblad", scuderia: "Racing Bulls", tempo: "1:35.136" },
    { pos: 18, pilota: "L. Stroll", scuderia: "Aston Martin", tempo: "1:35.662" },
    { pos: 19, pilota: "A. Albon", scuderia: "Williams", tempo: "1:36.130" },
    { pos: 20, pilota: "S. Perez", scuderia: "Cadillac", tempo: "1:36.760" },
    { pos: 21, pilota: "V. Bottas", scuderia: "Cadillac", tempo: "1:36.868" },
    { pos: 22, pilota: "C. Sainz", scuderia: "Williams", tempo: "1:37.376" },
]

const classificaPiloti = [
    { pos: 1, pilota: "K. Antonelli", scuderia: "Mercedes", vittorie: 10, punti: 442 },
    { pos: 2, pilota: "M. Verstappen", scuderia: "Red Bull", vittorie: 5, punti: 341 },
    { pos: 3, pilota: "G. Russell", scuderia: "Mercedes", vittorie: 3, punti: 294 },
    { pos: 4, pilota: "L. Norris", scuderia: "McLaren", vittorie: 3, punti: 284 },
    { pos: 5, pilota: "L. Hamilton", scuderia: "Ferrari", vittorie: 1, punti: 283 },
    { pos: 6, pilota: "C. Leclerc", scuderia: "Ferrari", vittorie: 1, punti: 262 },
    { pos: 7, pilota: "O. Piastri", scuderia: "McLaren", vittorie: 0, punti: 200 },
    { pos: 8, pilota: "I. Hadjar", scuderia: "Red Bull", vittorie: 0, punti: 130 },
    { pos: 9, pilota: "L. Lawson", scuderia: "Racing Bulls", vittorie: 0, punti: 91 },
    { pos: 10, pilota: "P. Gasly", scuderia: "Alpine", vittorie: 0, punti: 54 },
    { pos: 11, pilota: "A. Lindblad", scuderia: "Racing Bulls", vittorie: 0, punti: 38 },
    { pos: 12, pilota: "F. Colapinto", scuderia: "Alpine", vittorie: 0, punti: 35 },
    { pos: 13, pilota: "O. Bearman", scuderia: "Haas", vittorie: 0, punti: 24 },
    { pos: 14, pilota: "G. Bortoleto", scuderia: "Audi", vittorie: 0, punti: 15 },
    { pos: 15, pilota: "N. Hulkenberg", scuderia: "Audi", vittorie: 0, punti: 14 },
    { pos: 16, pilota: "C. Sainz", scuderia: "Williams", vittorie: 0, punti: 11 },
    { pos: 17, pilota: "E. Ocon", scuderia: "Haas", vittorie: 0, punti: 7 },
    { pos: 18, pilota: "F. Alonso", scuderia: "Aston Martin", vittorie: 0, punti: 7 },
    { pos: 19, pilota: "A. Albon", scuderia: "Williams", vittorie: 0, punti: 5 },
    { pos: 20, pilota: "Y. Tsunoda", scuderia: "Racing Bulls", vittorie: 0, punti: 1 },
    { pos: 21, pilota: "R. Hirakawa", scuderia: "Haas", vittorie: 0, punti: 1 },
    { pos: 22, pilota: "L. Stroll", scuderia: "Aston Martin", vittorie: 0, punti: 0 },
    { pos: 23, pilota: "V. Bottas", scuderia: "Cadillac", vittorie: 0, punti: 0 },
    { pos: 24, pilota: "S. Perez", scuderia: "Cadillac", vittorie: 0, punti: 0 },
    { pos: 25, pilota: "R. Camara", scuderia: "Haas", vittorie: 0, punti: 0 },
]

const classificaCostruttori = [
    { pos: 1, scuderia: "Mercedes", vittorie: 13, punti: 736 },
    { pos: 2, scuderia: "Ferrari", vittorie: 2, punti: 545 },
    { pos: 3, scuderia: "Red Bull", vittorie: 5, punti: 485 },
    { pos: 4, scuderia: "McLaren", vittorie: 3, punti: 484 },
    { pos: 5, scuderia: "Racing Bulls", vittorie: 0, punti: 116 },
    { pos: 6, scuderia: "Alpine", vittorie: 0, punti: 89 },
    { pos: 7, scuderia: "Haas", vittorie: 0, punti: 32 },
    { pos: 8, scuderia: "Audi", vittorie: 0, punti: 29 },
    { pos: 9, scuderia: "Williams", vittorie: 0, punti: 16 },
    { pos: 10, scuderia: "Aston Martin", vittorie: 0, punti: 7 },
    { pos: 11, scuderia: "Cadillac", vittorie: 0, punti: 0 },
]

const schedeRisultati = [
  { nome: 'Gara', righe: gara },
  { nome: 'Qualifiche', righe: qualifiche },
  { nome: 'Sprint', righe: sprint },
  { nome: 'Griglia Sprint', righe: qualificheSprint },
]

const schedeClassifica = [
  { nome: 'Piloti', righe: classificaPiloti },
  { nome: 'Costruttori', righe: classificaCostruttori },
]/*

    return(
        <>
            <section className="grid grid-cols-1 items-start gap-6 px-6 py-8 lg:grid-cols-3">
            
                <div className="flex flex-col rounded-3xl gap-6 lg:col-span-2">
                        <F1Calendar calendario={{precedente: "GP dell'Azerbaijan", corrente: "GP di Singapore", successivo: "GP degli Stati Uniti"}} />
                            <F1ResultsCard titolo="Risultati Gran Premio" lista={gara}  />
                            <F1ResultsCard titolo="Risultati Qualifiche" lista={qualifiche}     />

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

                         < F1ResultsCard titolo="Risultati Gara Sprint" lista={sprint} />
                            <F1ResultsCard titolo="Griglia Sprint" lista={qualificheSprint}  />  
                        </div>
                    </div>
                

                    <div className="lg:col-span-1 gap-6 flex flex-col"> 
                        <HomeCard titolo="Formula 1" colore="text-red-800" immagine={fotoF1} alt="Formula 1" />
                        <F1ClassificaSwitch />
                        <F1ResultsCard titolo="Classifica Piloti" lista={classificaPiloti} />
                    </div>
            </section>
    */

    return(
        <>
            <section className="grid grid-cols-1 items-start gap-6 px-6 py-8 lg:grid-cols-3">
                <div className="flex flex-col rounded-3xl gap-6 lg:col-span-2">
                        <F1Calendar calendario={{precedente: "GP dell'Azerbaijan", corrente: "GP di Singapore", successivo: "GP degli Stati Uniti"}} />
                        <TabellaSchede titolo="Risultati" schede={schedeRisultati} />

                </div>

                <div className="lg:col-span-1 gap-6 flex flex-col"> 
                    <HomeCard titolo="Formula 1" colore="text-red-800" immagine={fotoF1} alt="Formula 1" />
                    <TabellaSchede titolo="Classifica" schede={schedeClassifica} compatta />
                </div>
            </section>

        </>
    )
}