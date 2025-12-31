import { useState, useEffect } from "react";
import EditStudentDialog from "./EditStudentDialog";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";
import { toast } from "sonner";
import { generateExamCardPDF } from "../lib/pdfGenerator";

export default function StudentTable() {
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editStudent, setEditStudent] = useState<any>(null);
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [settings, setSettings] = useState<any>(null);

    // Delete state
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState<any>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const fetchStudents = () => {
        setLoading(true);
        fetch('/api/student/register-student?filter=mine')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setStudents(data.students || []);
                }
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch students:", err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchStudents();
        // Fetch Settings
        fetch('/api/admin/settings')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setSettings(data.settings);
                }
            })
            .catch(err => console.error("Failed to load settings for PDF", err));
    }, []);

    const handleEdit = (student: any) => {
        setEditStudent(student);
        setShowEditDialog(true);
    };

    const handlePrint = async (student: any) => {
        // Dynamic import to avoid SSR issues if any, though this is a client component
        const { jsPDF } = await import("jspdf");

        const doc = new jsPDF({
            orientation: "portrait",
            unit: "mm",
            format: "a4",
        });

        // --- KOP SURAT ---
        // Logo (Placeholder Circle)
        doc.setDrawColor(0);
        doc.setFillColor(200, 200, 200);
        doc.circle(25, 25, 12, "F");
        doc.setFontSize(10);
        doc.text("LOGO", 25, 26, { align: "center" });

        // School Name & Address
        doc.setFont("helvetica", "bold");
        doc.setFontSize(18);
        doc.text("SMA NEGERI 1 CONTOH", 105, 20, { align: "center" });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(10);
        doc.text("Jl. Pendidikan No. 123, Kota Contoh, Provinsi Contoh 12345", 105, 26, { align: "center" });
        doc.text("Website: www.sman1contoh.sch.id | Email: info@sman1contoh.sch.id", 105, 31, { align: "center" });

        // Line Separator
        doc.setLineWidth(0.5);
        doc.line(15, 38, 195, 38);
        doc.setLineWidth(0.2);
        doc.line(15, 39, 195, 39);

        // --- TITLE ---
        doc.setFont("helvetica", "bold");
        doc.setFontSize(14);
        doc.text("BUKTI PENDAFTARAN PPDB", 105, 50, { align: "center" });
        doc.setFontSize(12);
        doc.text("TAHUN AJARAN 2024/2025", 105, 56, { align: "center" });

        // --- CONTENT ---
        doc.setFont("helvetica", "normal");
        doc.setFontSize(11);

        const startY = 75;
        const lineHeight = 8;
        const leftColX = 30;
        const centerColX = 75;
        const rightColX = 80;

        const addRow = (label: string, value: string, y: number) => {
            doc.text(label, leftColX, y);
            doc.text(":", centerColX, y);
            doc.text(value || "-", rightColX, y);
        };

        addRow("Nomor Pendaftaran", `: ${student.id}`, startY);
        addRow("Nama Lengkap", `: ${student.fullName}`, startY + lineHeight);
        addRow("NISN", `: ${student.nisn}`, startY + lineHeight * 2);
        addRow("Tempat, Tanggal Lahir", `: ${student.dob || "-"}`, startY + lineHeight * 3); // Todo: Add Place of birth to form if needed
        addRow("Jenis Kelamin", `: ${student.gender === 'male' ? 'Laki-laki' : 'Perempuan'}`, startY + lineHeight * 4);
        addRow("Jalur Pendaftaran", `: ${student.category ? student.category.toUpperCase() : 'REGULER'}`, startY + lineHeight * 5);
        addRow("Alamat", `: ${student.address}, ${student.city}`, startY + lineHeight * 6);
        addRow("Status Pendaftaran", `: ${student.status === 'terverifikasi' ? 'TERVERIFIKASI' : 'MENUNGGU VERIFIKASI'}`, startY + lineHeight * 7);

        // --- FOOTER / SIGNATURE ---
        const footerY = 180;
        const date = new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });

        doc.setFontSize(11);

        // Student Signature Area (Left)
        doc.text(`Kota Contoh, ${date}`, 30, footerY);
        doc.text("Calon Peserta Didik,", 30, footerY + 6);
        doc.text("_______________________", 30, footerY + 25);
        doc.text(`( ${student.fullName} )`, 30, footerY + 30);

        // Committee Signature Area (Right)
        doc.text("Mengetahui,", 140, footerY);
        doc.text("Panitia PPDB,", 140, footerY + 6);
        // Placeholder for signature image or space
        doc.text("_______________________", 140, footerY + 25);
        doc.text("( Nama Panitia )", 140, footerY + 30);
        doc.text("NIP. 19800101 200001 1 001", 140, footerY + 35);

        // Info Note
        doc.setFontSize(9);
        doc.setTextColor(100);
        doc.text("Catatan: Simpan bukti pendaftaran ini sebagai syarat validasi data.", 105, 270, { align: "center" });

        // Open in new window instead of download
        window.open(doc.output('bloburl'), '_blank');
    };

    const handleDelete = (student: any) => {
        setStudentToDelete(student);
        setShowDeleteDialog(true);
    };

    const confirmDelete = async () => {
        if (!studentToDelete) return;

        setDeleteLoading(true);
        const toastId = toast.loading('Menghapus data...');

        try {
            const res = await fetch(`/api/student/${studentToDelete.id}`, {
                method: 'DELETE'
            });

            const data = await res.json();

            if (data.success) {
                toast.success('Data berhasil dihapus', { id: toastId });
                fetchStudents();
                setShowDeleteDialog(false);
            } else {
                toast.error(data.message || 'Gagal menghapus data', { id: toastId });
            }
        } catch (err) {
            console.error(err);
            toast.error('Terjadi kesalahan sistem', { id: toastId });
        } finally {
            setDeleteLoading(false);
            setStudentToDelete(null);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-[#0d141b] dark:text-white flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">groups</span>
                    Data Calon Siswa
                </h2>
                <a href="/student-registration">
                    <button className="flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-bold h-10 px-5 shadow-sm shadow-blue-200 dark:shadow-none transition-all active:scale-95">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        <span>Tambah Murid</span>
                    </button>
                </a>
            </div>
            {/* Table Container */}
            <div className="w-full bg-white dark:bg-[#1a2632] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden text-left">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                        <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-bold text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-700">
                            <tr>
                                <th className="px-6 py-4" scope="col">Nama Lengkap</th>
                                <th className="px-6 py-4" scope="col">NISN</th>
                                <th className="px-6 py-4" scope="col">Jalur</th>
                                <th className="px-6 py-4" scope="col">Status</th>
                                <th className="px-6 py-4" scope="col">Keterangan</th>
                                <th className="px-6 py-4 text-right" scope="col">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">Memuat data...</td>
                                </tr>
                            ) : students.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">Belum ada data calon siswa yang terdaftar.</td>
                                </tr>
                            ) : (
                                students.map((student) => (
                                    <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-[#0d141b] dark:text-white">
                                            <div className="flex items-center gap-3">
                                                {student.photoProfile ? (
                                                    <img src={student.photoProfile} alt={student.fullName} className="size-8 rounded-full object-cover border border-slate-200 dark:border-slate-700" />
                                                ) : (
                                                    <div className="size-8 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs font-bold">
                                                        {student.fullName ? student.fullName.substring(0, 2).toUpperCase() : '??'}
                                                    </div>
                                                )}
                                                {student.fullName}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">{student.nisn}</td>
                                        <td className="px-6 py-4 capitalize">{student.category || 'Reguler'}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border ${student.status === 'terverifikasi'
                                                ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800'
                                                : student.status === 'ditolak'
                                                    ? 'bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800'
                                                    : 'bg-yellow-50 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
                                                }`}>
                                                <span className={`size-1.5 rounded-full ${student.status === 'terverifikasi' ? 'bg-green-500' :
                                                    student.status === 'ditolak' ? 'bg-red-500' :
                                                        'bg-yellow-500 animate-pulse'
                                                    }`}></span>
                                                {student.status === 'terverifikasi' ? 'TERVERIFIKASI' :
                                                    student.status === 'ditolak' ? 'DITOLAK' :
                                                        'MENUNGGU VERIFIKASI'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {student.status === 'ditolak' ? (
                                                <span className="text-sm text-red-600 dark:text-red-400 font-medium">
                                                    {student.rejectReason}
                                                </span>
                                            ) : (
                                                <span className="text-slate-400">-</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {/* Edit Button */}
                                                <button
                                                    onClick={() => handleEdit(student)}
                                                    className="size-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                                                    title="Edit Data">
                                                    <span className="material-symbols-outlined text-[20px]">edit</span>
                                                </button>

                                                {/* Print Registration Proof Button */}
                                                <button
                                                    onClick={() => handlePrint(student)}
                                                    className="size-9 flex items-center justify-center rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                                                    title="Cetak Bukti Pendaftaran">
                                                    <span className="material-symbols-outlined text-[20px]">print</span>
                                                </button>

                                                {student.status !== 'terverifikasi' && (
                                                    <button
                                                        onClick={() => handleDelete(student)}
                                                        className="size-9 flex items-center justify-center rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
                                                        title="Hapus Data">
                                                        <span className="material-symbols-outlined text-[20px]">delete</span>
                                                    </button>
                                                )}

                                                <div className="relative group/tooltip">
                                                    <button
                                                        onClick={() => generateExamCardPDF(student, settings)}
                                                        className={`size-9 flex items-center justify-center rounded-lg border transition-colors ${student.cbtAccount
                                                            ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 border-indigo-100 dark:border-indigo-900/50'
                                                            : 'bg-slate-50 dark:bg-slate-800/50 text-slate-400 cursor-not-allowed border-slate-100 dark:border-slate-700'
                                                            }`} disabled={!student.cbtAccount} title={student.cbtAccount ? "Cetak Kartu Login CBT" : "Kartu Belum Diterbitkan"}>
                                                        <span className="material-symbols-outlined text-[20px]">badge</span>
                                                    </button>
                                                    {student.status !== 'terverifikasi' && (
                                                        <span className="absolute bottom-full mb-2 hidden group-hover/tooltip:block text-xs bg-slate-800 text-white py-1 px-2 rounded whitespace-nowrap right-0 z-10">Tersedia setelah verifikasi</span>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Pagination / Footer */}
                <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-700 px-6 py-3 bg-slate-50 dark:bg-slate-800/50">
                    <p className="text-xs text-slate-500">Menampilkan {students.length} data siswa</p>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 rounded text-xs font-medium bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-400 cursor-not-allowed">Halaman Sebelumnya</button>
                        <button className="px-3 py-1 rounded text-xs font-medium bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-400 cursor-not-allowed">Halaman Berikutnya</button>
                    </div>
                </div>
            </div>

            {/* Edit Dialog */}
            <EditStudentDialog
                open={showEditDialog}
                onOpenChange={setShowEditDialog}
                student={editStudent}
                onSuccess={fetchStudents}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteConfirmationDialog
                open={showDeleteDialog}
                onOpenChange={setShowDeleteDialog}
                title="Hapus Data Siswa"
                description={`Apakah Anda yakin ingin menghapus data siswa ${studentToDelete?.fullName}? Tindakan ini tidak dapat dibatalkan.`}
                onConfirm={confirmDelete}
                loading={deleteLoading}
            />

            {/* Information Alert */}
            <div className="mt-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-800 flex gap-3 items-start">
                <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 shrink-0 mt-0.5">info</span>
                <div className="flex-1 text-left">
                    <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-1">Informasi Penting</h4>
                    <p className="text-sm text-blue-700 dark:text-blue-400/80 leading-relaxed">
                        Data siswa yang berstatus <span className="font-semibold">Terverifikasi</span> tidak dapat diubah kembali. Jika terdapat kesalahan data pada status terverifikasi, silakan hubungi panitia PPDB melalui kontak yang tersedia. Untuk siswa yang lolos seleksi berkas, tombol <span className="font-semibold inline-flex items-center gap-1 px-1 py-0.5 bg-indigo-100 dark:bg-indigo-900/50 rounded text-xs"><span className="material-symbols-outlined text-[10px]">badge</span> Kartu CBT</span> akan aktif.
                    </p>
                </div>
            </div>
        </div>
    )
}
