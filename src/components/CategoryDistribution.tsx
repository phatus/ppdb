import { useState, useEffect } from "react";

export default function CategoryDistribution() {
    const [data, setData] = useState({
        reguler: 0,
        academic: 0,
        nonAcademic: 0,
        total: 0
    });
    const [loading, setLoading] = useState(true);

    const [quotas, setQuotas] = useState({
        reguler: 1200,
        academic: 400,
        nonAcademic: 200
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [studentRes, settingsRes] = await Promise.all([
                    fetch('/api/student/register-student'),
                    fetch('/api/admin/settings')
                ]);

                const studentData = await studentRes.json();
                const settingsData = await settingsRes.json();

                if (studentData.success) {
                    const students = studentData.students || [];
                    const total = students.length;
                    const reguler = students.filter((s: any) => !s.category || s.category === 'reguler').length;
                    const academic = students.filter((s: any) => s.category === 'academic').length;
                    const nonAcademic = students.filter((s: any) => s.category === 'non-academic').length;

                    setData({ reguler, academic, nonAcademic, total });
                }

                if (settingsData.success && settingsData.settings?.categorySettings) {
                    setQuotas({
                        reguler: settingsData.settings.categorySettings.reguler.quota || 1200,
                        academic: settingsData.settings.categorySettings.academic.quota || 400,
                        nonAcademic: settingsData.settings.categorySettings.nonAcademic.quota || 200
                    });
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const calculatePercent = (count: number, quota: number) => {
        if (quota === 0) return 0;
        return Math.min(100, Math.round((count / quota) * 100));
    };

    const categories = [
        {
            name: "Reguler (Zonasi)",
            description: "Berdasarkan jarak tempat tinggal",
            percentage: calculatePercent(data.reguler, quotas.reguler),
            count: data.reguler,
            quota: quotas.reguler,
            color: "bg-primary"
        },
        {
            name: "Prestasi Akademik",
            description: "Nilai rapor & piagam",
            percentage: calculatePercent(data.academic, quotas.academic),
            count: data.academic,
            quota: quotas.academic,
            color: "bg-purple-500"
        },
        {
            name: "Non-Akademik",
            description: "Olahraga & Seni",
            percentage: calculatePercent(data.nonAcademic, quotas.nonAcademic),
            count: data.nonAcademic,
            quota: quotas.nonAcademic,
            color: "bg-orange-500"
        },
    ];

    return (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col h-full text-left">
            <div className="mb-6">
                <h3 className="text-slate-900 dark:text-white text-lg font-bold">Pendaftar per Kategori</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Distribusi pelamar masuk (Realtime)</p>
            </div>
            {loading ? (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Loading data...</div>
            ) : (
                <div className="flex-1 flex flex-col justify-center gap-6">
                    {categories.map((cat, idx) => (
                        <div key={idx} className="flex flex-col gap-2">
                            <div className="flex justify-between text-sm">
                                <span className="font-medium text-slate-700 dark:text-slate-200">{cat.name}</span>
                                <span className="font-bold text-slate-900 dark:text-white">{cat.percentage}%</span>
                            </div>
                            <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2.5">
                                <div className={`${cat.color} h-2.5 rounded-full transition-all duration-1000`} style={{ width: `${cat.percentage}%` }}></div>
                            </div>
                            <div className="flex justify-between items-center text-xs">
                                <p className="text-slate-500 dark:text-slate-400">{cat.count} / {cat.quota} Terisi</p>
                                <p className="text-slate-400 dark:text-slate-500">Sisa {Math.max(0, cat.quota - cat.count)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
