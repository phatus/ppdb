import { useState, useEffect } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { toast } from "sonner";

interface CategorySettings {
    quota: number;
    status: 'open' | 'closed';
}

interface CategoryEditDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    categoryName: string;
    categoryKey: string;
    currentSettings: CategorySettings;
    stats: { filled: number };
    onSave: (key: string, newSettings: CategorySettings) => Promise<void>;
}

export default function CategoryEditDialog({
    open,
    onOpenChange,
    categoryName,
    categoryKey,
    currentSettings,
    stats,
    onSave
}: CategoryEditDialogProps) {
    const [quota, setQuota] = useState(currentSettings?.quota || 0);
    const [status, setStatus] = useState<'open' | 'closed'>(currentSettings?.status || 'open');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && currentSettings) {
            setQuota(currentSettings.quota);
            setStatus(currentSettings.status);
        }
    }, [open, currentSettings]);

    const handleSave = async () => {
        if (quota < stats.filled) {
            toast.error("Kuota tidak boleh lebih kecil dari jumlah siswa yang sudah mendaftar!");
            return;
        }

        setLoading(true);
        try {
            await onSave(categoryKey, { quota, status });
            onOpenChange(false);
            toast.success("Pengaturan kategori berhasil disimpan");
        } catch (error) {
            console.error(error);
            toast.error("Gagal menyimpan pengaturan");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Edit Kategori: {categoryName}</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="quota" className="text-right">
                            Kuota
                        </Label>
                        <Input
                            id="quota"
                            type="number"
                            value={quota}
                            onChange={(e) => setQuota(parseInt(e.target.value) || 0)}
                            className="col-span-3"
                        />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="status" className="text-right">
                            Status
                        </Label>
                        <div className="col-span-3">
                            <Select
                                value={status}
                                onChange={(e) => setStatus(e.target.value as 'open' | 'closed')}
                            >
                                <option value="open">Dibuka</option>
                                <option value="closed">Ditutup</option>
                            </Select>
                        </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-800 p-3 rounded-md text-sm text-slate-600 dark:text-slate-300">
                        <p><strong>Terisi saat ini:</strong> {stats.filled} Siswa</p>
                        <p><strong>Sisa Kuota:</strong> {Math.max(0, quota - stats.filled)} Kursi</p>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="outline" onClick={() => onOpenChange(false)}>Batal</Button>
                    <Button onClick={handleSave} disabled={loading}>
                        {loading ? "Menyimpan..." : "Simpan Perubahan"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
