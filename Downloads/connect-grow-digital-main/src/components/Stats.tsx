import { TrendingUp, Users, Zap, Clock } from "lucide-react";

const Stats = () => {
    const stats = [
        {
            value: "500+",
            label: "Projects Delivered",
            icon: Zap,
            color: "text-amber-400",
            glow: "group-hover:shadow-[0_0_30px_-5px_rgba(251,191,36,0.5)]",
        },
        {
            value: "98%",
            label: "Client Retention",
            icon: Users,
            color: "text-blue-400",
            glow: "group-hover:shadow-[0_0_30px_-5px_rgba(96,165,250,0.5)]",
        },
        {
            value: "10x",
            label: "Average ROI",
            icon: TrendingUp,
            color: "text-emerald-400",
            glow: "group-hover:shadow-[0_0_30px_-5px_rgba(52,211,153,0.5)]",
        },
        {
            value: "24/7",
            label: "Always On Support",
            icon: Clock,
            color: "text-purple-400",
            glow: "group-hover:shadow-[0_0_30px_-5px_rgba(192,132,252,0.5)]",
        },
    ];

    return (
        <div className="h-full glass-card rounded-[2rem] p-6 flex flex-col gap-3">
            <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-2">
                Performance
            </div>
            {stats.map((stat, i) => (
                <div
                    key={stat.label}
                    className={`group flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 
                      hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer
                      ${stat.glow}`}
                    style={{ animationDelay: `${i * 100}ms` }}
                >
                    <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                        <stat.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                        <div className="text-2xl font-black text-white group-hover:text-gradient transition-all duration-300">
                            {stat.value}
                        </div>
                        <div className="text-xs text-white/50 font-medium">{stat.label}</div>
                    </div>
                    <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-secondary group-hover:scale-150 transition-all duration-300"></div>
                </div>
            ))}
        </div>
    );
};

export default Stats;

