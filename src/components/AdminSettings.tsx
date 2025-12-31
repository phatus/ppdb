
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

// !IMPORTANT! I need to ensure Switch component exists or use a simple checkbox if not.
// The user has `sonner`, `dialog`, etc. Let's assume standard shadcn switch might not be installed.
// I will check for it in file list. If not, I'll fallback to a styled checkbox.
// I see `checkbox` in file list: `@radix-ui/react-checkbox`.
// I will make a simple Switch here if needed or use checkbox.
// For now, I'll stick to a styled checkbox if UI library is missing Switch, 
// OR I will just use standard input checkbox to be safe and fast.

export default function AdminSettings() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState({
        schoolName: "",
        logoUrl: "", // Add logoUrl to state
        academicYear: "",
        registrationLive: true,
        announcement: {
            active: false,
            message: ""
        },
        contact: {
            address: "",
            phone: "",
            email: ""
        },
        schedule: {
            registrationOpen: { date: "", monthYear: "", status: "", details: [] as string[] },
            registrationClose: { date: "", monthYear: "", status: "", details: [] as string[] },
            selectionTest: { date: "", monthYear: "", status: "", details: [] as string[] }
        }
    });

    useEffect(() => {
        fetch('/api/admin/settings')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setSettings(data.settings);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to load settings:", err);
                toast.error("Gagal memuat pengaturan");
                setLoading(false);
            });
    }, []);

    const handleChange = (section: string, field: string, value: any) => {
        setSettings(prev => {
            if (section === 'root') {
                return { ...prev, [field]: value };
            }
            return {
                ...prev,
                [section]: {
                    ...(prev as any)[section],
                    [field]: value
                }
            };
        });
    };

    const handleSave = async () => {
        setSaving(true);
        try {
            const res = await fetch('/api/admin/settings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ settings })
            });
            const data = await res.json();

            if (data.success) {
                toast.success("Pengaturan Berhasil Disimpan", {
                    description: "Perubahan telah diterapkan ke sistem."
                });
            } else {
                toast.error("Gagal Menyimpan", { description: data.message });
            }
        } catch (error) {
            toast.error("Terjadi Kesalahan", { description: "Gagal menghubungi server" });
        } finally {
            setSaving(false);
        }
    };

    const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('logo', file);

        const toastId = toast.loading("Mengupload logo...");

        try {
            const res = await fetch('/api/admin/upload-logo', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();

            if (data.success) {
                setSettings(prev => ({ ...prev, logoUrl: data.url }));
                toast.success("Logo Berhasil Diupload", { id: toastId });
            } else {
                toast.error("Gagal Upload", { description: data.message, id: toastId });
            }
        } catch (error) {
            toast.error("Error Upload", { description: "Gagal menghubungi server", id: toastId });
        }
    };

    const MONTH_NAMES = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    const getIsoDate = (dateStr: string, monthYearStr: string) => {
        try {
            if (!dateStr || !monthYearStr) return "";

            // Split by any whitespace or comma
            const parts = monthYearStr.trim().split(/[\s,]+/);
            if (parts.length < 2) return "";

            const monthNameInput = parts[0].toLowerCase();
            const year = parts[1];

            const monthIndex = MONTH_NAMES.findIndex(m => m.toLowerCase() === monthNameInput);
            if (monthIndex === -1) return "";

            const month = (monthIndex + 1).toString().padStart(2, '0');
            return `${year}-${month}-${dateStr.padStart(2, '0')}`;
        } catch (e) {
            console.error("Date parsing error", e);
            return "";
        }
    };

    const handleDateChange = (scheduleKey: string, isoValue: string) => {
        // isoValue from input type="date" is always YYYY-MM-DD
        if (!isoValue) return;

        const [year, monthStr, dayStr] = isoValue.split('-');

        const monthIndex = parseInt(monthStr, 10) - 1;
        if (monthIndex < 0 || monthIndex > 11) return;

        const monthName = MONTH_NAMES[monthIndex];
        const monthYearPart = `${monthName} ${year}`;

        // Use functional state update to ensure we have latest state
        setSettings(prev => {
            const currentSchedule = prev.schedule || {
                registrationOpen: { date: "", monthYear: "", status: "", details: [] },
                registrationClose: { date: "", monthYear: "", status: "", details: [] },
                selectionTest: { date: "", monthYear: "", status: "", details: [] }
            };

            const currentKey = scheduleKey as keyof typeof currentSchedule;
            const currentItem = currentSchedule[currentKey] || { date: "", monthYear: "", status: "", details: [] };

            return {
                ...prev,
                schedule: {
                    ...currentSchedule,
                    [currentKey]: {
                        ...currentItem,
                        date: dayStr,
                        monthYear: monthYearPart
                    }
                }
            };
        });
    };

    const handleDetailsChange = (scheduleKey: string, textValue: string) => {
        const detailsArray = textValue.split('\n').filter(line => line.trim() !== '');

        setSettings(prev => {
            const currentSchedule = prev.schedule || {
                registrationOpen: { date: "", monthYear: "", status: "", details: [] },
                registrationClose: { date: "", monthYear: "", status: "", details: [] },
                selectionTest: { date: "", monthYear: "", status: "", details: [] }
            };

            const currentKey = scheduleKey as keyof typeof currentSchedule;
            const currentItem = currentSchedule[currentKey] || { date: "", monthYear: "", status: "", details: [] };

            return {
                ...prev,
                schedule: {
                    ...currentSchedule,
                    [currentKey]: {
                        ...currentItem,
                        details: detailsArray
                    }
                }
            };
        });
    };

    if (loading) {
        return <div className="p-8 text-center text-slate-500">Memuat pengaturan...</div>;
    }

    return (
        <div className="flex flex-col gap-8 max-w-4xl mx-auto pb-12">

            {/* ... (Previous sections unchanged) ... */}

            {/* General Settings */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-900/50">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Umum & Aplikasi</h3>
                    <p className="text-sm text-slate-500">Konfigurasi dasar aplikasi dan tahun ajaran.</p>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4 md:col-span-2 border-b border-slate-100 dark:border-slate-800 pb-6 mb-2">
                        <Label>Logo Sekolah</Label>
                        <div className="flex items-start gap-6">
                            <div className="shrink-0">
                                {settings.logoUrl ? (
                                    <div className="relative h-32 w-32 rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden bg-white flex items-center justify-center p-2">
                                        <img
                                            src={settings.logoUrl}
                                            alt="Logo Sekolah"
                                            className="max-w-full max-h-full object-contain"
                                        />
                                        <button
                                            onClick={() => setSettings(prev => ({ ...prev, logoUrl: "" }))}
                                            className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                                            title="Hapus Logo"
                                        >
                                            <span className="material-symbols-outlined text-[14px]">close</span>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="h-32 w-32 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 gap-2 bg-slate-50 dark:bg-slate-900">
                                        <span className="material-symbols-outlined text-4xl">image</span>
                                        <span className="text-xs">Belum ada logo</span>
                                    </div>
                                )}
                            </div>
                            <div className="space-y-2 flex-1 max-w-sm">
                                <Label htmlFor="logoUpload" className="cursor-pointer">
                                    <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors text-sm font-medium">
                                        <span className="material-symbols-outlined text-[18px]">upload</span>
                                        Pilih Logo Baru
                                    </div>
                                    <input
                                        id="logoUpload"
                                        type="file"
                                        className="hidden"
                                        accept="image/png, image/jpeg, image/jpg"
                                        onChange={handleLogoUpload}
                                    />
                                </Label>
                                <p className="text-xs text-slate-500">
                                    Format: PNG, JPG, JPEG. Maksimal 2MB. Disarankan menggunakan logo dengan latar belakang transparan.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="schoolName">Nama Sekolah / Instansi</Label>
                        <Input
                            id="schoolName"
                            value={settings.schoolName}
                            onChange={(e) => handleChange('root', 'schoolName', e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="academicYear">Tahun Ajaran Aktif</Label>
                        <Input
                            id="academicYear"
                            value={settings.academicYear}
                            onChange={(e) => handleChange('root', 'academicYear', e.target.value)}
                            placeholder="Contoh: 2024/2025"
                        />
                    </div>
                </div>
            </div>

            {/* Registration Status */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Status Pendaftaran</h3>
                        <p className="text-sm text-slate-500">Atur ketersediaan formulir pendaftaran.</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className={`text-sm font-bold ${settings.registrationLive ? 'text-green-600' : 'text-slate-500'}`}>
                            {settings.registrationLive ? 'DIBUKA' : 'DITUTUP'}
                        </span>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only peer"
                                checked={settings.registrationLive}
                                onChange={(e) => handleChange('root', 'registrationLive', e.target.checked)}
                            />
                            <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none ring-4 ring-transparent rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-green-600"></div>
                        </label>
                    </div>
                </div>
                <div className="p-6">
                    <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-300 p-4 rounded-lg text-sm border border-blue-100 dark:border-blue-800">
                        <p className="flex gap-2 items-start">
                            <span className="material-symbols-outlined text-[18px] mt-0.5">info</span>
                            <span>Jika dimatikan, calon siswa tidak akan bisa mengakses halaman pendaftaran, namun dashboard admin tetap dapat diakses.</span>
                        </p>
                    </div>
                </div>
            </div>

            {/* Announcement */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-900/50 flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-lg text-slate-900 dark:text-white">Pengumuman / Banner</h3>
                        <p className="text-sm text-slate-500">Tampilkan pesan penting di halaman utama.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            className="sr-only peer"
                            checked={settings.announcement.active}
                            onChange={(e) => handleChange('announcement', 'active', e.target.checked)}
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none ring-4 ring-transparent rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary"></div>
                    </label>
                </div>
                {settings.announcement.active && (
                    <div className="p-6 space-y-4">
                        <Label htmlFor="announcementMsg">Isi Pesan Pengumuman</Label>
                        <textarea
                            id="announcementMsg"
                            className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                            value={settings.announcement.message}
                            onChange={(e) => handleChange('announcement', 'message', e.target.value)}
                            placeholder="Tulis pesan pengumuman di sini..."
                        />
                    </div>
                )}
            </div>

            {/* Contact Info */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-900/50">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Kontak & Informasi</h3>
                    <p className="text-sm text-slate-500">Informasi yang ditampilkan di footer dan halaman kontak.</p>
                </div>
                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2 space-y-2">
                        <Label htmlFor="address">Alamat Lengkap</Label>
                        <Input
                            id="address"
                            value={settings.contact.address}
                            onChange={(e) => handleChange('contact', 'address', e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Nomor Telepon</Label>
                        <Input
                            id="phone"
                            value={settings.contact.phone}
                            onChange={(e) => handleChange('contact', 'phone', e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            id="email"
                            value={settings.contact.email}
                            onChange={(e) => handleChange('contact', 'email', e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Schedule Settings */}
            <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="border-b border-slate-200 dark:border-slate-800 px-6 py-4 bg-slate-50 dark:bg-slate-900/50">
                    <h3 className="font-bold text-lg text-slate-900 dark:text-white">Jadwal Penting</h3>
                    <p className="text-sm text-slate-500">Atur tanggal-tanggal penting yang ditampilkan di landing page.</p>
                </div>
                <div className="p-6 space-y-8">
                    {/* Registration Open */}
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-8">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs">1</div>
                            Pembukaan Pendaftaran
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                            <div className="space-y-2">
                                <Label htmlFor="regOpenDate">Tanggal</Label>
                                <Input
                                    id="regOpenDate"
                                    type="date"
                                    value={getIsoDate(settings.schedule?.registrationOpen?.date, settings.schedule?.registrationOpen?.monthYear)}
                                    onChange={(e) => handleDateChange('registrationOpen', e.target.value)}
                                />
                                <div className="text-xs text-slate-500">
                                    {settings.schedule?.registrationOpen?.date} {settings.schedule?.registrationOpen?.monthYear}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="regOpenStatus">Status Label</Label>
                                <Input
                                    id="regOpenStatus"
                                    value={settings.schedule?.registrationOpen?.status || ""}
                                    onChange={(e) => handleChange('schedule', 'registrationOpen', { ...settings.schedule.registrationOpen, status: e.target.value })}
                                    placeholder="Selesai / Akan Datang"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="regOpenDetails">Detail Informasi (Baris baru)</Label>
                                <textarea
                                    id="regOpenDetails"
                                    className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                    value={settings.schedule?.registrationOpen?.details?.join('\n') || ""}
                                    onChange={(e) => handleDetailsChange('registrationOpen', e.target.value)}
                                    placeholder="Pembukaan akses portal&#10;Pembuatan akun siswa"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Registration Close */}
                    <div className="border-b border-slate-100 dark:border-slate-800 pb-8">
                        <div className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs">2</div>
                            Penutupan Pendaftaran
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                            <div className="space-y-2">
                                <Label htmlFor="regCloseDate">Tanggal</Label>
                                <Input
                                    id="regCloseDate"
                                    type="date"
                                    value={getIsoDate(settings.schedule?.registrationClose?.date, settings.schedule?.registrationClose?.monthYear)}
                                    onChange={(e) => handleDateChange('registrationClose', e.target.value)}
                                />
                                <div className="text-xs text-slate-500">
                                    {settings.schedule?.registrationClose?.date} {settings.schedule?.registrationClose?.monthYear}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="regCloseStatus">Status Label</Label>
                                <Input
                                    id="regCloseStatus"
                                    value={settings.schedule?.registrationClose?.status || ""}
                                    onChange={(e) => handleChange('schedule', 'registrationClose', { ...settings.schedule.registrationClose, status: e.target.value })}
                                    placeholder="Penting / Sedang Berlangsung"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="regCloseDetails">Detail Informasi (Baris baru)</Label>
                                <textarea
                                    id="regCloseDetails"
                                    className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                    value={settings.schedule?.registrationClose?.details?.join('\n') || ""}
                                    onChange={(e) => handleDetailsChange('registrationClose', e.target.value)}
                                    placeholder="Batas akhir upload berkas&#10;Verifikasi data final"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Selection Test */}
                    <div>
                        <div className="font-semibold text-sm text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                            <div className="h-6 w-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs">3</div>
                            Tes Seleksi
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                            <div className="space-y-2">
                                <Label htmlFor="testDate">Tanggal</Label>
                                <Input
                                    id="testDate"
                                    type="date"
                                    value={getIsoDate(settings.schedule?.selectionTest?.date, settings.schedule?.selectionTest?.monthYear)}
                                    onChange={(e) => handleDateChange('selectionTest', e.target.value)}
                                />
                                <div className="text-xs text-slate-500">
                                    {settings.schedule?.selectionTest?.date} {settings.schedule?.selectionTest?.monthYear}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="testStatus">Status Label</Label>
                                <Input
                                    id="testStatus"
                                    value={settings.schedule?.selectionTest?.status || ""}
                                    onChange={(e) => handleChange('schedule', 'selectionTest', { ...settings.schedule.selectionTest, status: e.target.value })}
                                    placeholder="Segera"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="testDetails">Detail Informasi (Baris baru)</Label>
                                <textarea
                                    id="testDetails"
                                    className="flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-800 dark:bg-slate-950 dark:ring-offset-slate-950 dark:placeholder:text-slate-400 dark:focus-visible:ring-slate-300"
                                    value={settings.schedule?.selectionTest?.details?.join('\n') || ""}
                                    onChange={(e) => handleDetailsChange('selectionTest', e.target.value)}
                                    placeholder="Tes Potensi Akademik&#10;Wawancara Siswa"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-end gap-4 mt-4">
                <Button size="lg" onClick={handleSave} disabled={saving} className="min-w-[150px]">
                    {saving ? (
                        <>
                            <span className="material-symbols-outlined animate-spin text-[20px] mr-2">progress_activity</span>
                            Menyimpan...
                        </>
                    ) : (
                        <>
                            <span className="material-symbols-outlined text-[20px] mr-2">save</span>
                            Simpan Perubahan
                        </>
                    )}
                </Button>
            </div>
        </div >
    );
}
