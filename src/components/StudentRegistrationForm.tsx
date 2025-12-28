import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select } from "@/components/ui/select"
import { Button } from "@/components/ui/button"

import { useState } from "react"

interface StudentRegistrationFormProps {
    onNext: (data: any) => void;
    initialData?: any;
}

export default function StudentRegistrationForm({ onNext, initialData }: StudentRegistrationFormProps) {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState(initialData || {
        fullName: '',
        nisn: '',
        dob: '',
        gender: '',
        address: '',
        city: '',
        province: '',
        parentEmail: '',
        phone: '',
        category: 'reguler'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleCategoryChange = (val: string) => {
        setFormData({ ...formData, category: val });
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        onNext(formData);
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-8 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-900/5 dark:bg-slate-900 dark:ring-white/10 md:p-10">
            {/* Section 1: Student Details */}
            <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                    <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-primary dark:bg-blue-900/20">
                        <span className="material-symbols-outlined">person</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Detail Siswa</h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Full Name */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="fullName">Nama Lengkap</Label>
                        <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} placeholder="Contoh: Ahmad Santoso" type="text" required />
                    </div>
                    {/* School Origin */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="schoolOrigin">Asal Sekolah</Label>
                        <Input id="schoolOrigin" name="schoolOrigin" value={formData.schoolOrigin || ''} onChange={handleChange} placeholder="Contoh: SMP Negeri 1 Surakarta" type="text" required />
                    </div>
                    {/* NISN */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="nisn">NISN</Label>
                        <Input id="nisn" name="nisn" value={formData.nisn} onChange={handleChange} placeholder="10 digit nomor NISN" type="text" required />
                    </div>
                    {/* Date of Birth */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="dob">Tanggal Lahir</Label>
                        <Input id="dob" name="dob" value={formData.dob} onChange={handleChange} type="date" required />
                    </div>
                    {/* Gender */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="gender">Jenis Kelamin</Label>
                        <Select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
                            <option disabled value="">Pilih Jenis Kelamin</option>
                            <option value="male">Laki-laki</option>
                            <option value="female">Perempuan</option>
                        </Select>
                    </div>
                </div>
            </div>

            {/* Section 2: Contact Info */}
            <div className="flex flex-col gap-6 pt-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                    <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-primary dark:bg-blue-900/20">
                        <span className="material-symbols-outlined">home</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Alamat & Kontak Orang Tua</h2>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Street Address (Full Width) */}
                    <div className="flex flex-col gap-2 md:col-span-2">
                        <Label htmlFor="address">Alamat Lengkap</Label>
                        <Input id="address" name="address" value={formData.address} onChange={handleChange} placeholder="Jl. Sudirman No. 123" type="text" required />
                    </div>
                    {/* City */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="city">Kota / Kabupaten</Label>
                        <Input id="city" name="city" value={formData.city} onChange={handleChange} placeholder="Jakarta Selatan" type="text" required />
                    </div>
                    {/* Province */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="province">Provinsi</Label>
                        <Input id="province" name="province" value={formData.province} onChange={handleChange} placeholder="DKI Jakarta" type="text" required />
                    </div>
                    {/* Parent Email */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="parentEmail">Email Orang Tua</Label>
                        <Input id="parentEmail" name="parentEmail" value={formData.parentEmail} onChange={handleChange} placeholder="orangtua@example.com" type="email" required />
                    </div>
                    {/* Phone Number */}
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="phone">Nomor Telepon (WhatsApp)</Label>
                        <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} placeholder="+62 812 3456 7890" type="tel" required />
                    </div>
                </div>
            </div>

            {/* Section 3: Application Category */}
            <div className="flex flex-col gap-6 pt-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                    <div className="flex size-10 items-center justify-center rounded-full bg-blue-50 text-primary dark:bg-blue-900/20">
                        <span className="material-symbols-outlined">category</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Jalur Pendaftaran</h2>
                </div>
                <p className="text-base text-slate-500 dark:text-slate-400">Pilih jalur pendaftaran yang paling sesuai dengan kualifikasi siswa.</p>

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {/* Option: Reguler */}
                    <label className={`group relative flex cursor-pointer rounded-xl border p-5 shadow-sm transition-all hover:bg-white hover:shadow-md text-left ${formData.category === 'reguler' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`} onClick={() => handleCategoryChange('reguler')}>
                        <input className="peer sr-only" name="category" type="radio" value="reguler" checked={formData.category === 'reguler'} onChange={() => { }} />
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-700 dark:ring-slate-600">
                                    <span className="material-symbols-outlined text-slate-600 dark:text-slate-300">school</span>
                                </div>
                                <div className="h-5 w-5 rounded-full border-2 border-slate-300 peer-checked:border-primary peer-checked:bg-primary dark:border-slate-500"></div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary dark:text-white dark:group-hover:text-primary">Reguler</h3>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Pendaftaran standar berdasarkan zonasi dan nilai tes umum.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 hidden rounded-xl border-2 border-primary peer-checked:block pointer-events-none"></div>
                    </label>
                    {/* Option: Prestasi Akademik */}
                    <label className={`group relative flex cursor-pointer rounded-xl border p-5 shadow-sm transition-all hover:bg-white hover:shadow-md text-left ${formData.category === 'academic' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`} onClick={() => handleCategoryChange('academic')}>
                        <input className="peer sr-only" name="category" type="radio" value="academic" checked={formData.category === 'academic'} onChange={() => { }} />
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-700 dark:ring-slate-600">
                                    <span className="material-symbols-outlined text-purple-600 dark:text-purple-400">emoji_events</span>
                                </div>
                                <div className="h-5 w-5 rounded-full border-2 border-slate-300 peer-checked:border-primary peer-checked:bg-primary dark:border-slate-500"></div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary dark:text-white dark:group-hover:text-primary">Prestasi Akademik</h3>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Untuk siswa dengan nilai tinggi atau prestasi olimpiade.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 hidden rounded-xl border-2 border-primary peer-checked:block pointer-events-none"></div>
                    </label>
                    {/* Option: Prestasi Non-Akademik */}
                    <label className={`group relative flex cursor-pointer rounded-xl border p-5 shadow-sm transition-all hover:bg-white hover:shadow-md text-left ${formData.category === 'non-academic' ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'}`} onClick={() => handleCategoryChange('non-academic')}>
                        <input className="peer sr-only" name="category" type="radio" value="non-academic" checked={formData.category === 'non-academic'} onChange={() => { }} />
                        <div className="flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                                <div className="flex size-10 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-slate-200 dark:bg-slate-700 dark:ring-slate-600">
                                    <span className="material-symbols-outlined text-orange-500 dark:text-orange-400">sports_soccer</span>
                                </div>
                                <div className="h-5 w-5 rounded-full border-2 border-slate-300 peer-checked:border-primary peer-checked:bg-primary dark:border-slate-500"></div>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary dark:text-white dark:group-hover:text-primary">Prestasi Non-Akademik</h3>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Untuk prestasi di bidang olahraga, seni, kepemimpinan, atau tahfiz.</p>
                            </div>
                        </div>
                        <div className="absolute inset-0 hidden rounded-xl border-2 border-primary peer-checked:block pointer-events-none"></div>
                    </label>
                </div>
            </div>

            {/* Footer Actions */}
            <div className="mt-6 flex flex-col-reverse items-center justify-end gap-4 border-t border-slate-100 pt-8 dark:border-slate-800 sm:flex-row">
                <Button variant="ghost" className="w-full sm:w-auto px-8 py-3 font-bold text-slate-500 hover:text-slate-700" asChild>
                    <a href="/dashboard">Batal</a>
                </Button>
                <Button className="w-full sm:w-auto px-8 py-3 font-bold shadow-lg shadow-primary/30" type="submit" disabled={loading}>
                    {loading ? 'Memproses...' : 'Lanjut'}
                    <span className="material-symbols-outlined text-[20px] ml-2">arrow_forward</span>
                </Button>
            </div>
        </form>
    )
}
