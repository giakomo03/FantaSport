import LogoLegaProva from '../assets/Logo_lega_prova.jpeg'
import HeroHomeLega from '../components/HeroHomeLega.jsx'
import HomeLegaCard from '../components/HomeLegaCard.jsx'   
import ClassificaCard, { Squadra } from '../components/ClassificaCard.jsx'


const rosa = [
  { ruolo: 'C', nome: 'L. Mattucci', stat: '9 gol · 3 assist' },
  { ruolo: 'P', nome: 'F. Nanni', stat: '212 pt · 2 vittorie' },
]
const svincolati = [
  { ruolo: 'C', nome: 'G. Martinelli', stat: '7 gol · 1 assist' },
  { ruolo: 'P', nome: 'C. Bucciarelli', stat: '96 pt · 0 vittorie' },
]


export default function HomeLega(){
    return(
        <>
        
        <HeroHomeLega titolo="La Lega Veloce" immagine={LogoLegaProva} alt="Logo Lega" partecipanti={6}>
        </HeroHomeLega>

        <div className="grid grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-3">
            <HomeLegaCard titolo="La mia rosa" bottone="✎" lista={rosa} />

            <HomeLegaCard titolo="Svincolati" lista={svincolati} />

            <ClassificaCard titolo="Classifica lega">
                <Squadra pos={1} nome="Real Pit Stop" punti={187} />
                <Squadra pos={2} nome="Atletico Chicane" punti={172} />
                <Squadra pos={3} nome="Dinamo DRS" punti={165} />
                <Squadra pos={4} nome="Pole Position FC" punti={148} />
                <Squadra pos={5} nome="Sporting Box" punti={133} />
                <Squadra pos={6} nome="Grifoni Racing" punti={121} />
                <Squadra pos={7} />
                <Squadra pos={8} />
                <Squadra pos={9} />
                <Squadra pos={10} />
            </ClassificaCard>
        </div> 


        </>
    )
}