import { useState, useEffect } from "react";
import { toast } from "sonner";
import VerificationDialog from "./VerificationDialog";
import EditStudentDialog from "./EditStudentDialog";
import DeleteConfirmationDialog from "./DeleteConfirmationDialog";
import { generateExamCardPDF } from "../lib/pdfGenerator";
import * as XLSX from 'xlsx';

export default function AdminTable() {
    const [allStudents, setAllStudents] = useState<any[]>([]);
    const [students, setStudents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [showVerificationDialog, setShowVerificationDialog] = useState(false);
    const [showEditDialog, setShowEditDialog] = useState(false);
    const [filterLoading, setFilterLoading] = useState(false);

    // Delete state
    const [showDeleteDialog, setShowDeleteDialog] = useState(false);
    const [studentToDelete, setStudentToDelete] = useState<any>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const [filters, setFilters] = useState({ search: '', status: 'all', category: 'all' });

    const fetchStudents = () => {
        setLoading(true);
        fetch('/api/student/register-student')
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    const fetched = data.students || [];
                    setAllStudents(fetched);
                    // Filter will apply automatically via useEffect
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

        const handleRefresh = () => fetchStudents();
        const handleFilter = (e: any) => {
            setFilters(e.detail);
        };

        window.addEventListener('refresh-admin-table', handleRefresh);
        window.addEventListener('filter-admin-data', handleFilter);

    }, [filters]);

    // Apply filters locally when simple filters change or allStudents updates
    useEffect(() => {
        let result = [...allStudents];

        // Search
        if (filters.search) {
            const lowerSearch = filters.search.toLowerCase();
            result = result.filter(s =>
                (s.fullName && s.fullName.toLowerCase().includes(lowerSearch)) ||
                (s.nisn && s.nisn.includes(lowerSearch))
            );
        }

        // Status
        if (filters.status !== 'all') {
            if (filters.status === 'pending') {
                result = result.filter(s => !s.status || (s.status !== 'terverifikasi' && s.status !== 'ditolak'));
            } else {
                result = result.filter(s => s.status === filters.status);
            }
        }

        // Category
        if (filters.category !== 'all') {
            if (filters.category === 'reguler') {
                result = result.filter(s => !s.category || s.category === 'reguler');
            } else {
                result = result.filter(s => s.category === filters.category);
            }
        }

        setStudents(result);
        setFilterLoading(false);
    }, [filters, allStudents]);

    const handleFilterChange = (key: string, value: string) => {
        setFilterLoading(true);
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleVerifyClick = (student: any) => {
        setSelectedStudent(student);
        setShowVerificationDialog(true);
    };

    const handleEditClick = (student: any) => {
        setSelectedStudent(student);
        setShowEditDialog(true);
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
            console.error('Delete error:', err);
            toast.error('Terjadi kesalahan sistem', { id: toastId });
        } finally {
            setDeleteLoading(false);
            setStudentToDelete(null);
        }
    };

    const getInitials = (name: string) => {
        return name ? name.substring(0, 2).toUpperCase() : '??';
    };

    const formatDate = (dateString: string) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });
    };

    const handleExport = () => {
        // Map data to export format with separate CBT columns
        const exportData = students.map((s, index) => ({
            "No": index + 1,
            "NISN": s.nisn,
            "Nama Lengkap": s.fullName,
            "Jalur": s.category,
            "Status": s.status || 'Menunggu',
            "Asal Sekolah": s.schoolOrigin || '-',
            // Explicitly separating CBT Account and Password
            "Username CBT": s.cbtAccount || 'Belum dibuat',
            "Password CBT": s.cbtPassword || 'Belum dibuat',
            "Tanggal Daftar": formatDate(s.registeredAt),
            "Alamat": s.address,
            "Kota": s.city,
            "Telepon": s.phone
        }));

        const worksheet = XLSX.utils.json_to_sheet(exportData);

        // Set column widths
        const wscols = [
            { wch: 4 },  // No
            { wch: 15 }, // NISN
            { wch: 30 }, // Nama Lengkap
            { wch: 15 }, // Jalur
            { wch: 15 }, // Status
            { wch: 20 }, // Asal Sekolah
            { wch: 15 }, // Username CBT
            { wch: 15 }, // Password CBT
            { wch: 15 }, // Tanggal Daftar
            { wch: 40 }, // Alamat
            { wch: 15 }, // Kota
            { wch: 15 }  // Telepon
        ];
        worksheet['!cols'] = wscols;

        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, "Data Siswa");
        XLSX.writeFile(workbook, "data_siswa_ppdb.xlsx");
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col text-left">
            <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
                <div className="flex items-center gap-3">
                    <h3 className="font-bold text-slate-800 dark:text-slate-200">Data Siswa Pendaftar</h3>
                    <span className="text-xs text-slate-500 bg-white dark:bg-slate-800 px-2 py-1 rounded border border-slate-200 dark:border-slate-700">{students.length} data</span>
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors"
                >
                    <span className="material-symbols-outlined text-[16px]">download</span>
                    Export Excel
                </button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 font-semibold text-left">
                            <th className="px-6 py-4 w-10">
                                <input className="rounded border-slate-300 text-primary focus:ring-primary bg-slate-100 dark:bg-slate-700" type="checkbox" />
                            </th>
                            <th className="px-6 py-4">ID & Nama Siswa</th>
                            <th className="px-6 py-4">Tgl Daftar</th>
                            <th className="px-6 py-4">Jalur</th>
                            <th className="px-6 py-4">Status Verifikasi</th>
                            <th className="px-6 py-4">Akun CBT</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                        {loading ? (
                            <tr>
                                <td colSpan={7} className="px-6 py-8 text-center text-slate-500">Loading data...</td>
                            </tr>
                        ) : students.length === 0 ? (
                            <tr>
                                <td colSpan={7} className="px-6 py-8 text-center text-slate-500">Belum ada pendaftar.</td>
                            </tr>
                        ) : (
                            students.map((student, idx) => (
                                <tr key={student.id || idx} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                    <td className="px-6 py-4">
                                        <input className="rounded border-slate-300 text-primary focus:ring-primary" type="checkbox" />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            {student.photoProfile ? (
                                                <img src={student.photoProfile} alt={student.fullName} className="size-8 rounded-full object-cover border border-slate-200 dark:border-slate-700" />
                                            ) : (
                                                <div className="size-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-600 dark:text-slate-300">
                                                    {getInitials(student.fullName)}
                                                </div>
                                            )}
                                            <div>
                                                <p className="font-bold text-slate-900 dark:text-white">{student.fullName}</p>
                                                <p className="text-xs text-slate-500">{student.nisn}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-slate-600 dark:text-slate-400">{formatDate(student.registeredAt)}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border capitalize ${!student.category || student.category === 'reguler' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-100 dark:border-blue-800' :
                                            'bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 border-purple-100 dark:border-purple-800'
                                            }`}>
                                            {student.category || 'Reguler'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${student.status === 'terverifikasi' ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' :
                                            student.status === 'ditolak' ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' :
                                                'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                                            }`}>
                                            <span className={`size-1.5 rounded-full ${student.status === 'terverifikasi' ? 'bg-green-500' :
                                                student.status === 'ditolak' ? 'bg-red-500' :
                                                    'bg-amber-500'
                                                }`}></span>
                                            {student.status === 'terverifikasi' ? 'Terverifikasi' :
                                                student.status === 'ditolak' ? 'Ditolak' : 'Menunggu'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {student.cbtAccount ? (
                                            <div className="flex items-center gap-2">
                                                <span className="material-symbols-outlined text-green-500 text-[18px]">check_circle</span>
                                                <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{student.cbtAccount}</span>
                                            </div>
                                        ) : (
                                            <span className="text-slate-400 text-xs italic">Belum dibuat</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {student.status !== 'terverifikasi' && student.status !== 'ditolak' ? (
                                            <button
                                                onClick={() => handleVerifyClick(student)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs font-bold text-primary hover:bg-primary hover:text-white hover:border-primary transition-all shadow-sm"
                                            >
                                                <span className="material-symbols-outlined text-[16px]">fact_check</span>
                                                Verifikasi
                                            </button>
                                        ) : (
                                            <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button className="p-1 text-slate-400 hover:text-primary transition-colors" title="Lihat Detail" onClick={() => handleVerifyClick(student)}>
                                                    <span className="material-symbols-outlined text-[18px]">visibility</span>
                                                </button>
                                                <button className="p-1 text-slate-400 hover:text-primary transition-colors" title="Edit Data" onClick={() => handleEditClick(student)}>
                                                    <span className="material-symbols-outlined text-[18px]">edit</span>
                                                </button>
                                                <button className="p-1 text-slate-400 hover:text-red-500 transition-colors" title="Hapus" onClick={() => handleDelete(student)}>
                                                    <span className="material-symbols-outlined text-[18px]">delete</span>
                                                </button>
                                                {student.cbtAccount && (
                                                    <button className="p-1 text-slate-400 hover:text-blue-500 transition-colors" title="Cetak Kartu" onClick={() => generateExamCardPDF(student)}>
                                                        <span className="material-symbols-outlined text-[18px]">print</span>
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
            {/* Pagination placeholder if needed */}

            <VerificationDialog
                open={showVerificationDialog}
                onOpenChange={setShowVerificationDialog}
                student={selectedStudent}
                onSuccess={fetchStudents}
            />

            <EditStudentDialog
                open={showEditDialog}
                onOpenChange={setShowEditDialog}
                student={selectedStudent}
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
        </div>
    );
}
