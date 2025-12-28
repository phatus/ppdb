export default function DashboardFooter() {
    return (
        <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2632] py-6">
            <div className="px-4 md:px-10 lg:px-40 max-w-[1440px] mx-auto text-center md:text-left flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
                <p>© 2024 Dinas Pendidikan Kota Contoh. All rights reserved.</p>
                <div className="flex gap-4 mt-2 md:mt-0">
                    <a className="hover:text-primary" href="#">Bantuan</a>
                    <a className="hover:text-primary" href="#">Syarat & Ketentuan</a>
                </div>
            </div>
        </footer>
    )
}
