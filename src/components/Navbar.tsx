import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button"

export default function Navbar() {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        // Check if user is authenticated
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                setIsAuthenticated(data.authenticated);
                if (data.authenticated && data.user) {
                    setUserName(data.user.name || 'User');
                }
            })
            .catch(() => {
                setIsAuthenticated(false);
                setUserName('');
            });
    }, []);

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                            <span className="material-symbols-outlined text-3xl">school</span>
                        </div>
                        <h2 className="text-lg font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Portal PPDB</h2>
                    </div>
                    <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                        <div className="flex items-center gap-6">
                            <a className="text-sm font-medium hover:text-primary transition-colors" href="/">Beranda</a>
                            <a className="text-sm font-medium hover:text-primary transition-colors" href="#jadwal">Informasi</a>
                            <a className="text-sm font-medium hover:text-primary transition-colors" href="#alur">Alur</a>
                            <a className="text-sm font-medium hover:text-primary transition-colors" href="#kontak">Kontak</a>
                            {isAuthenticated && (
                                <a className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard">
                                    Dashboard
                                </a>
                            )}
                        </div>
                        {isAuthenticated ? (
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20">
                                <span className="material-symbols-outlined text-primary text-[18px]">account_circle</span>
                                <span className="text-sm font-semibold text-primary">{userName}</span>
                            </div>
                        ) : (
                            <a href="/login">
                                <Button className="font-bold">
                                    Masuk
                                </Button>
                            </a>
                        )}
                    </div>
                    <div className="flex md:hidden">
                        <span className="material-symbols-outlined cursor-pointer">menu</span>
                    </div>
                </div>
            </div>
        </nav>
    )
}
