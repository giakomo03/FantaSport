import Logo from '../assets/Logo_Fantasport.png'
import FotoCalcio from '../assets/FotoCalcio.png'
import FotoF1 from '../assets/FotoF1.png'

const bottone = 'rounded-lg px-4 py-2 font-bold transition-colors'

export default function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b-1 border-gray-200 bg-white backdrop-blur">
      <nav className="grid h-20 grid-cols-3 items-center px-6">
        <div className="flex items-center gap-2 justify-self-start">
          <span>
            <img src={Logo} alt="Logo FantaSport" className="h-12 w-12" />
          </span>
          <span className="justify-self-start text-4xl font-bold tracking-tight text-indigo-600">
            FantaSport
          </span>
        </div>

        <div className="flex justify-center gap-8">
          <button className={`${bottone} flex items-center gap-2 text-2xl text-green-800 hover:bg-slate-100 `}>
            <img src={FotoCalcio} alt="" className="h-15 w-15 object-contain" />
            Serie A
          </button>
          <button className={`${bottone} flex items-center gap-2 text-2xl text-red-800 hover:bg-slate-100`}>
            <img src={FotoF1} alt="" className="h-15 w-15 object-contain" />
            Formula 1
          </button>
        </div>

        <button
          className={`${bottone} justify-self-end border border-indigo-600 text-lg text-white bg-indigo-600`}>
          Accedi alla tua lega
        </button>
      </nav>
    </header>
  )
}