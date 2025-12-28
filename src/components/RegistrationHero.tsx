export default function RegistrationHero() {
    return (
        <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between bg-slate-900">
            <div className="absolute inset-0 z-0">
                <div className="h-full w-full bg-center bg-no-repeat bg-cover opacity-80" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBH7PE7CqRo_wxo_kG8d8QIKfTfT0PF7QTzoN7gYoqKG8dbTZD7b-d8TIe6v1eHwc88F8rFbxRtE-43W1SdIj2jfwnWJSShqXaaePAGAMALkpB-qKZ_3uSBeCMCns2npC7jN0Fskv-xIm_R61t8gVeCe7Eu8sSspMiEDaaY3p9_ThpwP5qUJ_LbGIA4Hh55P0MWm_50UYN5ZWa61Ls6ktTobA1WsmOic3JosOiAmrEhNHdmycWRVWMqwSUEwnsrhIcJVEEbPf7VNtce')" }}>
                </div>
                {/* Gradient Overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
            </div>
            <div className="relative z-10 p-12 flex flex-col h-full justify-between">
                <div className="flex items-center gap-3 text-white">
                    <div className="flex items-center justify-center size-10 rounded-lg bg-primary/20 backdrop-blur-md border border-white/10">
                        <span className="material-symbols-outlined text-white">school</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight">Portal PPDB</span>
                </div>
                <div className="max-w-md mb-8 text-left">
                    <blockquote className="text-2xl font-medium leading-relaxed text-white mb-4">
                        "Pendidikan adalah tiket ke masa depan, karena hari esok dimiliki oleh mereka yang mempersiapkannya hari ini."
                    </blockquote>
                    <p className="text-slate-300 font-medium">— Malcom X</p>
                </div>
            </div>
        </div>
    )
}
