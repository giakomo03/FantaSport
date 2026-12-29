import Logo from '../assets/Logo_Fantasport.png'

const link = 'font-semibold text-white hover:underline'

export default function Footer() {
  return (
    <footer className="bg-indigo-950">
      <div className="grid h-20 grid-cols-3 items-center px-6 text-sm text-white">
        <span className="justify-self-start">
          © {new Date().getFullYear()} FantaSport
        </span>

        <div className="flex items-center gap-2 justify-self-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white">
            <img src={Logo} alt="" className="h-9 w-9 object-contain" />
          </span>
          <span className="text-2xl font-bold tracking-tight text-white">
            FantaSport
          </span>
        </div>

        <p className="justify-self-end text-right">
          Data powered by{' '}
          <a href="https://sportscore.com" target="_blank" rel="noopener" className={link}>
            SportScore
          </a>{' '}
          and{' '}
          <a href="https://github.com/jolpica/jolpica-f1" target="_blank" rel="noopener" className={link}>
            Jolpica
          </a>
        </p>
      </div>
    </footer>
  )
}