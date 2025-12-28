export default function SocialLoginButtons() {
    return (
        <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-2 h-12 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main-light dark:text-text-main-dark font-medium text-sm">
                <svg className="size-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M23.766 12.2764C23.766 11.4607 23.6999 10.6406 23.5588 9.83807H12.24V14.4591H18.7217C18.4528 15.9494 17.5885 17.2678 16.323 18.1056V21.1039H20.19C22.4608 19.0139 23.766 15.9274 23.766 12.2764Z" fill="#4285F4"></path>
                    <path d="M12.2401 24.0008C15.4766 24.0008 18.2059 22.9382 20.1945 21.1039L16.3275 18.1055C15.2517 18.8375 13.8627 19.252 12.2445 19.252C9.11388 19.252 6.45946 17.1399 5.50705 14.3003H1.5166V17.3912C3.55371 21.4434 7.7029 24.0008 12.2401 24.0008Z" fill="#34A853"></path>
                    <path d="M5.50253 14.3003C5.00236 12.8099 5.00236 11.1961 5.50253 9.70575V6.61481H1.51649C-0.18551 10.0056 -0.18551 14.0004 1.51649 17.3912L5.50253 14.3003Z" fill="#FBBC05"></path>
                    <path d="M12.2401 4.74966C13.9509 4.7232 15.6044 5.36697 16.8434 6.54867L20.2695 3.12262C18.1001 1.0855 15.2208 -0.034466 12.2401 0.000808666C7.7029 0.000808666 3.55371 2.55822 1.5166 6.61481L5.50264 9.70575C6.45064 6.86173 9.10947 4.74966 12.2401 4.74966Z" fill="#EA4335"></path>
                </svg>
                Google
            </button>
            <button className="flex items-center justify-center gap-2 h-12 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-surface-dark hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-text-main-light dark:text-text-main-dark font-medium text-sm">
                <svg className="size-5 dark:fill-white fill-black" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.684.816-1.813 1.508-2.953 1.508-.24 0-.48-.029-.714-.058.12-1.33.918-2.58 1.838-3.327.915-.75 2.122-1.288 3.006-1.203zm-4.33 4.144c-1.636 0-2.887.89-3.633.89-.74 0-1.89-.86-3.13-.86-3.235 0-4.945 2.65-4.945 6.44 0 2.535.98 6.78 4.113 6.78 1.054 0 1.463-.664 2.766-.664 1.3 0 1.69.663 2.793.663 1.94 0 3.15-1.74 4.312-3.44.757-1.096 1.07-2.18 1.083-2.235-.025-.01-2.583-.984-2.583-3.87 0-3.045 2.493-4.507 2.61-4.576-1.428-2.09-3.65-2.327-4.43-2.428-.97-.13-1.89.26-2.39.26l.432.04z"></path>
                </svg>
                Apple
            </button>
        </div>
    )
}
