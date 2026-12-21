import Logo from '../assets/Logo_Fantasport.png'
import HomeSection from '../components/HomeSection.jsx'
import fotoCalcio from '../assets/fotoCalcio.png'
import fotoF1 from '../assets/fotoF1.png'
import fotoLega from '../assets/fotoLeghe.jpeg'

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center justify-center gap-30 px-10 py-12 md:flex-row">
        <img src={Logo} alt="Logo FantaSport" className="h-auto w-72 md:w-80" />

        <div className="max-w-xl">
          <h1 className="text-3xl font-extrabold uppercase text-indigo-600">
            Il posto dove calcio e Formula 1 si incontrano
          </h1>

          <div className="mt-4 space-y-3 text-lg italic text-slate-700">
            <p>Volete rimanere aggiornati sulla Serie A TIM? Siete nel posto giusto.</p>
            <p>Volete rimanere aggiornati sulla Formula 1? Siete sempre nel posto giusto.</p>
            <p>
              Volete addirittura una vostra rosa composta da calciatori e piloti? Siete
              nell'unico posto che vi permette di creare la squadra dei vostri sogni e
              sfidare i vostri amici.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-8xl space-y-6 px-6 py-8">
        <HomeSection titolo="Calcio" bottone="Calcio →" colore="text-green-800" immagine={fotoCalcio} alt="Calcio">
          <p>Segui la Serie A TIM giornata per giornata: visualizza i risultati degli ultimi giorni, la classifica attuale e la lista dei migliori 50 calciatori del campionato per goal e assist.</p>
        </HomeSection>

        <HomeSection titolo="Formula 1" bottone="F1 →" colore="text-red-800" immagine={fotoF1} alt="Formula 1">
          <p>Guarda i risultati di ogni Gran Premio, delle qualifiche e delle gare sprint, oltre alle  classifiche piloti e costruttori dell'ultima stagione.</p>
        </HomeSection>

        <HomeSection titolo="La tua lega" bottone="La mia lega →" colore="text-indigo-600" immagine={fotoLega} alt="La tua lega">
          <p>Crea la tua squadra composta da 5 calciatori e 2 piloti, modificarla in qualsiasi momento e sfidare i tuoi amici. Le prestazioni dei tuoi atleti ti porteranno al successo.</p>
        </HomeSection>
      </div>
    </>
  )
}