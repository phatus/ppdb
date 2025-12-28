import { useState, useEffect } from "react";
import CategoryEditDialog from "./CategoryEditDialog";
import { toast } from "sonner";

export default function CategoryManagementTable() {
    const [counts, setCounts] = useState({
        reguler: 0,
        academic: 0,
        nonAcademic: 0
    });
    const [settings, setSettings] = useState<any>(null);
    const [fullSettings, setFullSettings] = useState<any>(null); // Store entire settings object for saving
    const [loading, setLoading] = useState(true);

    // Dialog State
    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<{ key: string, name: string } | null>(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Stats
                const statsRes = await fetch('/api/student/register-student');
                const statsData = await statsRes.json();

                if (statsData.success) {
                    const students = statsData.students || [];
                    const reguler = students.filter((s: any) => !s.category || s.category === 'reguler').length;
                    const academic = students.filter((s: any) => s.category === 'academic').length;
                    const nonAcademic = students.filter((s: any) => s.category === 'non-academic').length;
                    setCounts({ reguler, academic, nonAcademic });
                }

                // Fetch Settings
                const settingsRes = await fetch('/api/admin/settings');
                const settingsData = await settingsRes.json();

                if (settingsData.success && settingsData.settings) {
                    setFullSettings(settingsData.settings);
                    setSettings(settingsData.settings.categorySettings || {
                        reguler: { quota: 1200, status: 'open' },
                        academic: { quota: 400, status: 'open' },
                        nonAcademic: { quota: 200, status: 'open' }
                    });
                }
            } catch (error) {
                console.error("Failed to fetch data:", error);
                toast.error("Gagal memuat data kategori");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleEditClick = (key: string, name: string) => {
        setSelectedCategory({ key, name });
        setDialogOpen(true);
    };

    const handleSaveSettings = async (key: string, newCategorySettings: { quota: number, status: 'open' | 'closed' }) => {
        if (!fullSettings) return;

        const updatedSettings = {
            ...fullSettings,
            categorySettings: {
                ...fullSettings.categorySettings,
                [key]: newCategorySettings
            }
        };

        try {
            const res = await fetch('/api/admin/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings: updatedSettings })
            });

            const data = await res.json();
            if (data.success) {
                setFullSettings(updatedSettings);
                setSettings(updatedSettings.categorySettings);
                // toast is handled in the dialog
            } else {
                throw new Error(data.message);
            }
        } catch (error) {
            console.error("Failed to save settings:", error);
            throw error; // Re-throw for dialog to catch
        }
    };

    const getStatusBadge = (status: 'open' | 'closed', filled: number, quota: number) => {
        if (status === 'closed') {
            return { label: "Ditutup", color: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400", dot: "bg-slate-400" };
        }
        if (filled >= quota) {
            return { label: "Penuh", color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", dot: "bg-red-600" };
        }
        return { label: "Dibuka", color: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400", dot: "bg-green-600" };
    };

    const tracks = [
        {
            key: 'reguler',
            name: "Reguler (Zonasi)",
            description: "Berdasarkan jarak tempat tinggal",
            color: "bg-primary"
        },
        {
            key: 'academic',
            name: "Prestasi Akademik",
            description: "Nilai rapor & piagam",
            color: "bg-purple-500"
        },
        {
            key: 'nonAcademic',
            name: "Non-Akademik",
            description: "Olahraga & Seni",
            color: "bg-orange-500"
        },
    ];

    return (
        <div className="flex flex-col gap-4 text-left">
            <div className="flex items-center justify-between">
                <h2 className="text-slate-900 dark:text-white text-xl font-bold tracking-tight">Manajemen Kategori & Kuota</h2>
                <button className="text-primary text-sm font-bold hover:underline">Lihat Aturan PPDB</button>
            </div>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300 border-collapse">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-bold text-slate-500 dark:text-slate-400">
                            <tr>
                                <th className="px-6 py-4" scope="col">Jalur Pendaftaran</th>
                                <th className="px-6 py-4" scope="col">Kuota (Kursi)</th>
                                <th className="px-6 py-4" scope="col">Terisi</th>
                                <th className="px-6 py-4" scope="col">Status</th>
                                <th className="px-6 py-4 text-right" scope="col">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {loading || !settings ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">Loading data kategori...</td>
                                </tr>
                            ) : (
                                tracks.map((track, idx) => {
                                    const catSettings = settings[track.key];
                                    const count = counts[track.key as keyof typeof counts];
                                    const statusBadge = getStatusBadge(catSettings?.status || 'open', count, catSettings?.quota || 0);

                                    return (
                                        <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-slate-900 dark:text-white">{track.name}</span>
                                                    <span className="text-xs text-slate-500">{track.description}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    onClick={() => handleEditClick(track.key, track.name)}
                                                    className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 font-medium border border-slate-200 dark:border-slate-700 hover:bg-slate-200 cursor-pointer transition-colors"
                                                >
                                                    {catSettings?.quota || '-'}
                                                    <span className="material-symbols-outlined text-[14px] text-slate-400">edit</span>
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-24 bg-slate-100 dark:bg-slate-800 rounded-full h-1.5">
                                                        <div className={`${track.color} h-1.5 rounded-full`} style={{ width: `${Math.min(100, (count / (catSettings?.quota || 1)) * 100)}%` }}></div>
                                                    </div>
                                                    <span className="text-xs font-medium">{count}/{catSettings?.quota || '-'}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${statusBadge.color}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${statusBadge.dot}`}></span>
                                                    {statusBadge.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() => handleEditClick(track.key, track.name)}
                                                    className="text-slate-400 hover:text-primary transition-colors p-1"
                                                    title="Ubah Kuota & Status"
                                                >
                                                    <span className="material-symbols-outlined">settings</span>
                                                </button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedCategory && settings && (
                <CategoryEditDialog
                    open={dialogOpen}
                    onOpenChange={setDialogOpen}
                    categoryName={selectedCategory.name}
                    categoryKey={selectedCategory.key}
                    currentSettings={settings[selectedCategory.key]}
                    stats={{ filled: counts[selectedCategory.key as keyof typeof counts] }}
                    onSave={handleSaveSettings}
                />
            )}
        </div>
    )
}
