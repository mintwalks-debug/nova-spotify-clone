import { Target, Zap, Users, Award, TrendingUp, Heart } from "lucide-react";

const AboutUs = () => {
    const values = [
        {
            icon: Target,
            title: "Results-Driven",
            description: "Every strategy we craft is designed to deliver measurable results that impact your bottom line.",
        },
        {
            icon: Zap,
            title: "Innovation First",
            description: "We stay ahead of digital trends to give your brand a competitive edge in the market.",
        },
        {
            icon: Users,
            title: "Client-Centric",
            description: "Your success is our success. We treat every project as if it were our own business.",
        },
        {
            icon: Zap,
            title: "Passionate Team",
            description: "Our team lives and breathes digital marketing, bringing enthusiasm to every campaign.",
        },
    ];

    const stats = [
        { value: "4+", label: "Continents" },
        { value: "25+", label: "Global Regions" },
        { value: "500+", label: "Success Stories" },
        { value: "15M+", label: "Reach Generated" },
    ];

    return (
        <div className="h-full glass-card tilt-card rounded-[2rem] p-8 relative overflow-hidden group">
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/15 transition-colors duration-500"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] translate-x-1/2 translate-y-1/2"></div>

            <div className="relative z-10">
                {/* Section Header */}
                <div className="mb-8">
                    <span className="inline-block text-secondary font-bold text-xs uppercase tracking-widest mb-2">
                        Who We Are
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                        We're <span className="text-gradient">Orbyza</span>
                    </h2>
                    <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                        A power-house digital agency architecting growth for brands across the USA, UK, Europe, and India. We specialize in turning complex digital challenges into exponential market dominance through data-driven SEO and innovative social strategies.
                    </p>
                </div>

                {/* What We Do */}
                <div className="mb-8">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-secondary" />
                        What We Do
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-primary font-semibold mb-1">Search Engine Optimization</div>
                            <p className="text-sm text-white/60">On-page & Off-page strategies that boost your rankings</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-secondary font-semibold mb-1">Social Media Marketing</div>
                            <p className="text-sm text-white/60">Engaging campaigns across all major platforms</p>
                        </div>
                        <div className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="text-accent font-semibold mb-1">Content Marketing</div>
                            <p className="text-sm text-white/60">Compelling content that converts visitors to customers</p>
                        </div>
                    </div>
                </div>

                {/* Values Grid */}
                <div className="mb-8">
                    <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        Our Values
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {values.map((value, i) => (
                            <div
                                key={value.title}
                                className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/20 transition-all duration-300 group/card"
                            >
                                <value.icon className="w-8 h-8 text-primary mb-3 group-hover/card:scale-110 transition-transform" />
                                <div className="font-semibold text-white mb-1">{value.title}</div>
                                <p className="text-xs text-white/50">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="text-center p-4 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-white/5">
                            <div className="text-3xl font-black text-gradient mb-1">{stat.value}</div>
                            <div className="text-xs text-white/50 uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
