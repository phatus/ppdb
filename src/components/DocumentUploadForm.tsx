import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { FileIcon, ImageIcon, X } from "lucide-react";

interface DocumentUploadFormProps {
    onNext: (data: any) => void;
    onBack: () => void;
    studentData: any;
}

export default function DocumentUploadForm({ onNext, onBack, studentData }: DocumentUploadFormProps) {
    const [files, setFiles] = useState({
        kk: null as File | null,
        akta: null as File | null,
        skl: null as File | null,
        pasFoto: null as File | null,
        certificates: [] as File[],
    });

    const [filesProgress, setFilesProgress] = useState({
        kk: 0,
        akta: 0,
        skl: 0,
        pasFoto: 0,
        certificates: 0
    });

    const [previews, setPreviews] = useState({
        kk: null as string | null,
        akta: null as string | null,
        skl: null as string | null,
        pasFoto: null as string | null
    });

    const simulateProgress = (key: keyof typeof filesProgress) => {
        setFilesProgress(prev => ({ ...prev, [key]: 0 }));
        const interval = setInterval(() => {
            setFilesProgress(prev => {
                const current = prev[key];
                if (current >= 100) {
                    clearInterval(interval);
                    return prev;
                }
                return { ...prev, [key]: current + 10 };
            });
        }, 50);
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'kk' | 'akta' | 'skl' | 'pasFoto') => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFiles({ ...files, [type]: file });
            simulateProgress(type);

            // Create preview
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onloadend = () => {
                    setPreviews(prev => ({ ...prev, [type]: reader.result as string }));
                };
                reader.readAsDataURL(file);
            } else {
                setPreviews(prev => ({ ...prev, [type]: null })); // PDF or other
            }
        }
    };

    const handleCertificatesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFiles({ ...files, certificates: Array.from(e.target.files) });
            simulateProgress('certificates');
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext(files);
    };

    const renderFilePreview = (type: 'kk' | 'akta' | 'skl' | 'pasFoto', label: string) => {
        const file = files[type];
        const progress = filesProgress[type];
        const preview = previews[type];

        return (
            <div className="flex flex-col gap-2">
                <Label htmlFor={type}>{label}</Label>
                <div className="relative">
                    <Input id={type} type="file" accept=".pdf,image/*" onChange={(e) => handleFileChange(e, type)} className={file ? "border-green-500" : ""} required />
                    {file && <div className="absolute right-3 top-2.5 text-green-500"><FileIcon size={16} /></div>}
                </div>

                {progress > 0 && progress < 100 && (
                    <Progress value={progress} className="h-1.5 w-full transition-all" />
                )}

                {file && (
                    <div className="flex items-center gap-3 mt-1 p-3 bg-slate-50 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700">
                        {preview ? (
                            <img src={preview} alt="Preview" className="h-12 w-12 object-cover rounded" />
                        ) : (
                            <div className="h-12 w-12 bg-red-100 text-red-500 flex items-center justify-center rounded">
                                <FileIcon size={24} />
                            </div>
                        )}
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">{file.name}</p>
                            <p className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                            {progress === 100 && <span className="text-xs text-green-600 font-medium">Siap diunggah</span>}
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => {
                            setFiles({ ...files, [type]: null });
                            setPreviews({ ...previews, [type]: null });
                            // Reset input value manually if needed by Ref, but simpler to just re-render
                            const input = document.getElementById(type) as HTMLInputElement;
                            if (input) input.value = "";
                        }}>
                            <X size={16} />
                        </Button>
                    </div>
                )}
                <p className="text-xs text-slate-500">Format: PDF atau Gambar (JPG, PNG). Maks 2MB.</p>
            </div>
        );
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 dark:bg-slate-900 dark:ring-white/10 md:p-10">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Unggah Dokumen</h3>
            <div className="flex flex-col gap-6">

                {renderFilePreview('kk', 'Kartu Keluarga (KK)')}
                {renderFilePreview('akta', 'Akta Kelahiran')}
                {renderFilePreview('skl', 'Surat Keterangan Lulus (SKL)')}
                {renderFilePreview('pasFoto', 'Pas Foto 3x4 (Latar Merah/Biru)')}

                {/* Conditional: Prestasi (Certificate) */}
                {['academic', 'non-academic'].includes(studentData?.category) && (
                    <div className="flex flex-col gap-2 rounded-lg border border-blue-100 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-900/20">
                        <Label htmlFor="certificates" className="text-blue-900 dark:text-blue-300">Sertifikat Prestasi</Label>
                        <Input id="certificates" type="file" accept=".pdf,image/*" multiple onChange={handleCertificatesChange} />

                        {filesProgress.certificates > 0 && filesProgress.certificates < 100 && (
                            <Progress value={filesProgress.certificates} className="h-1.5 w-full mt-2" />
                        )}

                        {files.certificates.length > 0 && (
                            <div className="mt-2 space-y-2">
                                <p className="text-sm font-medium text-blue-800 dark:text-blue-300">{files.certificates.length} file dipilih:</p>
                                <ul className="text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
                                    {files.certificates.map((f, i) => (
                                        <li key={i}>{f.name} ({(f.size / 1024).toFixed(0)} KB)</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                        <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">Anda dapat memilih beberapa file. Wajib untuk Jalur Prestasi.</p>
                    </div>
                )}
            </div>

            <div className="flex gap-4 pt-4">
                <Button type="button" variant="outline" className="w-full" onClick={onBack}>
                    Kembali
                </Button>
                <Button type="submit" className="w-full" disabled={!files.kk || !files.akta || !files.skl || !files.pasFoto}>
                    Lanjut
                </Button>
            </div>
        </form>
    );
}
