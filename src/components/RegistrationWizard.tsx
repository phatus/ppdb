import { useState, useEffect } from "react";
import StudentRegistrationForm from "./StudentRegistrationForm";
import DocumentUploadForm from "./DocumentUploadForm";
import RegistrationProgress from "./RegistrationProgress";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { Progress } from "./ui/progress";

export default function RegistrationWizard() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        student: null as any,
        documents: null as any
    });
    const [submitting, setSubmitting] = useState(false);
    const [uploadProgress, setUploadProgress] = useState(0);

    const handleStudentDataNext = (data: any) => {
        setFormData({ ...formData, student: data });
        setStep(2);
        window.scrollTo(0, 0);
    };

    const handleDocumentsNext = (files: any) => {
        setFormData({ ...formData, documents: files });
        setStep(3);
        window.scrollTo(0, 0);
    };

    const handleBack = () => {
        setStep(step - 1);
        window.scrollTo(0, 0);
    };

    const handleSubmitFinal = async () => {
        if (!formData.student?.fullName) {
            toast.error('Data Belum Lengkap', { description: 'Mohon isi Nama Lengkap siswa.' });
            return;
        }

        setSubmitting(true);
        setUploadProgress(0);

        // Simulate progress increment
        const interval = setInterval(() => {
            setUploadProgress((prev) => {
                if (prev >= 95) return 95;
                return prev + 5;
            });
        }, 200);

        try {
            // 1. Register Student Data
            const registerRes = await fetch('/api/student/register-student', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData.student)
            });

            const registerData = await registerRes.json();

            if (!registerData.success) {
                throw new Error(registerData.message || 'Failed to register student data');
            }

            const studentId = registerData.student.id;

            // 2. Upload Documents
            // Create FormData object
            const uploadFormData = new FormData();
            uploadFormData.append('studentId', studentId);
            if (formData.documents.kk) uploadFormData.append('kk', formData.documents.kk);
            if (formData.documents.akta) uploadFormData.append('akta', formData.documents.akta);
            if (formData.documents.skl) uploadFormData.append('skl', formData.documents.skl);
            if (formData.documents.pasFoto) uploadFormData.append('pasFoto', formData.documents.pasFoto);

            if (formData.documents.certificates && formData.documents.certificates.length > 0) {
                formData.documents.certificates.forEach((file: File) => {
                    uploadFormData.append('certificates', file);
                });
            }

            // Note: In a real app we would send this to the upload endpoint
            const uploadRes = await fetch('/api/student/upload', {
                method: 'POST',
                body: uploadFormData
            });

            clearInterval(interval);
            setUploadProgress(100);

            if (uploadRes.ok) {
                toast.success('Pendaftaran Berhasil!', {
                    description: 'Data dan dokumen telah berhasil diunggah.',
                    duration: 3000,
                });

                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1500);
            } else {
                toast.warning('Pendaftaran Berhasil, namun upload gagal.', {
                    description: 'Silakan hubungi administrator.',
                });
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 2000);
            }

        } catch (err: any) {
            clearInterval(interval);
            setUploadProgress(0);
            setSubmitting(false); // Only stop submitting on error
            console.error(err);
            toast.error('Pendaftaran Gagal', {
                description: err.message,
            });
        }
    };

    return (
        <div className="flex flex-col gap-6">
            <RegistrationProgress currentStep={step} />

            {step === 1 && (
                <StudentRegistrationForm onNext={handleStudentDataNext} initialData={formData.student} />
            )}

            {step === 2 && (
                <DocumentUploadForm
                    onNext={handleDocumentsNext}
                    onBack={handleBack}
                    studentData={formData.student}
                />
            )}

            {step === 3 && (
                <div className="flex flex-col gap-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 dark:bg-slate-900 dark:ring-white/10 md:p-10">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Tinjau Pendaftaran</h3>

                    <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                        <h4 className="font-bold mb-2">Data Siswa</h4>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            <li>Nama: {formData.student?.fullName}</li>
                            <li>Asal Sekolah: {formData.student?.schoolOrigin}</li>
                            <li>NISN: {formData.student?.nisn}</li>
                            <li>Jalur: {formData.student?.category}</li>
                        </ul>
                    </div>

                    <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                        <h4 className="font-bold mb-2">Dokumen</h4>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            <li>KK: {formData.documents?.kk?.name}</li>
                            <li>Akta: {formData.documents?.akta?.name}</li>
                            <li>SKL: {formData.documents?.skl?.name}</li>
                            <li>Pas Foto: {formData.documents?.pasFoto?.name}</li>
                            <li>Sertifikat: {formData.documents?.certificates?.length || 0} file</li>
                        </ul>
                    </div>

                    {submitting && (
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Mengunggah data...</span>
                                <span>{uploadProgress}%</span>
                            </div>
                            <Progress value={uploadProgress} className="h-2" />
                        </div>
                    )}

                    <div className="flex gap-4 pt-4">
                        <Button variant="outline" className="w-full" onClick={handleBack} disabled={submitting}>
                            Kembali
                        </Button>
                        <Button className="w-full" onClick={handleSubmitFinal} disabled={submitting}>
                            {submitting ? 'Mengirim...' : 'Konfirmasi & Kirim'}
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
}
