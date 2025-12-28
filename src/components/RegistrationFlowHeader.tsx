export default function RegistrationFlowHeader() {
    return (
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-6 py-3 lg:px-10">
            <div className="flex items-center gap-4">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-[28px]">school</span>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] text-slate-900 dark:text-white">Portal PPDB</h2>
            </div>
            <div className="flex items-center gap-4 md:gap-8">
                <button className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors">
                    <span className="material-symbols-outlined text-[20px]">notifications</span>
                </button>
                <div className="h-10 w-10 overflow-hidden rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100">
                    <div className="h-full w-full bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuACgaHaHpnr6ESkfQY3mXE-2tFuYVCaKo_y8kF7zPuZXqRWxxvLqJbLMxiXEvVtKUgLyYH9BJIkNp5HNtEbwbixpVXiBD5zoY7FkSSiH4v74jvtGooebtjQJkWjilQgOhRsOXPp0sKI23I6X2QH2xyzgHgveDw9rQouj-62wb3_5MLJulU-Kah4hu52kjYz3WpvElqPmEivFS0gIW58mxoccT3txwADcmUJjZU8pTg3_GLO65sVNnufUkQl8MHQO1qGLxqzWec7bWhD")' }}></div>
                </div>
            </div>
        </header>
    )
}
