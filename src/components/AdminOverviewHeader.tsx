export default function AdminOverviewHeader() {
    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
            <div className="flex flex-col gap-2">
                <h2 className="text-slate-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">Dashboard Pendaftaran</h2>
                <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Selamat datang kembali, Admin. Berikut ringkasan data hari ini.</p>
            </div>
            <button className="flex items-center gap-2 px-4 h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 text-sm font-bold shadow-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                <span>Filter Tanggal</span>
            </button>
        </div>
    )
}
