import Logo from '../assets/Logo_Fantasport.png'
import HomeSection from '../components/HomeSection.jsx'
import HomeCard from '../components/HomeCard.jsx'
import fotoCalcio from '../assets/fotoCalcio.png'
import fotoF1 from '../assets/fotoF1.png'
import fotoLega from '../assets/fotoLeghe.jpeg'
import Hero from '../components/HeroHome.jsx'

export default function Home() {
  return (
    <>
        <Hero titolo="Il posto dove calcio e Formula 1 si incontrano" immagine={Logo} alt="Logo Fantasport">
          <p>Segui la Serie A TIM e la Formula 1 e sfida i tuoi amici nella Lega di FantaSport.</p>
          </Hero>       


      <section className="grid grid-cols-2 -mt-2 items-center justify-center gap-30 px-10 py-12 md:flex-row">
      <HomeCard titolo="Calcio" bottone="Calcio →" colore="text-green-800" immagine={fotoCalcio} alt="Calcio">
          <p>Segui la Serie A TIM giornata per giornata: visualizza i risultati degli ultimi giorni, la classifica attuale e la lista dei migliori 50 calciatori del campionato per goal e assist.</p>
        </HomeCard>

        <HomeCard titolo="Formula 1" bottone="F1 →" colore="text-red-800" immagine={fotoF1} alt="Formula 1">
          <p>Guarda i risultati di ogni Gran Premio, delle qualifiche e delle gare sprint, oltre alle  classifiche piloti e costruttori dell'ultima stagione.</p>
        </HomeCard>
      </section>

      <div className="mx-auto px-8 py-2">
       

        <HomeSection titolo="La tua lega" bottone="La mia lega →" colore="text-indigo-600" immagine={fotoLega} alt="La tua lega">
          <p>Crea la tua squadra composta da 5 calciatori e 2 piloti, modificala in qualsiasi momento e sfidare i tuoi amici. Le prestazioni dei tuoi atleti ti porteranno al successo.</p>
        </HomeSection>
      </div>
    </>
  )
}