import { useState, useEffect } from 'react';

interface UserData {
    name: string;
}

export default function DashboardHeader() {
    const [userName, setUserName] = useState('User');

    useEffect(() => {
        // Fetch user data from session
        fetch('/api/auth/me')
            .then(res => res.json())
            .then(data => {
                if (data.authenticated && data.user) {
                    // Get the full user info
                    setUserName(data.user.name || 'User');
                }
            })
            .catch(err => console.error('Failed to fetch user data:', err));
    }, []);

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
        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2632] px-6 md:px-10 py-3 shadow-sm">
            <div className="flex items-center gap-4 text-[#0d141b] dark:text-white">
                <div className="size-8 flex items-center justify-center rounded bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-xl">school</span>
                </div>
                <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">PPDB Online</h2>
            </div>
            <div className="flex items-center justify-end gap-4">
                <div className="hidden md:flex items-center gap-2">
                    <div className="bg-center bg-no-repeat bg-cover rounded-full size-9 border border-slate-200" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBrd9jysSxegFc94Ryuk-Q_1uhJuSFMGWG-B55bP1K6KbLwA5jCpCq1B8x5tJRJBMD0RqN5Y1tiQ7Nx9xYS1tK4vp0bq8Kdwa_HDHf90SFG0J6GN9VR90HaYajFuAYPORQFOR4gg12i4BMS56x5dIWT_2gJEVqeUbuc8F_UMCPDg6SHUMka8N35SenyhwN4pD5C14Qz4p5GVLuFQLlzWgbUyFWE5IB2EHj0iu4CWkmrkO2Ad0Ouzw7OXemUUq21PdkdSCTMDBI-2dzv")' }}></div>
                    <div className="flex flex-col text-right">
                        <span className="text-sm font-semibold leading-none">{userName}</span>
                    </div>
                </div>
                <button
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 overflow-hidden rounded-lg h-9 px-4 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                    <span className="material-symbols-outlined text-[18px]">logout</span>
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </header>
    )
}
