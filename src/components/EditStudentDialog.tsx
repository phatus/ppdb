import { useState, useEffect } from "react";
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

interface EditStudentDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    student: any;
    onSuccess: () => void;
}

export default function EditStudentDialog({ open, onOpenChange, student, onSuccess }: EditStudentDialogProps) {
    const [formData, setFormData] = useState<any>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (student) {
            setFormData({ ...student });
        }
    }, [student]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.id === 'category' ? 'category' : e.target.id]: e.target.value
        });
    };

    const handleCategoryChange = (val: string) => {
        setFormData({ ...formData, category: val });
    }

    const [newFiles, setNewFiles] = useState<{ [key: string]: File | null }>({
        kk: null,
        akta: null,
        skl: null,
        pasFoto: null
    });

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
        if (e.target.files && e.target.files[0]) {
            setNewFiles({ ...newFiles, [type]: e.target.files[0] });
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // 1. Update Text Data
            const res = await fetch('/api/student/register-student', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (!data.success) {
                throw new Error(data.message || 'Gagal memperbarui data siswa');
            }

            // 2. Upload New Files (if any)
            const filesToUpload = Object.entries(newFiles).filter(([_, file]) => file !== null);
            if (filesToUpload.length > 0) {
                const uploadFormData = new FormData();
                uploadFormData.append('studentId', formData.id);

                if (newFiles.kk) uploadFormData.append('kk', newFiles.kk);
                if (newFiles.akta) uploadFormData.append('akta', newFiles.akta);
                if (newFiles.skl) uploadFormData.append('skl', newFiles.skl);
                if (newFiles.pasFoto) uploadFormData.append('pasFoto', newFiles.pasFoto);

                const uploadRes = await fetch('/api/student/upload', {
                    method: 'POST',
                    body: uploadFormData
                });

                const uploadData = await uploadRes.json();
                if (!uploadData.success) {
                    toast.warning('Data tersimpan, namun gagal mengupload dokumen baru.');
                }
            }

            toast.success('Data Berhasil Diperbarui', {
                description: `Data siswa ${formData.fullName} telah berhasil diupdate.`
            });
            onSuccess();
            onOpenChange(false);
            setNewFiles({ kk: null, akta: null, skl: null, pasFoto: null }); // Reset keys

        } catch (error: any) {
            toast.error('Terjadi Kesalahan', {
                description: error.message || 'Gagal menghubungi server.'
            });
        } finally {
            setLoading(false);
        }
    };

    // Helper to render file input
    const renderFileInput = (label: string, key: string, currentPath?: string) => (
        <div className="flex flex-col gap-2">
            <Label htmlFor={key}>{label}</Label>
            {currentPath && (
                <div className="flex items-center gap-2 text-sm text-blue-600 mb-1">
                    <span className="material-symbols-outlined text-[18px]">description</span>
                    <a href={currentPath} target="_blank" rel="noopener noreferrer" className="hover:underline truncate max-w-[200px]">
                        Lihat Dokumen Saat Ini
                    </a>
                </div>
            )}
            <Input
                id={key}
                type="file"
                accept={key === 'pasFoto' ? "image/*" : ".pdf,image/*"}
                onChange={(e) => handleFileChange(e, key)}
                className={newFiles[key] ? "border-green-500" : ""}
            />
            {newFiles[key] && <p className="text-xs text-green-600">File dipilih: {newFiles[key]?.name}</p>}
        </div>
    );

    if (!student) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Data Siswa</DialogTitle>
                    <DialogDescription>
                        Edit informsi lengkap siswa di bawah ini. Klik Simpan untuk menyimpan perubahan.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 py-4">
                    {/* Section: Personal Info */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="fullName">Nama Lengkap</Label>
                            <Input id="fullName" value={formData.fullName || ''} onChange={handleChange} required />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="nisn">NISN</Label>
                            <Input id="nisn" value={formData.nisn || ''} onChange={handleChange} required />
                        </div>
                        <div className="flex flex-col gap-2">
                            <Label htmlFor="schoolOrigin">Asal Sekolah</Label>
                            <Input id="schoolOrigin" value={formData.schoolOrigin || ''} onChange={handleChange} required />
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
                                <Input id="address" value={formData.address || ''} onChange={handleChange} required />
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

                    {/* Section: Documents */}
                    <div className="border-t pt-4">
                        <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Dokumen Pendukung</h4>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {renderFileInput("Kartu Keluarga (KK)", "kk", formData.documents?.kk)}
                            {renderFileInput("Akta Kelahiran", "akta", formData.documents?.akta)}
                            {renderFileInput("Surat Keterangan Lulus (SKL)", "skl", formData.documents?.skl)}
                            {renderFileInput("Pas Foto 3x4", "pasFoto", formData.photoProfile)}
                        </div>
                    </div>

                    <DialogFooter className="mt-6">
                        <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? 'Menyimpan...' : 'Simpan Perubahan'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
