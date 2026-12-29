function F1Calendar({ calendario }) {

    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80">
            <div className="flex items-center gap-2">
                <div className="grid flex-1 grid-cols-3 rounded-xl bg-slate-100 p-1">
                    <span className="truncate rounded-lg px-2 py-2 text-center text-sm font-semibold text-slate-700">
                        {calendario.precedente}
                    </span>
                    <span className="truncate rounded-lg bg-red-900 px-2 py-2 text-center text-sm font-semibold text-white shadow-sm">
                        {calendario.corrente}
                    </span>
                    <span className="truncate rounded-lg px-2 py-2 text-center text-sm font-semibold text-slate-700">
                        {calendario.successivo}
                    </span>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4c35e6] text-white">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-5 w-5"
                        aria-hidden="true"
                    >
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                </div>
            </div>
        </div>
    );
}

export default F1Calendar;