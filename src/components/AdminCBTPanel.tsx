import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import * as XLSX from 'xlsx';

export default function AdminCBTPanel() {
    const [loading, setLoading] = useState(false);

    const handleGenerateCBT = async () => {
        setLoading(true);
        const toastId = toast.loading("Memproses pembuatan akun CBT...");

        try {
            const res = await fetch('/api/student/generate-cbt', { method: 'POST' });
            const data = await res.json();

            if (data.success) {
                toast.success(data.message, { id: toastId });
                // Trigger table refresh to show checkmarks
                window.dispatchEvent(new CustomEvent('refresh-admin-table'));
            } else {
                toast.error("Gagal", { description: data.message, id: toastId });
            }
        } catch (error) {
            toast.error("Terjadi Kesalahan", { description: "Gagal menghubungi server", id: toastId });
        } finally {
            setLoading(false);
        }
    };

    const handleExportCBT = async () => {
        const toastId = toast.loading("Menyiapkan data export...");
        try {
            const res = await fetch('/api/student/register-student');
            const data = await res.json();

            if (data.success && data.students) {
                const cbtStudents = data.students.filter((s: any) => s.cbtAccount);

                if (cbtStudents.length === 0) {
                    toast.error("Tidak ada data akun CBT untuk diexport", { id: toastId });
                    return;
                }

                // Create Excel Data
                const exportData = cbtStudents.map((s: any, index: number) => ({
                    "No": index + 1,
                    "Nama Siswa": s.fullName,
                    "Username": s.cbtAccount,
                    "Password": s.cbtPassword || '-'
                }));

                const worksheet = XLSX.utils.json_to_sheet(exportData);

                // Set column widths
                const wscols = [
                    { wch: 5 },  // No
                    { wch: 30 }, // Nama Siswa
                    { wch: 15 }, // Username
                    { wch: 15 }  // Password
                ];
                worksheet['!cols'] = wscols;

                const workbook = XLSX.utils.book_new();
                XLSX.utils.book_append_sheet(workbook, worksheet, "Akun CBT");
                XLSX.writeFile(workbook, `export_akun_cbt_${new Date().toISOString().split('T')[0]}.xlsx`);

                toast.success("Export berhasil didownload", { id: toastId });
            } else {
                toast.error("Gagal mengambil data", { id: toastId });
            }
        } catch (error) {
            console.error(error);
            toast.error("Terjadi kesalahan saat export", { id: toastId });
        }
    };

    return (
        <div className="bg-slate-900 dark:bg-blue-950 rounded-xl p-5 shadow-sm text-white relative overflow-hidden group text-left">
            <div className="absolute -right-10 -top-10 opacity-10 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                <span className="material-symbols-outlined text-[150px]">computer</span>
            </div>
            <h3 className="text-base font-bold mb-1 relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined">settings_suggest</span> Manajemen CBT
            </h3>
            <p className="text-slate-400 text-sm mb-4 relative z-10">Kelola akun ujian & sinkronisasi nilai.</p>
            <div className="flex flex-col gap-2 relative z-10">
                <Button
                    className="flex items-center justify-center gap-2 w-full py-2 bg-primary hover:bg-blue-600 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50"
                    onClick={handleGenerateCBT}
                    disabled={loading}
                >
                    <span className="material-symbols-outlined text-[18px]">key</span>
                    {loading ? 'Memproses...' : 'Generate Akun CBT'}
                </Button>
                <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium transition-colors border border-slate-700">
                        <span className="material-symbols-outlined text-[16px]">upload</span> Import Nilai
                    </button>
                    <button
                        className="flex-1 flex items-center justify-center gap-2 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-xs font-medium transition-colors border border-slate-700"
                        onClick={handleExportCBT}
                    >
                        <span className="material-symbols-outlined text-[16px]">download</span> Export CBT
                    </button>
                </div>
            </div>
        </div>
    )
}
