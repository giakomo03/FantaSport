const link = 'font-semibold text-indigo-600 hover:underline'

export default function Footer() {
  return (
    <footer className="border-t-1 border-gray-100 bg-gray-100">
      <div className="grid h-16 grid-cols-2 items-center px-6 text-sm text-slate-600">
        <span className="justify-self-start">
          © {new Date().getFullYear()} FantaSport
        </span>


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