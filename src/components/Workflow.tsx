export default function Workflow() {
    return (
        <section className="py-16 bg-background-light dark:bg-background-dark" id="alur">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Alur Pendaftaran</h2>
                    <p className="mt-2 text-slate-600 dark:text-slate-400">Ikuti 4 langkah mudah berikut untuk menjadi bagian dari kami.</p>
                </div>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-8 left-[12%] right-[12%] h-0.5 bg-slate-200 dark:bg-slate-700 -z-0"></div>
                    {/* Step 1 */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 border-4 border-primary text-primary shadow-sm z-10">
                            <span className="material-symbols-outlined text-3xl">person_add</span>
                        </div>
                        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">1. Buat Akun</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Klik tombol daftar dan isi formulir awal dengan email dan nomor telepon aktif Anda.
                        </p>
                    </div>
                    {/* Step 2 */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 border-4 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm z-10 group-hover:border-primary transition-colors">
                            <span className="material-symbols-outlined text-3xl">description</span>
                        </div>
                        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">2. Lengkapi Biodata</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Login ke dashboard dan lengkapi data diri, data orang tua, dan data sekolah asal.
                        </p>
                    </div>
                    {/* Step 3 */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 border-4 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm z-10">
                            <span className="material-symbols-outlined text-3xl">upload_file</span>
                        </div>
                        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">3. Unggah Dokumen</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Scan dan unggah dokumen persyaratan seperti KK, Akta Kelahiran, dan Raport.
                        </p>
                    </div>
                    {/* Step 4 */}
                    <div className="flex flex-col items-center text-center group">
                        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white dark:bg-slate-800 border-4 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 shadow-sm z-10">
                            <span className="material-symbols-outlined text-3xl">print</span>
                        </div>
                        <h3 className="mb-2 text-lg font-bold text-slate-900 dark:text-white">4. Cetak Kartu</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                            Setelah verifikasi berhasil, cetak kartu peserta ujian sebagai bukti pendaftaran.
                        </p>
                    </div>
                </div>
                <div className="mt-12 flex justify-center">
                    <button className="flex items-center gap-2 text-primary font-bold hover:underline">
                        <span className="material-symbols-outlined">help</span>
                        Panduan Lengkap (PDF)
                    </button>
                </div>
            </div>
        </section>
    )
}
