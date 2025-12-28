import { useEffect, useState } from 'react';

export default function Sidebar() {
    const [currentPath, setCurrentPath] = useState('');

    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    const isActive = (path: string) => currentPath === path;

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
            });
            window.location.href = '/';
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <aside className="flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all shrink-0">
            <div className="flex h-full flex-col justify-between p-4">
                <div className="flex flex-col gap-4 text-left">
                    <div className="flex flex-col px-3 py-2">
                        <h1 className="text-slate-900 dark:text-white text-xl font-bold leading-normal flex items-center gap-2">
                            <span className="material-symbols-outlined text-primary">school</span>
                            EduAdmin
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm font-normal leading-normal">Panel Administrator</p>
                    </div>
                    <nav className="flex flex-col gap-2">
                        <a
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/admin/overview')
                                ? 'bg-primary/10 text-primary dark:text-blue-400 font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                            href="/admin/overview"
                        >
                            <span className="material-symbols-outlined text-[20px]">dashboard</span>
                            <p className="text-sm font-medium leading-normal">Ringkasan</p>
                        </a>
                        <a
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/admin')
                                ? 'bg-primary/10 text-primary dark:text-blue-400 font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                            href="/admin"
                        >
                            <span className="material-symbols-outlined text-[20px]">group</span>
                            <p className="text-sm font-medium leading-normal">Data Pendaftar</p>
                        </a>
                        <a
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/admin/settings')
                                ? 'bg-primary/10 text-primary dark:text-blue-400 font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                            href="/admin/settings"
                        >
                            <span className="material-symbols-outlined text-[20px]">settings</span>
                            <p className="text-sm font-medium leading-normal">Pengaturan</p>
                        </a>
                        <a
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${isActive('/admin/users')
                                ? 'bg-primary/10 text-primary dark:text-blue-400 font-bold'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                }`}
                            href="/admin/users"
                        >
                            <span className="material-symbols-outlined text-[20px]">manage_accounts</span>
                            <p className="text-sm font-medium leading-normal">Manajemen Akun</p>
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" href="#">
                            <span className="material-symbols-outlined text-[20px]">description</span>
                            <p className="text-sm font-medium leading-normal">Laporan</p>
                        </a>

                        {/* Logout Button */}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors mt-2"
                        >
                            <span className="material-symbols-outlined text-[20px]">logout</span>
                            <p className="text-sm font-medium leading-normal">Keluar</p>
                        </button>
                    </nav>
                </div>
                <div className="flex items-center gap-3 px-3 py-4 border-t border-slate-200 dark:border-slate-800 text-left">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB76Xq6IDLiwxlJyr63-ewqTD9dL4ekubXDFA5A4dz7TxgiSSnXD2S0oqj8heFnbiN33xE9GMPyc1OErWRKjRERVoNTxWkn-SbXr3IggTj4qxCNpwj-gUmdD5WvPD-W_RU9lnFwNfQQObkegKN3WKszd3gzk42cKh0hNnpWMTS1jqtRE6KeqH-43j4Qyz9Jv3W52VP0FpKzWo2lw1onLXpPZ4bD5_58LTkiaqzaR0YtnAt4JmBrcd9-7bBiunAjFeg78DKf35ZkEMKu")' }}></div>
                    <div className="flex flex-col">
                        <p className="text-sm font-bold text-slate-900 dark:text-white">Admin User</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">admin@school.edu</p>
                    </div>
                </div>
            </div>
        </aside>
    )
}
