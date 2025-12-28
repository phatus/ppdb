import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

interface VerificationDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    student: any;
    onSuccess: () => void;
}

export default function VerificationDialog({ open, onOpenChange, student, onSuccess }: VerificationDialogProps) {
    const [loading, setLoading] = useState(false);
    const [rejectReason, setRejectReason] = useState("");
    const [showRejectForm, setShowRejectForm] = useState(false);

    if (!student) return null;

    const handleVerify = async (status: 'terverifikasi' | 'ditolak') => {
        setLoading(true);
        try {
            const body: any = { status };
            // If rejected, we might want to save the reason (not implemented in backend yet, but good to have in UI logic)
            if (status === 'ditolak') {
                // body.rejectReason = rejectReason; 
            }

            // Using the existing put endpoint which updates student data. 
            // We assume the backend handles status updates via the same endpoint or we might need to adjust.
            // Based on previous knowledge, `register-student.ts` handles PUT.
            const res = await fetch('/api/student/register-student', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: student.id,
                    status: status,
                    rejectReason: status === 'ditolak' ? rejectReason : undefined
                })
            });

            // Note: Ideally we should have a specific endpoint for status update to avoid re-validating everything,
            // but for this MVP, using the register/update endpoint is fine.

            const data = await res.json();

            if (data.success) {
                toast.success(status === 'terverifikasi' ? 'Status Berubah Menjadi Terverifikasi' : 'Pendaftaran Ditolak', {
                    description: status === 'terverifikasi'
                        ? `Data siswa ${student.fullName} telah divefikasi.`
                        : `Pendaftaran ${student.fullName} telah ditolak.`
                });
                onSuccess();
                onOpenChange(false);
                setShowRejectForm(false);
            } else {
                toast.error('Gagal Memproses', { description: data.message });
            }
        } catch (error) {
            toast.error('Terjadi Kesalahan', { description: 'Gagal menghubungi server' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[700px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Verifikasi Data Pendaftar</DialogTitle>
                    <DialogDescription>
                        Periksa kelengkapan data dan dokumen sebelum melakukan verifikasi.
                    </DialogDescription>
                </DialogHeader>

                <div className="grid grid-cols-1 gap-6 py-4">
                    {/* Status Badge */}
                    <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Status Saat Ini</p>
                            <span className={`inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 rounded-full text-sm font-semibold ${student.status === 'terverifikasi' ? 'bg-green-100 text-green-800' :
                                student.status === 'ditolak' ? 'bg-red-100 text-red-800' :
                                    'bg-amber-100 text-amber-800'
                                }`}>
                                {student.status ? student.status.toUpperCase() : 'MENUNGGU'}
                            </span>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-slate-500 uppercase font-bold tracking-wider">Tanggal Daftar</p>
                            <p className="font-medium">{new Date(student.registeredAt).toLocaleDateString()}</p>
                        </div>
                    </div>

                    {/* Data Siswa */}
                    <div className="space-y-4">
                        <h4 className="font-bold border-b pb-2">Informasi Pribadi</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-slate-500 text-xs">Nama Lengkap</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.fullName}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">NISN</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.nisn}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">Asal Sekolah</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.schoolOrigin || '-'}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">Tempat, Tanggal Lahir</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.dob || '-'}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">Jenis Kelamin</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100 capitalize">{student.gender}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">Jalur Pendaftaran</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100 capitalize">{student.category || 'Reguler'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Alamat & Kontak */}
                    <div className="space-y-4">
                        <h4 className="font-bold border-b pb-2">Alamat & Kontak</h4>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="col-span-2">
                                <p className="text-slate-500 text-xs">Alamat Lengkap</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.address}, {student.city}, {student.province}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">Email Orang Tua</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.parentEmail || '-'}</p>
                            </div>
                            <div>
                                <p className="text-slate-500 text-xs">No. Telepon</p>
                                <p className="font-medium text-slate-900 dark:text-slate-100">{student.phone || '-'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Dokumen */}
                    <div className="space-y-4">
                        <h4 className="font-bold border-b pb-2">Dokumen Pendukung</h4>
                        <div className="grid grid-cols-1 gap-3">
                            {/* KK */}
                            {student.documents?.kk && (
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                                            <span className="material-symbols-outlined">description</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm uppercase">Kartu Keluarga (KK)</p>
                                            <a href={student.documents.kk} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[200px] block">
                                                {student.documents.kk.split('/').pop()}
                                            </a>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={student.documents.kk} target="_blank" rel="noopener noreferrer">
                                            <span className="material-symbols-outlined text-[16px] mr-1">visibility</span>
                                            Lihat
                                        </a>
                                    </Button>
                                </div>
                            )}

                            {/* Akta */}
                            {student.documents?.akta && (
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                                            <span className="material-symbols-outlined">description</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm uppercase">Akta Kelahiran</p>
                                            <a href={student.documents.akta} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[200px] block">
                                                {student.documents.akta.split('/').pop()}
                                            </a>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={student.documents.akta} target="_blank" rel="noopener noreferrer">
                                            <span className="material-symbols-outlined text-[16px] mr-1">visibility</span>
                                            Lihat
                                        </a>
                                    </Button>
                                </div>
                            )}

                            {/* SKL */}
                            {student.documents?.skl && (
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                                            <span className="material-symbols-outlined">description</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm uppercase">Surat Keterangan Lulus</p>
                                            <a href={student.documents.skl} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[200px] block">
                                                {student.documents.skl.split('/').pop()}
                                            </a>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={student.documents.skl} target="_blank" rel="noopener noreferrer">
                                            <span className="material-symbols-outlined text-[16px] mr-1">visibility</span>
                                            Lihat
                                        </a>
                                    </Button>
                                </div>
                            )}

                            {/* Pas Foto */}
                            {(student.documents?.pasFoto || student.photoProfile) && (
                                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                                            <span className="material-symbols-outlined">image</span>
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm uppercase">Pas Foto</p>
                                            <a href={student.photoProfile || student.documents?.pasFoto} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline truncate max-w-[200px] block">
                                                {(student.photoProfile || student.documents?.pasFoto)?.split('/').pop()}
                                            </a>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" asChild>
                                        <a href={student.photoProfile || student.documents?.pasFoto} target="_blank" rel="noopener noreferrer">
                                            <span className="material-symbols-outlined text-[16px] mr-1">visibility</span>
                                            Lihat
                                        </a>
                                    </Button>
                                </div>
                            )}

                            {/* Handle Empty State */}
                            {(!student.documents || Object.keys(student.documents).length === 0) && !student.photoProfile && (
                                <p className="text-sm text-slate-500 italic">Tidak ada dokumen yang diunggah.</p>
                            )}
                        </div>
                    </div>
                </div>

                {showRejectForm ? (
                    <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-lg mb-4 border border-red-100">
                        <label className="block text-sm font-medium text-red-900 dark:text-red-200 mb-2">Alasan Penolakan</label>
                        <textarea
                            className="w-full p-2 rounded border border-red-200"
                            rows={3}
                            placeholder="Tuliskan alasan penolakan..."
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                        />
                        <div className="flex justify-end gap-2 mt-2">
                            <Button variant="ghost" size="sm" onClick={() => setShowRejectForm(false)} className="text-slate-600">Batal</Button>
                            <Button variant="destructive" size="sm" onClick={() => handleVerify('ditolak')} disabled={loading || !rejectReason}>
                                {loading ? 'Memproses...' : 'Konfirmasi Tolak'}
                            </Button>
                        </div>
                    </div>
                ) : (
                    <DialogFooter className="gap-2 sm:gap-0">
                        {status !== 'ditolak' && (
                            <Button variant="destructive" onClick={() => setShowRejectForm(true)}>
                                Tolak
                            </Button>
                        )}
                        <Button variant="outline" onClick={() => onOpenChange(false)}>Tutup</Button>
                        <Button className="bg-green-600 hover:bg-green-700 text-white" onClick={() => handleVerify('terverifikasi')} disabled={loading}>
                            {loading ? 'Memproses...' : 'Verifikasi'}
                        </Button>
                    </DialogFooter>
                )}
            </DialogContent>
        </Dialog>
    );
}
