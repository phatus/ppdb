import { useState, useEffect } from "react";

export default function OverviewStats() {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        verified: 0,
        rejected: 0,
        reguler: 0,
        academic: 0,
        nonAcademic: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/student/register-student');
                const data = await res.json();

                if (data.success) {
                    const students = data.students || [];
                    const total = students.length;
                    const pending = students.filter((s: any) => !s.status || (s.status !== 'terverifikasi' && s.status !== 'ditolak')).length;
                    const verified = students.filter((s: any) => s.status === 'terverifikasi').length;
                    const rejected = students.filter((s: any) => s.status === 'ditolak').length;

                    const reguler = students.filter((s: any) => !s.category || s.category === 'reguler').length;
                    const academic = students.filter((s: any) => s.category === 'academic').length;
                    const nonAcademic = students.filter((s: any) => s.category === 'non-academic').length;

                    setStats({ total, pending, verified, rejected, reguler, academic, nonAcademic });
                }
            } catch (error) {
                console.error("Failed to fetch stats:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    return (
        <div className="flex flex-col gap-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
                {/* Total */}
                <div className="flex flex-col gap-1 rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Pendaftar</p>
                        <span className="material-symbols-outlined text-primary text-xl">person</span>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold mt-2">{loading ? '...' : stats.total}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-green-600 text-sm">trending_up</span>
                        <p className="text-green-600 text-sm font-medium">Data Realtime</p>
                    </div>
                </div>
                {/* Pending */}
                <div className="flex flex-col gap-1 rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Menunggu Verifikasi</p>
                        <span className="material-symbols-outlined text-yellow-500 text-xl">hourglass_top</span>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold mt-2">{loading ? '...' : stats.pending}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-yellow-600 text-sm">warning</span>
                        <p className="text-yellow-600 text-sm font-medium">Butuh tindakan segera</p>
                    </div>
                </div>
                {/* Accepted */}
                <div className="flex flex-col gap-1 rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Terverifikasi</p>
                        <span className="material-symbols-outlined text-green-500 text-xl">check_circle</span>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold mt-2">{loading ? '...' : stats.verified}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <span className="material-symbols-outlined text-green-600 text-sm">check</span>
                        <p className="text-green-600 text-sm font-medium">Dokumen Lengkap</p>
                    </div>
                </div>
                {/* Rejected */}
                <div className="flex flex-col gap-1 rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Ditolak</p>
                        <span className="material-symbols-outlined text-red-500 text-xl">cancel</span>
                    </div>
                    <p className="text-slate-900 dark:text-white text-3xl font-bold mt-2">{loading ? '...' : stats.rejected}</p>
                    <div className="flex items-center gap-1 mt-1">
                        <p className="text-slate-400 text-sm font-medium">Dokumen Tidak Valid</p>
                    </div>
                </div>
            </div>

            {/* Secondary Stats: Category Breakdown */}
            <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">category</span>
                    Statistik Jalur Pendaftaran
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Reguler</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{loading ? '...' : stats.reguler}</p>
                        </div>
                        <div className="size-10 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                            <span className="material-symbols-outlined">school</span>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Prestasi Akademik</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{loading ? '...' : stats.academic}</p>
                        </div>
                        <div className="size-10 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                            <span className="material-symbols-outlined">emoji_events</span>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <div>
                            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Non-Akademik</p>
                            <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{loading ? '...' : stats.nonAcademic}</p>
                        </div>
                        <div className="size-10 rounded-full bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 flex items-center justify-center">
                            <span className="material-symbols-outlined">sports_soccer</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
