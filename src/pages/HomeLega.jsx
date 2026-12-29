import LogoLegaProva from '../assets/Logo_lega_prova.jpeg'

export default function HomeLega(){
    return(
        <>
        <section className="flex flex-col items-start justify-start gap-8 px-10 py-12 md:flex-row md:items-center">

            <img src={LogoLegaProva} alt="Logo Lega" className="h-auto w-72 md:w-80" />

            <div className="max-w-xl">
                <h1 className="text-3xl font-extrabold uppercase text-indigo-600">
                    La lega VELOCE
                </h1>
            </div>

            <div className="max-w-xl">
                <h1 className="text-3xl font-extrabold uppercase text-indigo-600">
                    Info lega
                </h1>
                <div className="mt-4 space-y-3 text-lg italic text-slate-700">
                    <p>Numero partecipanti: x/10</p>
                </div>
            </div>
            
            <section className="flex-1 border-t-2 border-indigo-600 px-10 py-12 xl:border-t-0 xl:border-l-2">
                <h2 className="text-3xl font-extrabold uppercase text-indigo-600">Classifica</h2>
            </section>

        </section>
        </>
    )
}