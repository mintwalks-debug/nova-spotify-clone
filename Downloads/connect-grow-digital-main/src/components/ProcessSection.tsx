import { Search, PenTool, Zap, BarChart3, ArrowRight } from "lucide-react";

const ProcessSection = () => {
    const steps = [
        {
            number: "01",
            title: "Discovery & Audit",
            description: "We dive deep into your data, auditing your current performance and identifying untapped opportunities for explosive growth.",
            icon: Search,
            color: "text-primary"
        },
        {
            number: "02",
            title: "Strategic Blueprint",
            description: "Our architects craft a bespoke digital strategy tailored to your specific market in the USA, UK, Europe, or India.",
            icon: PenTool,
            color: "text-secondary"
        },
        {
            number: "03",
            title: "Agile Execution",
            description: "We deploy our data-driven campaigns across SEO, PPC, and Social, moving fast to capture market share.",
            icon: Zap,
            color: "text-accent"
        },
        {
            number: "04",
            title: "Hyper-Growth",
            description: "Continuous optimization and scaling to turn initial wins into long-term market dominance and measurable ROI.",
            icon: BarChart3,
            color: "text-primary"
        }
    ];

    return (
        <section className="relative py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Visual Side */}
                    <div className="relative group">
                        <div className="absolute inset-0 bg-primary/20 rounded-[2.5rem] blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                        <div className="relative glass-card rounded-[2.5rem] overflow-hidden border-white/10 premium-border">
                            <img
                                src="/marketing_process_visual_1770444808884.png"
                                alt="Digital Marketing Process Flow"
                                className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent"></div>
                            <div className="absolute bottom-8 left-8 right-8">
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-4">
                                    <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                                    <span className="text-[10px] font-bold text-white/90 uppercase tracking-widest">Live Optimization Engine</span>
                                </div>
                                <h3 className="text-2xl font-black text-white">How We Scale Your Brand</h3>
                            </div>
                        </div>
                    </div>

                    {/* Steps Side */}
                    <div className="space-y-6">
                        <div className="mb-12">
                            <span className="text-secondary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">The Orbyza Method</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
                                From Data to <span className="text-gradient">Dominance</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {steps.map((step, i) => (
                                <div key={i} className="glass-card-hover p-6 rounded-2xl bg-white/5 border border-white/5 relative overflow-hidden group/item">
                                    <div className="absolute top-4 right-4 text-4xl font-black text-white/5 group-hover/item:text-primary/10 transition-colors">
                                        {step.number}
                                    </div>
                                    <step.icon className={`w-8 h-8 ${step.color} mb-4`} />
                                    <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                                    <p className="text-sm text-white/50 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="pt-8">
                            <button className="inline-flex items-center gap-2 text-white font-bold hover:text-secondary transition-colors group">
                                Learn more about our methodology
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProcessSection;
