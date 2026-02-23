import { MousePointerClick, Target, BarChart2, DollarSign, PieChart, ArrowUpRight } from "lucide-react";

const PPCAdvertising = () => {
    const services = [
        { title: "Google Ads", icon: MousePointerClick },
        { title: "Retargeting", icon: Target },
        { title: "Display Ads", icon: BarChart2 },
        { title: "ROI Tracking", icon: DollarSign },
        { title: "Analytics", icon: PieChart },
    ];

    return (
        <div className="h-full glass-card tilt-card glow-border-hover rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer">
            {/* Animated Background Orb */}
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-500/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 group-hover:bg-orange-500/20 transition-colors duration-500"></div>

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="text-orange-400 font-bold text-xs uppercase tracking-widest mb-2">Service Module</div>
                        <h2 className="text-3xl font-black text-white group-hover:text-gradient transition-all duration-300">PPC Ads</h2>
                    </div>
                    <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-orange-500/20 group-hover:border-orange-500/30 group-hover:rotate-45 transition-all duration-300">
                        <ArrowUpRight className="w-6 h-6 text-white" />
                    </div>
                </div>

                <p className="text-muted-foreground mb-8 line-clamp-2 group-hover:text-white/70 transition-colors">
                    Instant lead generation with high-performance Pay-Per-Click campaigns optimized for ROI.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                    {services.map((s, i) => (
                        <div
                            key={i}
                            className="icon-spin-hover flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 
                         hover:bg-white/10 hover:border-orange-500/30 hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.3)]
                         scale-pop transition-all duration-300"
                            style={{ animationDelay: `${i * 50}ms` }}
                        >
                            <s.icon className="w-4 h-4 text-orange-400 transition-transform duration-300" />
                            <span className="text-sm font-medium text-white/90">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PPCAdvertising;
