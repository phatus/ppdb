import { Button } from "@/components/ui/button"
import type { AppSettings } from "@/lib/db";

interface HeroProps {
    settings?: AppSettings;
}

export default function Hero({ settings }: HeroProps) {
    const isRegistrationOpen = settings?.registrationLive ?? true;
    const academicYear = settings?.academicYear || "2024/2025";
    const announcement = settings?.announcement;

    return (
        <section className="relative w-full overflow-hidden bg-background-light dark:bg-background-dark pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {announcement?.active && announcement.message && (
                    <div className="mb-8 w-full bg-primary/10 border border-primary/20 rounded-lg p-3 text-center">
                        <p className="text-sm font-medium text-primary">{announcement.message}</p>
                    </div>
                )}
                <div className="flex flex-col-reverse lg:flex-row gap-10 items-center">
                    <div className="flex flex-col gap-6 lg:w-1/2">
                        <div className={`inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 ${isRegistrationOpen ? 'border-primary/20 bg-primary/5' : 'border-red-200 bg-red-50'}`}>
                            <span className={`flex h-2 w-2 rounded-full ${isRegistrationOpen ? 'bg-primary animate-pulse' : 'bg-red-500'}`}></span>
                            <span className={`text-xs font-bold uppercase tracking-wide ${isRegistrationOpen ? 'text-primary' : 'text-red-600'}`}>
                                {isRegistrationOpen ? 'Pendaftaran Dibuka' : 'Pendaftaran Ditutup'}
                            </span>
                        </div>
                        <h1 className="text-4xl font-black leading-tight tracking-tight text-slate-900 dark:text-white lg:text-6xl">
                            Penerimaan Peserta Didik Baru <span className="text-primary">{academicYear}</span>
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl">
                            Bergabunglah dengan komunitas akademik unggulan kami. Siapkan masa depan yang cerah dengan pendidikan berkualitas dan fasilitas modern.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-2">
                            {isRegistrationOpen ? (
                                <a href="/register">
                                    <Button size="lg" className="h-12 min-w-[160px] font-bold shadow-lg shadow-primary/20">
                                        Daftar Sekarang
                                    </Button>
                                </a>
                            ) : (
                                <Button size="lg" disabled className="h-12 min-w-[160px] font-bold opacity-50 cursor-not-allowed">
                                    Pendaftaran Tutup
                                </Button>
                            )}
                            <a href="/login">
                                <Button variant="outline" size="lg" className="h-12 min-w-[160px] font-bold">
                                    Masuk / Login
                                </Button>
                            </a>
                        </div>
                        <div className="mt-4 flex items-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                            <div className="flex -space-x-2">
                                <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-200 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-WC9-8SRaa9-5dmmvT82A13V5Z4Ng2ZMjnkOUUi252LFW55QmCMaMVFEE6uNQoqoXY7j349t53HiShp5Sjy84oA_AKNV26PP2ajEqLmvmgVCLWdBNmMrDiG6akmiiGV9tpTQheRU_nv2SCkon6zTp7OGUWgsMZzlzrBGpR04VcCoFKgBCTx8FE7j9a-M8G6sZNXjrbZLHUIMTU64WNNLRn0On-KTaBvnU6lbQPxnvVJb4Sffooyygzwlz3AUu8CgvAR1BW2m2VjBg")' }}></div>
                                <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-300 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD3BUhMDHXXl8yt5CPxdxGXBCFsjeeZYSL0GmlhcOzB2z6lSswaChW_BAdTsby6f0JQyHe7bGXMfHWeLsmv9l0HUyVblRBhw1_UOeN1ddB1y_sr210ilnngPEMRup5P7pfFYUPBTAhfKi--rfytkOtVN7wjAxME-I4lIKJOT4nbVaj67k-YZFEtXiDovJDRqGwOw18oIJV7MgMvmLjmIYFbZvUy8QgW4-SG3H1R6l5G7dk0xAdZPS7TgyP3q1xAqW1t5lm2r977a-vJ")' }}></div>
                                <div className="h-8 w-8 rounded-full border-2 border-white dark:border-slate-900 bg-slate-400 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfompDKSJug7Vui-Sllk_I1hlEeJ9i1-75qJC87CkxHCxPhQln4jNKi9Hr5v2TYoEaKOcTK3W26VXDYH6mlLtl6F82qpNqICvmuaJR8_KgedQt2lpsjsvsnPlRUaczXbqbaax99Zot36XRanUa4C2NJXI3iBVcJDL2Gx4f5Pl7F2q7pFqR5VUNXHUCIqyqQyEW3gD6KKyEwse3Y9yYgBazX7odhEHP8xlbASHi2xKsLzLX_fHB0Og5wpmVJfuPQk0qEh2ZIwnVZEMO")' }}></div>
                            </div>
                            <p>Bergabung dengan <span className="font-bold text-slate-900 dark:text-white">1,200+</span> siswa lainnya</p>
                        </div>
                    </div>
                    <div className="lg:w-1/2 w-full">
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl bg-slate-200">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent mix-blend-overlay z-10"></div>
                            <div className="w-full h-full bg-cover bg-center transform hover:scale-105 transition-transform duration-700" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBmI7SMv0DwRUFYb_7SzSK2CebRVqSP6F54dlqjWSxLACJZK7FGB7kza8AFWBk2TkCmTNUZ7cIh4ukII_ZcZekgRjVl1qQEOon-JJSZXMjMEy7thWTweHMMhcX3LLfk1B8apbwoE_tubMbE-tYc43gM2W87toMAx6MkMo4ItrXOpau2KAJ9eR_B-_1FTFB52J3lWyRAAvi9iWP7OICmkKPE1cjHQcS8mJxh02kDtCvSGRAEJ78Ieu8k9FKjOvNjoykVY0JzRVCc0moV")' }}>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
