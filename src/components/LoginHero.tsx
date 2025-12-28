export default function LoginHero() {
    return (
        <div className="hidden lg:flex w-1/2 relative bg-slate-900">
            {/* Overlay */}
            <div className="absolute inset-0 bg-primary/20 z-10 mix-blend-multiply"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent z-20"></div>

            {/* Background Image */}
            <img
                alt="University Campus"
                className="w-full h-full object-cover opacity-90"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVGA90VAgsCZVCgV7xOrVmsTDPCHniOejDWllfzbSHbPXfxXzdd5W71XvbFNM33dtVtH8m-u_mr3gWpt_AX9hGoOILTTC5lr71z4QGSggLyyIDQt6kqwu0CKmqjwIriyouEuBts_igCB1tkqnW275yVWt6Y5P6uBxYo9Bfza2Tzjlo0O35x_Z_MkNcfk7C9rZKejA6I8SUSxrhomVIlVVpV4wRAt0SDC1uVwf7hk8XLyRWlxnalLr4fXSykGm1-5SmrKBB1MiXuXl-"
            />

            {/* Content */}
            <div className="absolute bottom-0 left-0 p-16 z-30 max-w-xl text-white">
                <div className="mb-6 size-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                    <span className="material-symbols-outlined text-white">auto_stories</span>
                </div>
                <h3 className="text-3xl font-bold mb-4 leading-tight">
                    Streamlining the path to education for everyone.
                </h3>
                <p className="text-lg text-white/80 font-normal leading-relaxed">
                    Our unified portal simplifies enrollment for parents and provides powerful tools for administrators, all in one secure place.
                </p>
                <div className="mt-8 flex gap-2">
                    <div className="h-1 w-12 bg-white rounded-full"></div>
                    <div className="h-1 w-2 bg-white/30 rounded-full"></div>
                    <div className="h-1 w-2 bg-white/30 rounded-full"></div>
                </div>
            </div>
        </div>
    );
}
