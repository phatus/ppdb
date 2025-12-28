import type { AppSettings } from "@/lib/db";

interface FooterProps {
    settings?: AppSettings;
}

export default function Footer({ settings }: FooterProps) {
    const contact = settings?.contact;
    const schoolName = settings?.schoolName || "Portal PPDB";

    return (
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 pt-16 pb-8" id="kontak">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="material-symbols-outlined text-3xl text-primary">school</span>
                            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{schoolName}</h2>
                        </div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                            Platform resmi penerimaan peserta didik baru. Transparan, akuntabel, dan berintegritas.
                        </p>
                        <div className="flex gap-4">
                            <a className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                                <span className="material-symbols-outlined text-sm">public</span>
                            </a>
                            <a className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors" href="#">
                                <span className="material-symbols-outlined text-sm">mail</span>
                            </a>
                        </div>
                    </div>
                    <div className="lg:col-span-2 grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Navigasi</h3>
                            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                                <li><a className="hover:text-primary" href="#">Beranda</a></li>
                                <li><a className="hover:text-primary" href="#">Informasi Pendaftaran</a></li>
                                <li><a className="hover:text-primary" href="#">Cek Hasil Seleksi</a></li>
                                <li><a className="hover:text-primary" href="#">Unduh Dokumen</a></li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-900 dark:text-white mb-4">Bantuan</h3>
                            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                                <li><a className="hover:text-primary" href="#">FAQ</a></li>
                                <li><a className="hover:text-primary" href="#">Panduan Aplikasi</a></li>
                                <li><a className="hover:text-primary" href="#">Lupa Password</a></li>
                                <li><a className="hover:text-primary" href="#">Kontak Panitia</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="lg:col-span-1">
                        <h3 className="font-bold text-slate-900 dark:text-white mb-4">Hubungi Kami</h3>
                        <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-400">
                            <li className="flex items-start gap-3">
                                <span className="material-symbols-outlined text-primary text-[20px] mt-0.5">location_on</span>
                                <span>{contact?.address || "Jl. Pendidikan No. 123, Kota Pelajar, Indonesia 55281"}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary text-[20px]">call</span>
                                <span>{contact?.phone || "(021) 555-0123"}</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <span className="material-symbols-outlined text-primary text-[20px]">email</span>
                                <span>{contact?.email || "panitia@sekolah.sch.id"}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-500 text-center md:text-left">© 2024 Portal PPDB. All rights reserved.</p>
                    <div className="flex gap-6 text-sm text-slate-500">
                        <a className="hover:text-slate-900 dark:hover:text-white" href="#">Kebijakan Privasi</a>
                        <a className="hover:text-slate-900 dark:hover:text-white" href="#">Syarat & Ketentuan</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
