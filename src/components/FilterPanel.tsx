import { useState, useEffect } from "react";

export default function FilterPanel() {
    const [filters, setFilters] = useState({
        search: '',
        status: 'all',
        category: 'all'
    });

    // Update filters and dispatch event
    const handleFilterChange = (key: string, value: string) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);

        // Dispatch custom event for AdminTable to catch
        window.dispatchEvent(new CustomEvent('filter-admin-data', { detail: newFilters }));
    };

    return (
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-sm text-left">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">filter_list</span> Filter Data Pendaftar
            </h3>
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Cari Nama / ID</label>
                    <div className="relative">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">search</span>
                        <input
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Cari nama atau NISN..."
                            type="text"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                    </div>
                </div>
                <div className="w-full md:w-48">
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Status Verifikasi</label>
                    <select
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                    >
                        <option value="all">Semua Status</option>
                        <option value="pending">Menunggu Verifikasi</option>
                        <option value="terverifikasi">Terverifikasi</option>
                        <option value="ditolak">Ditolak</option>
                    </select>
                </div>
                <div className="w-full md:w-48">
                    <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Jalur Pendaftaran</label>
                    <select
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
                        value={filters.category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                    >
                        <option value="all">Semua Jalur</option>
                        <option value="reguler">Reguler</option>
                        <option value="academic">Prestasi Akademik</option>
                        <option value="non-academic">Prestasi Non-Akademik</option>
                    </select>
                </div>
            </div>
        </div>
    )
}
