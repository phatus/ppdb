interface RegistrationProgressProps {
    currentStep?: number;
}

export default function RegistrationProgress({ currentStep = 1 }: RegistrationProgressProps) {
    return (
        <div className="w-full overflow-x-auto border-b border-slate-200 dark:border-slate-800">
            <div className="flex min-w-max gap-8 px-1">
                {/* Step 1 */}
                <div className={`group flex cursor-pointer flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${currentStep >= 1 ? 'border-primary' : 'border-transparent opacity-50'}`}>
                    <div className="flex items-center gap-2">
                        <div className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${currentStep >= 1 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>1</div>
                        <p className={`text-sm font-bold ${currentStep >= 1 ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>Siswa & Kontak</p>
                    </div>
                </div>
                {/* Step 2 */}
                <div className={`group flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${currentStep >= 2 ? 'border-primary' : 'border-transparent opacity-50'} ${currentStep < 2 ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                    <div className="flex items-center gap-2">
                        <div className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${currentStep >= 2 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>2</div>
                        <p className={`text-sm font-bold ${currentStep >= 2 ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>Dokumen</p>
                    </div>
                </div>
                {/* Step 3 */}
                <div className={`group flex flex-col items-center justify-center border-b-[3px] pb-3 pt-4 ${currentStep >= 3 ? 'border-primary' : 'border-transparent opacity-50'} ${currentStep < 3 ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                    <div className="flex items-center gap-2">
                        <div className={`flex size-6 items-center justify-center rounded-full text-xs font-bold ${currentStep >= 3 ? 'bg-primary text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>3</div>
                        <p className={`text-sm font-bold ${currentStep >= 3 ? 'text-slate-900 dark:text-white' : 'text-slate-500 dark:text-slate-400'}`}>Tinjau</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
