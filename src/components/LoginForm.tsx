import { useState } from 'react';

export default function LoginForm() {
    const [role, setRole] = useState<'User' | 'Administrator'>('User');
    const [showPassword, setShowPassword] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Map display role to backend role
            const backendRole = role === 'Administrator' ? 'admin' : 'user';

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    password,
                    role: backendRole
                })
            });

            const data = await response.json();

            if (data.success) {
                // Redirect to appropriate dashboard
                window.location.href = data.redirectUrl;
            } else {
                setError(data.message || 'Login failed');
            }
        } catch (err) {
            setError('Network error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full lg:w-1/2 flex flex-col h-full bg-white dark:bg-slate-900 overflow-y-auto">
            {/* Header */}
            {/* Header */}
            <div className="px-6 py-6 lg:px-12 lg:pt-12">
                <div className="flex items-center gap-3 text-slate-900 dark:text-white">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-primary/10 text-primary">
                        <span className="material-symbols-outlined text-2xl">school</span>
                    </div>
                    <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">Portal PPDB</h2>
                </div>
            </div>

            {/* Form Content */}
            <div className="flex-1 flex flex-col justify-center px-6 lg:px-24 py-8">
                <div className="w-full max-w-[480px] mx-auto space-y-8">
                    {/* Headings */}
                    <div className="text-center lg:text-left space-y-2">
                        <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight">
                            Selamat Datang
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-base font-normal">
                            Silakan masuk untuk mengelola pendaftaran atau melihat status.
                        </p>
                    </div>

                    {/* Role Switcher */}
                    <div>
                        <div className="flex h-12 w-full items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1 gap-1">
                            <button
                                type="button"
                                onClick={() => setRole('User')}
                                className={`flex h-full grow items-center justify-center overflow-hidden rounded-md px-2 text-sm font-bold transition-all ${role === 'User'
                                    ? 'bg-primary text-white shadow-md'
                                    : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-900/50'
                                    }`}
                            >
                                <span className="truncate">Siswa / Orang Tua</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('Administrator')}
                                className={`flex h-full grow items-center justify-center overflow-hidden rounded-md px-2 text-sm font-bold transition-all ${role === 'Administrator'
                                    ? 'bg-primary text-white shadow-md'
                                    : 'text-slate-500 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-900/50'
                                    }`}
                            >
                                <span className="truncate">Administrator</span>
                            </button>
                        </div>
                    </div>

                    {/* Form Fields */}
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        {/* Error Message */}
                        {error && (
                            <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3">
                                <p className="text-sm text-red-800 dark:text-red-200 flex items-center gap-2">
                                    <span className="material-symbols-outlined text-[18px]">error</span>
                                    {error}
                                </p>
                            </div>
                        )}

                        {/* Username Field */}
                        <div className="space-y-2">
                            <label className="text-slate-900 dark:text-white text-sm font-semibold leading-normal" htmlFor="username">
                                Username / NISN
                            </label>
                            <div className="flex w-full items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden transition-colors">
                                <input
                                    className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-slate-500/60 h-12 px-4 focus:ring-0 text-base"
                                    id="username"
                                    placeholder="Masukkan username atau NISN"
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                                <div className="pr-4 text-slate-500 dark:text-slate-400 flex items-center justify-center">
                                    <span className="material-symbols-outlined">person</span>
                                </div>
                            </div>
                        </div>

                        {/* Password Field */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-slate-900 dark:text-white text-sm font-semibold leading-normal" htmlFor="password">
                                    Password
                                </label>
                                <a className="text-sm font-semibold text-primary hover:text-blue-600 hover:underline" href="#">
                                    Lupa password?
                                </a>
                            </div>
                            <div className="flex w-full items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary overflow-hidden transition-colors">
                                <input
                                    className="w-full bg-transparent border-none text-slate-900 dark:text-white placeholder:text-slate-500/60 h-12 px-4 focus:ring-0 text-base"
                                    id="password"
                                    placeholder="••••••••"
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    disabled={loading}
                                />
                                <div
                                    className="pr-4 text-slate-500 dark:text-slate-400 flex items-center justify-center cursor-pointer hover:text-slate-900 dark:hover:text-white"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    <span className="material-symbols-outlined">
                                        {showPassword ? 'visibility' : 'visibility_off'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button
                            className="flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary hover:bg-blue-600 text-white text-base font-bold leading-normal tracking-[0.015em] shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            type="submit"
                            disabled={loading}
                        >
                            <span className="truncate">{loading ? 'Memproses...' : 'Masuk'}</span>
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                        <span className="flex-shrink-0 mx-4 text-slate-500 dark:text-slate-400 text-xs uppercase font-bold tracking-wider">
                            Atau
                        </span>
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
                    </div>

                    {/* Create Account Link */}
                    <div className="text-center">
                        <p className="text-slate-500 dark:text-slate-400 text-sm">
                            Belum memiliki akun?
                            <a className="text-primary font-bold hover:underline ml-1" href="/register">
                                Daftar Akun
                            </a>
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-6 lg:px-12 text-center lg:text-left">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                    © 2024 Portal PPDB. Hak Cipta Dilindungi.
                </p>
            </div>
        </div>
    );
}
