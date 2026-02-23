import { Search, PenLine, Rocket, LineChart } from "lucide-react";

const steps = [
    {
        number: "01",
        icon: <Search className="w-6 h-6" />,
        title: "Deep-Dive Audit",
        description: "We start by analyzing your current digital footprint. We identify technical errors, content gaps, and missed opportunities in your niche."
    },
    {
        number: "02",
        icon: <PenLine className="w-6 h-6" />,
        title: "Strategy Formulation",
        description: "Based on data, we craft a bespoke roadmap. We define KPIs, select channels (SEO, PPC, Social), and set clear timelines for growth."
    },
    {
        number: "03",
        icon: <Rocket className="w-6 h-6" />,
        title: "Aggressive Execution",
        description: "Our team goes to work. We optimize code, write compelling content, and launch targeted ad campaigns to drive immediate traffic."
    },
    {
        number: "04",
        icon: <LineChart className="w-6 h-6" />,
        title: "Optimization & Scale",
        description: "We monitor results daily. We A/B test landing pages, refine ad copy, and double down on what works to maximize your ROI."
    }
];

const ProcessTimeline = () => {
    return (
        <section className="py-20 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Workflow</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-6">
                        From Audit to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Acceleration</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg">
                        A proven 4-step process designed to eliminate guesswork and deliver predictable growth.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting Line (Desktop Only) */}
                    <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary/30 to-transparent -z-10"></div>

                    {steps.map((step, index) => (
                        <div key={index} className="relative pt-8 group">
                            {/* Step Number Bubble */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-background rounded-full border-4 border-background flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
                                <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                    <div className="text-sm font-black text-white/30">{step.number}</div>
                                </div>
                            </div>

                            {/* Icon Bubble (Overlapping) */}
                            <div className="absolute top-16 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 z-20">
                                {step.icon}
                            </div>

                            <div className="mt-24 text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors h-full">
                                <h3 className="text-xl font-bold text-white mb-4">{step.title}</h3>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProcessTimeline;
