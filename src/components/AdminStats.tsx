import { useState, useEffect } from "react";

export default function AdminStats() {
    const [stats, setStats] = useState({
        total: 0,
        pending: 0,
        verified: 0,
        rejected: 0
    });
    const [loading, setLoading] = useState(true);

    const fetchStats = () => {
        setLoading(true);
        fetch('/api/student/register-student')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    const students = data.students || [];
                    const total = students.length;
                    const pending = students.filter((s: any) => !s.status || (s.status !== 'terverifikasi' && s.status !== 'ditolak')).length;
                    const verified = students.filter((s: any) => s.status === 'terverifikasi').length;
                    const rejected = students.filter((s: any) => s.status === 'ditolak').length;

                    setStats({ total, pending, verified, rejected });
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch stats:", err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchStats();

        const handleRefresh = () => fetchStats();
        window.addEventListener('refresh-admin-table', handleRefresh);

        return () => {
            window.removeEventListener('refresh-admin-table', handleRefresh);
        };
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Pendaftar</p>
                    <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-1 rounded">
                        <span className="material-symbols-outlined text-[20px]">groups</span>
                    </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '...' : stats.total}</p>
                <p className="text-green-600 text-xs font-medium flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px]">trending_up</span> Data Real-time
                </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1 ring-2 ring-primary/10">
                <div className="flex justify-between items-start">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Menunggu Verifikasi</p>
                    <span className="bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 p-1 rounded">
                        <span className="material-symbols-outlined text-[20px]">pending_actions</span>
                    </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '...' : stats.pending}</p>
                <p className="text-amber-600 text-xs font-medium flex items-center gap-1">
                    Perlu tindakan segera
                </p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Terverifikasi / CBT</p>
                    <span className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-1 rounded">
                        <span className="material-symbols-outlined text-[20px]">check_circle</span>
                    </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '...' : stats.verified}</p>
                <p className="text-slate-400 text-xs font-medium">Siap ujian</p>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Ditolak</p>
                    <span className="bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 p-1 rounded">
                        <span className="material-symbols-outlined text-[20px]">cancel</span>
                    </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{loading ? '...' : stats.rejected}</p>
                <p className="text-slate-400 text-xs font-medium">Dokumen tidak valid</p>
            </div>
        </div>
    )
}
