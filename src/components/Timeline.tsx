import type { AppSettings } from "@/lib/db";

interface TimelineProps {
    settings?: AppSettings;
}

export default function Timeline({ settings }: TimelineProps) {
    const schedule = settings?.schedule;

    // Fallback values if settings are not yet saved
    const regOpen = schedule?.registrationOpen || { date: "01", monthYear: "Juli 2024", status: "Selesai", details: [] };
    const regClose = schedule?.registrationClose || { date: "25", monthYear: "Juli 2024", status: "Sedang Berlangsung", details: [] };
    const testDate = schedule?.selectionTest || { date: "30", monthYear: "Juli 2024", status: "Segera", details: [] };

    const regOpenDetails = regOpen.details?.length ? regOpen.details : ["Pembukaan akses portal", "Pembuatan akun siswa"];
    const regCloseDetails = regClose.details?.length ? regClose.details : ["Batas akhir upload berkas", "Verifikasi data final"];
    const testDateDetails = testDate.details?.length ? testDate.details : ["Tes Potensi Akademik", "Wawancara Siswa"];

    // Dynamic Highlighting Logic
    const MONTH_MAP: { [key: string]: number } = {
        'januari': 0, 'februari': 1, 'maret': 2, 'april': 3, 'mei': 4, 'juni': 5,
        'juli': 6, 'agustus': 7, 'september': 8, 'oktober': 9, 'november': 10, 'desember': 11
    };

    const parseScheduleDate = (date: string, monthYear: string) => {
        try {
            const parts = monthYear.trim().split(/[\s,]+/);
            if (parts.length < 2) return new Date(8640000000000000); // Max date if invalid

            const monthName = parts[0].toLowerCase();
            const year = parseInt(parts[1]);
            const month = MONTH_MAP[monthName];
            const day = parseInt(date);

            if (month === undefined || isNaN(year) || isNaN(day)) return new Date(8640000000000000);

            return new Date(year, month, day);
        } catch (e) {
            return new Date(8640000000000000);
        }
    };

    const today = new Date();
    // Reset time to start of day for accurate comparison
    today.setHours(0, 0, 0, 0);

    const dateOpen = parseScheduleDate(regOpen.date, regOpen.monthYear);
    const dateClose = parseScheduleDate(regClose.date, regClose.monthYear);
    const dateTest = parseScheduleDate(testDate.date, testDate.monthYear);

    // Debugging logs to verifiy logic
    // console.log("Today:", today);
    // console.log("Open:", dateOpen, "Close:", dateClose, "Test:", dateTest);

    let activeCardIndex = 0; // Default to first card

    if (today.getTime() <= dateOpen.getTime()) {
        activeCardIndex = 0; // Before or ON Open Date -> Highlight Open
    } else if (today.getTime() <= dateClose.getTime()) {
        activeCardIndex = 1; // After Open, before or ON Close -> Highlight Close
    } else {
        activeCardIndex = 2; // After Close -> Highlight Test
    }

    // Helper to get card classes
    const getCardClasses = (index: number) => {
        const isActive = index === activeCardIndex;
        return `group relative flex flex-col rounded-2xl p-6 transition-all 
        ${isActive
                ? 'border-2 border-primary bg-white dark:bg-slate-800 shadow-lg shadow-primary/5 scale-105 z-10'
                : 'border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-slate-800 hover:shadow-xl hover:-translate-y-1'
            }`;
    };

    const getIconClasses = (index: number) => {
        const isActive = index === activeCardIndex;
        return `flex h-10 w-10 items-center justify-center rounded-full 
        ${isActive ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`;
    };

    return (
        <section className="py-16 bg-white dark:bg-slate-900" id="jadwal">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-12 flex flex-col items-center text-center">
                    <span className="mb-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">Timeline</span>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Jadwal Penting PPDB</h2>
                    <p className="mt-4 max-w-2xl text-slate-600 dark:text-slate-400">Jangan lewatkan tanggal-tanggal penting berikut untuk memastikan proses pendaftaran Anda berjalan lancar.</p>
                </div>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3 items-start">
                    {/* Card 1 */}
                    <div className={getCardClasses(0)}>
                        {activeCardIndex === 0 && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-sm">
                                PENTING
                            </div>
                        )}
                        <div className="mb-4 flex items-center justify-between">
                            <div className={getIconClasses(0)}>
                                <span className="material-symbols-outlined">edit_calendar</span>
                            </div>
                            <span className="rounded-full bg-green-100 dark:bg-green-900 px-2.5 py-0.5 text-xs font-bold text-green-700 dark:text-green-300">{regOpen.status}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pembukaan Pendaftaran</h3>
                        <div className="my-4 border-l-4 border-primary pl-4">
                            <p className="text-4xl font-black text-slate-900 dark:text-white">{regOpen.date}</p>
                            <p className="font-bold text-slate-500 uppercase tracking-wider text-sm">{regOpen.monthYear}</p>
                        </div>
                        <ul className="mt-auto space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            {regOpenDetails.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px] text-primary">check_circle</span>
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Card 2 */}
                    <div className={getCardClasses(1)}>
                        {activeCardIndex === 1 && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-sm">
                                PENTING
                            </div>
                        )}
                        <div className="mb-4 flex items-center justify-between">
                            <div className={getIconClasses(1)}>
                                <span className="material-symbols-outlined">notification_important</span>
                            </div>
                            <span className="rounded-full bg-blue-100 dark:bg-blue-900 px-2.5 py-0.5 text-xs font-bold text-blue-700 dark:text-blue-300">{regClose.status}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Penutupan Pendaftaran</h3>
                        <div className="my-4 border-l-4 border-primary pl-4">
                            <p className="text-4xl font-black text-slate-900 dark:text-white">{regClose.date}</p>
                            <p className="font-bold text-slate-500 uppercase tracking-wider text-sm">{regClose.monthYear}</p>
                        </div>
                        <ul className="mt-auto space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            {regCloseDetails.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px] text-primary">check_circle</span>
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Card 3 */}
                    <div className={getCardClasses(2)}>
                        {activeCardIndex === 2 && (
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-white shadow-sm">
                                PENTING
                            </div>
                        )}
                        <div className="mb-4 flex items-center justify-between">
                            <div className={getIconClasses(2)}>
                                <span className="material-symbols-outlined">assignment</span>
                            </div>
                            <span className="rounded-full bg-slate-200 dark:bg-slate-700 px-2.5 py-0.5 text-xs font-bold text-slate-600 dark:text-slate-300">{testDate.status}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Pelaksanaan Tes Seleksi</h3>
                        <div className="my-4 border-l-4 border-slate-300 dark:border-slate-600 pl-4">
                            <p className="text-4xl font-black text-slate-900 dark:text-white">{testDate.date}</p>
                            <p className="font-bold text-slate-500 uppercase tracking-wider text-sm">{testDate.monthYear}</p>
                        </div>
                        <ul className="mt-auto space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            {testDateDetails.map((detail, idx) => (
                                <li key={idx} className="flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px] text-slate-400">radio_button_unchecked</span>
                                    {detail}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
