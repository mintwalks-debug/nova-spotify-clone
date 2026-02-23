import { Bot, Sparkles, Brain, Cpu, MessageSquare, Network, ArrowUpRight } from "lucide-react";

const AISEO = () => {
    const services = [
        { title: "Generative Engine", icon: Bot },
        { title: "Knowledge Graph", icon: Network },
        { title: "Zero-Click Strat", icon: MessageSquare },
        { title: "Voice Search", icon: Sparkles },
        { title: "Programmatic SEO", icon: Cpu },
        { title: "Agentic Marketing", icon: Brain },
    ];

    return (
        <div className="h-full glass-card tilt-card glow-border-hover rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer">
            {/* Animated Background Orb - Purple Theme */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-purple-500/20 transition-colors duration-500"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-500/5 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <div className="text-purple-400 font-bold text-xs uppercase tracking-widest mb-2">Next-Gen Service</div>
                        <h2 className="text-3xl font-black text-white group-hover:text-gradient from-purple-400 to-pink-600 transition-all duration-300">AI SEO & GEO</h2>
                    </div>
                    <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-purple-500/20 group-hover:border-purple-500/30 group-hover:rotate-45 transition-all duration-300">
                        <ArrowUpRight className="w-6 h-6 text-white" />
                    </div>
                </div>

                <p className="text-muted-foreground mb-8 line-clamp-2 group-hover:text-white/70 transition-colors">
                    Future-proof your brand for ChatGPT, SGE, and the era of Answer Engines.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-auto">
                    {services.map((s, i) => (
                        <div
                            key={i}
                            className="icon-spin-hover flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 
                         hover:bg-white/10 hover:border-purple-500/30 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.3)]
                         scale-pop transition-all duration-300"
                            style={{ animationDelay: `${i * 50}ms` }}
                        >
                            <s.icon className="w-4 h-4 text-purple-400 transition-transform duration-300" />
                            <span className="text-sm font-medium text-white/90">{s.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AISEO;
