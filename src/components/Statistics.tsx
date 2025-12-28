interface StatisticsProps {
    stats?: {
        total: number;
        reguler: number;
        academic: number;
        nonAcademic: number;
        regulerPercentage: number;
    };
    academicYear?: string;
}

export default function Statistics({ stats, academicYear }: StatisticsProps) {
    const data = stats || {
        total: 0,
        reguler: 0,
        academic: 0,
        nonAcademic: 0,
        regulerPercentage: 0
    };

    return (
        <section className="py-16 bg-primary dark:bg-slate-900 relative overflow-hidden">
            {/* Abstract Pattern */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-80 w-80 rounded-full bg-white/5 blur-3xl"></div>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-white">Statistik Pendaftar</h2>
                        <p className="mt-2 text-blue-100 opacity-90">Data real-time jumlah pendaftar tahun ajaran {academicYear || "2024/2025"}.</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white backdrop-blur-sm">
                        <span className="block h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                        Update Terakhir: Realtime
                    </div>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {/* Stat Card 1 */}
                    <div className="rounded-xl bg-white/10 p-6 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-blue-100">Total Pendaftar</p>
                                <p className="mt-2 text-4xl font-black text-white">{data.total.toLocaleString()}</p>
                            </div>
                            <div className="rounded-lg bg-white/20 p-2 text-white">
                                <span className="material-symbols-outlined">groups</span>
                            </div>
                        </div>
                    </div>
                    {/* Stat Card 2 */}
                    <div className="rounded-xl bg-white p-6 shadow-lg border border-white/10">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-bold text-slate-500">Jalur Reguler</p>
                                <p className="mt-2 text-4xl font-black text-slate-900">{data.reguler.toLocaleString()}</p>
                            </div>
                            <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                                <span className="material-symbols-outlined">school</span>
                            </div>
                        </div>
                        <div className="mt-4 h-1.5 w-full rounded-full bg-slate-100">
                            <div
                                className="h-1.5 rounded-full bg-primary transition-all duration-1000 ease-out"
                                style={{ width: `${data.regulerPercentage}%` }}
                            ></div>
                        </div>
                    </div>
                    {/* Stat Card 3 */}
                    <div className="rounded-xl bg-white/10 p-6 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-blue-100">Prestasi Akademik</p>
                                <p className="mt-2 text-4xl font-black text-white">{data.academic.toLocaleString()}</p>
                            </div>
                            <div className="rounded-lg bg-white/20 p-2 text-white">
                                <span className="material-symbols-outlined">emoji_events</span>
                            </div>
                        </div>
                    </div>
                    {/* Stat Card 4 */}
                    <div className="rounded-xl bg-white/10 p-6 backdrop-blur-md border border-white/10 hover:bg-white/20 transition-colors">
                        <div className="flex items-start justify-between">
                            <div>
                                <p className="text-sm font-medium text-blue-100">Non-Akademik</p>
                                <p className="mt-2 text-4xl font-black text-white">{data.nonAcademic.toLocaleString()}</p>
                            </div>
                            <div className="rounded-lg bg-white/20 p-2 text-white">
                                <span className="material-symbols-outlined">sports_basketball</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
