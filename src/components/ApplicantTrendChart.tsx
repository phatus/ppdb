import { useState, useEffect } from "react";

export default function ApplicantTrendChart() {
    const [loading, setLoading] = useState(true);
    const [trendData, setTrendData] = useState<{ date: string; day: string; count: number }[]>([]);
    const [todayCount, setTodayCount] = useState(0);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('/api/student/register-student');
                const data = await res.json();

                if (data.success) {
                    const students = data.students || [];
                    processTrendData(students);
                }
            } catch (error) {
                console.error("Failed to fetch trend data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const processTrendData = (students: any[]) => {
        const days = 7;
        const last7Days = Array.from({ length: days }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (days - 1 - i));
            return d;
        });

        const counts = last7Days.map(date => {
            const dateString = date.toISOString().split('T')[0];
            const count = students.filter((s: any) => {
                if (!s.registeredAt) return false;
                // Handle various date formats if necessary, assuming ISO or YYYY-MM-DD
                return s.registeredAt.startsWith(dateString);
            }).length;

            return {
                date: dateString,
                day: date.toLocaleDateString('id-ID', { weekday: 'long' }),
                count
            };
        });

        const todayString = new Date().toISOString().split('T')[0];
        const today = counts.find(c => c.date === todayString);

        setTrendData(counts);
        setTodayCount(today ? today.count : 0);
    };

    // Chart Dimensions
    const width = 800;
    const height = 200;
    const padding = 20;

    // Scaling
    const maxCount = Math.max(...trendData.map(d => d.count), 5); // Min max is 5 to look good
    const getX = (index: number) => (index / (trendData.length - 1)) * width;
    const getY = (count: number) => height - (count / maxCount) * (height * 0.8) - padding; // Leave some padding top/bottom

    // Generate Path
    const points = trendData.map((d, i) => `${getX(i)},${getY(d.count)}`).join(" ");

    // Bezier Curve Logic (Simple smoothing)
    const lineCommand = (point: any, i: number, a: any[]) => {
        const [x, y] = point.split(',').map(Number);
        if (i === 0) return `M ${x},${y}`;

        const [px, py] = a[i - 1].split(',').map(Number);
        const cp1x = px + (x - px) / 2;
        const cp1y = py;
        const cp2x = px + (x - px) / 2;
        const cp2y = y;

        return `C ${cp1x},${cp1y} ${cp2x},${cp2y} ${x},${y}`;
    }

    const linePath = trendData.length > 1
        ? trendData.map((_, i) => `${getX(i)},${getY(trendData[i].count)}`).reduce((acc, point, i, a) => acc + lineCommand(point, i, a), "")
        : "";

    const areaPath = linePath
        ? `${linePath} L ${width},${height} L 0,${height} Z`
        : "";

    return (
        <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm p-6 text-left">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-slate-900 dark:text-white text-lg font-bold">Tren Pendaftar Harian</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">Data 7 hari terakhir</p>
                </div>
                <div className="flex items-center gap-2 bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
                    <span className="material-symbols-outlined text-green-600 text-sm">trending_up</span>
                    <span className="text-green-700 dark:text-green-400 text-sm font-bold">+{todayCount} Hari Ini</span>
                </div>
            </div>

            {loading ? (
                <div className="w-full h-64 flex items-center justify-center text-slate-400">Loading chart...</div>
            ) : (
                <>
                    {/* Chart Container */}
                    <div className="w-full h-64 relative overflow-hidden">
                        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox={`0 0 ${width} ${height}`}>
                            <defs>
                                <linearGradient id="chartGradient" x1="0" x2="0" y1="0" y2="1">
                                    <stop offset="0%" stopColor="#137fec" stopOpacity="0.2"></stop>
                                    <stop offset="100%" stopColor="#137fec" stopOpacity="0"></stop>
                                </linearGradient>
                            </defs>
                            {/* Grid Lines */}
                            {[0, 1, 2, 3].map(i => (
                                <line key={i} className="stroke-slate-100 dark:stroke-slate-800" strokeDasharray="4 4" strokeWidth="1" x1="0" x2={width} y1={i * (height / 4)} y2={i * (height / 4)}></line>
                            ))}

                            {/* The Area */}
                            <path d={areaPath} fill="url(#chartGradient)"></path>
                            {/* The Line */}
                            <path d={linePath} fill="none" stroke="#137fec" strokeLinecap="round" strokeWidth="3" vectorEffect="non-scaling-stroke"></path>

                            {/* Data Points */}
                            {trendData.map((d, i) => (
                                <circle key={i} cx={getX(i)} cy={getY(d.count)} r="4" fill="#137fec" stroke="white" strokeWidth="2" className="hover:r-6 transition-all cursor-pointer">
                                    <title>{d.day}: {d.count} Pendaftar</title>
                                </circle>
                            ))}
                        </svg>
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-slate-400 font-medium">
                        {trendData.map((d, i) => (
                            <span key={i}>{d.day}</span>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
