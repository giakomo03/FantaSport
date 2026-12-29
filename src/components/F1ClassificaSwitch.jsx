function F1ClassificaSwitch(){
    
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80">
            <div className="flex items-center gap-2">
                <div className="grid flex-1 grid-cols-2 rounded-xl bg-slate-100 p-1">
                    <span className="truncate rounded-lg px-2 py-2 text-center text-sm font-semibold text-slate-700">
                        Piloti
                    </span>
                    <span className="truncate rounded-lg bg-red-900 px-2 py-2 text-center text-sm font-semibold text-white shadow-sm">
                        Costruttori
                    </span>
                </div>
            </div>
        </div>
    );
}

export default F1ClassificaSwitch;