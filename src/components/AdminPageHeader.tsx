import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface AddStudentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSuccess: () => void;
}

function AddStudentDialog({ open, onOpenChange, onSuccess }: AddStudentDialogProps) {
    const [formData, setFormData] = useState<any>({
        category: 'reguler',
        gender: 'male',
        role: 'student', // default
        documents: {}
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.id === 'category' ? 'category' : e.target.id]: e.target.value
        });
    };

    const handleCategoryChange = (val: string) => {
        setFormData({ ...formData, category: val });
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
        const file = e.target.files?.[0];
        if (file) {
            // Simulate upload by storing filename
            setFormData((prevFormData: any) => ({
                ...prevFormData,
                documents: {
                    ...prevFormData.documents,
                    [type]: file.name
                }
            }));
            toast.success(`Dokumen ${type.toUpperCase()} dipilih`, {
                description: file.name
            });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch('/api/student/register-student', {
                method: 'POST', // Creating new student
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (data.success) {
                toast.success('Siswa Berhasil Ditambahkan', {
                    description: `Siswa ${formData.fullName} telah berhasil didaftarkan.`
                });
                setFormData({ category: 'reguler', gender: 'male', role: 'student', documents: {} }); // Reset
                onSuccess();
                onOpenChange(false);
                // Trigger a refresh event for the table
                window.dispatchEvent(new CustomEvent('refresh-admin-table'));
            } else {
                toast.error('Gagal Menambahkan Siswa', {
                    description: data.message
                });
            }
        } catch (error) {
            toast.error('Terjadi Kesalahan', {
                description: 'Gagal menghubungi server.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Tambah Siswa Baru</DialogTitle>
                    <DialogDescription>
                        Isi formulir di bawah ini untuk mendaftarkan siswa baru secara manual.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 py-4">
                    {/* Section: Personal Info */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="fullName">Nama Lengkap</Label>
                            <Input id="fullName" value={formData.fullName || ''} onChange={handleChange} required placeholder="Contoh: Budi Santoso" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="nisn">NISN</Label>
                            <Input id="nisn" value={formData.nisn || ''} onChange={handleChange} required placeholder="10 digit NISN" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="dob">Tanggal Lahir</Label>
                            <Input id="dob" type="date" value={formData.dob || ''} onChange={handleChange} required />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="gender">Jenis Kelamin</Label>
                            <Select id="gender" value={formData.gender || ''} onChange={handleChange} required>
                                <option value="male">Laki-laki</option>
                                <option value="female">Perempuan</option>
                            </Select>
                        </div>
                    </div>

                    {/* Section: Address */}
                    <div className="border-t pt-4">
                        <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Alamat & Kontak</h4>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="col-span-1 md:col-span-2 flex flex-col gap-2">
                                <Label htmlFor="address">Alamat Jalan</Label>
                                <Input id="address" value={formData.address || ''} onChange={handleChange} required placeholder="Jl. Mawar No. 123" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="city">Kota / Kabupaten</Label>
                                <Input id="city" value={formData.city || ''} onChange={handleChange} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="province">Provinsi</Label>
                                <Input id="province" value={formData.province || ''} onChange={handleChange} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="parentEmail">Email Orang Tua</Label>
                                <Input id="parentEmail" type="email" value={formData.parentEmail || ''} onChange={handleChange} required />
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="phone">Nomor Telepon (WA)</Label>
                                <Input id="phone" value={formData.phone || ''} onChange={handleChange} required />
                            </div>
                        </div>
                    </div>

                    {/* Section: Documents */}
                    <div className="border-t pt-4">
                        <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Dokumen Pendukung</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="kk">Kartu Keluarga (KK)</Label>
                                <Input id="kk" type="file" onChange={(e) => handleFileChange(e, 'kk')} className="file:text-sm file:font-semibold file:bg-primary/10 file:text-primary file:rounded-full file:border-0 file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20" />
                                {formData.documents?.kk && <span className="text-xs text-green-600 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">check_circle</span> {formData.documents.kk}</span>}
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="akta">Akta Kelahiran</Label>
                                <Input id="akta" type="file" onChange={(e) => handleFileChange(e, 'akta')} className="file:text-sm file:font-semibold file:bg-primary/10 file:text-primary file:rounded-full file:border-0 file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20" />
                                {formData.documents?.akta && <span className="text-xs text-green-600 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">check_circle</span> {formData.documents.akta}</span>}
                            </div>
                            <div className="flex flex-col gap-2">
                                <Label htmlFor="skl">Ijazah / SKL</Label>
                                <Input id="skl" type="file" onChange={(e) => handleFileChange(e, 'skl')} className="file:text-sm file:font-semibold file:bg-primary/10 file:text-primary file:rounded-full file:border-0 file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20" />
                                {formData.documents?.skl && <span className="text-xs text-green-600 flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">check_circle</span> {formData.documents.skl}</span>}
                            </div>

                            {/* Certificate Upload - Only for Achievement Tracks */}
                            {formData.category !== 'reguler' && (
                                <div className="flex flex-col gap-2">
                                    <Label htmlFor="sertifikat">Sertifikat Prestasi</Label>
                                    <Input
                                        id="sertifikat"
                                        type="file"
                                        onChange={(e) => handleFileChange(e, 'sertifikat')}
                                        className="file:text-sm file:font-semibold file:bg-primary/10 file:text-primary file:rounded-full file:border-0 file:px-4 file:py-1 file:mr-4 hover:file:bg-primary/20"
                                    />
                                    {formData.documents?.sertifikat && (
                                        <span className="text-xs text-green-600 flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[14px]">check_circle</span>
                                            {formData.documents.sertifikat}
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Section: Category */}
                    <div className="border-t pt-4">
                        <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Jalur Pendaftaran</h4>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="category" value="reguler" checked={formData.category === 'reguler'} onChange={() => handleCategoryChange('reguler')} className="accent-primary" />
                                <span>Reguler</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="category" value="academic" checked={formData.category === 'academic'} onChange={() => handleCategoryChange('academic')} className="accent-primary" />
                                <span>Prestasi Akademik</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="radio" name="category" value="non-academic" checked={formData.category === 'non-academic'} onChange={() => handleCategoryChange('non-academic')} className="accent-primary" />
                                <span>Prestasi Non-Akademik</span>
                            </label>
                        </div>
                    </div>

                    <DialogFooter className="mt-6">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Menyimpan...' : 'Tambah Siswa'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default function AdminPageHeader() {
    const [showAddDialog, setShowAddDialog] = useState(false);

    return (
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 text-left">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Manajemen Pendaftar</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola data pendaftar, verifikasi dokumen, dan akun CBT.</p>
            </div>
            <div className="flex gap-3">
                <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">file_download</span>
                    Export Laporan
                </button>
                <button
                    onClick={() => setShowAddDialog(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-lg text-sm font-bold transition-colors shadow-sm shadow-blue-200 dark:shadow-none cursor-pointer"
                >
                    <span className="material-symbols-outlined text-[20px]">add</span>
                    Tambah Siswa
                </button>
            </div>

            <AddStudentDialog
                open={showAddDialog}
                onOpenChange={setShowAddDialog}
                onSuccess={() => { }}
            />
        </div>
    )
}
