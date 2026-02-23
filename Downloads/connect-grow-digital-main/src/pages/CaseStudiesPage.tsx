import { ArrowLeft, ArrowRight, BarChart, TrendingUp, Users, Globe, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const CaseStudiesPage = () => {
    const caseStudies = [
        {
            title: "E-Commerce Revenue Growth",
            category: "PPC & SEO",
            description: "How we helped a fashion retailer increase their monthly revenue by 250% through targeted Google Shopping ads and technical SEO optimization.",
            stats: [
                { label: "Revenue Increase", value: "+250%", icon: TrendingUp },
                { label: "ROAS", value: "8.5x", icon: Target },
                { label: "Organic Traffic", value: "+140%", icon: Users },
            ],
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2426&ixlib=rb-4.0.3",
            color: "text-emerald-400",
            bg: "bg-emerald-500/10",
            border: "border-emerald-500/20"
        },
        {
            title: "SaaS Lead Generation",
            category: "Content Marketing & LinkedIn Ads",
            description: "Scaling a B2B software company's demo requests from 15 to 120 per month using a whitepaper funnel and LinkedIn lead gen forms.",
            stats: [
                { label: "Lead Volume", value: "+700%", icon: Users },
                { label: "Cost Per Lead", value: "-45%", icon: Target },
                { label: "Conversion Rate", value: "12%", icon: BarChart },
            ],
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2340&ixlib=rb-4.0.3",
            color: "text-blue-400",
            bg: "bg-blue-500/10",
            border: "border-blue-500/20"
        },
        {
            title: "Local Service Dominance",
            category: "Local SEO",
            description: "Taking a local dental clinic from invisible to #1 in the Google Map Pack for all major keywords in their city.",
            stats: [
                { label: "Phone Calls", value: "+180%", icon: Users },
                { label: "Map Views", value: "+3K", icon: Globe },
                { label: "New Patients", value: "+65/mo", icon: TrendingUp },
            ],
            image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=2340&ixlib=rb-4.0.3",
            color: "text-purple-400",
            bg: "bg-purple-500/10",
            border: "border-purple-500/20"
        }
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20discussing%20a%20project%20like%20your%20case%20studies.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="Client Case Studies | Real Results & Success Stories"
                description="See how Orbyza has helped businesses achieve exponential growth through data-driven SEO, PPC, and Social Media Marketing."
                keywords="digital marketing results, seo case studies, ppc success stories, smm results"
                canonical="/case-studies"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                        <BarChart className="w-4 h-4" />
                        Our Work
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        Case <span className="text-gradient">Studies</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Real results for real businesses. See how we have helped our clients achieve exponential growth through data-driven digital marketing.
                    </p>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                        <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow group">
                            Start Your Success Story
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </a>
                </div>
            </div>

            {/* Case Studies Grid */}
            <div className="space-y-12">
                {caseStudies.map((study, index) => (
                    <div key={index} className="glass-card rounded-[2rem] p-8 md:p-12 transition-all duration-300 hover:bg-white/5">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            {/* Content */}
                            <div className={`order-2 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                                <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-6 ${study.bg} ${study.color} border ${study.border}`}>
                                    {study.category}
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-6">
                                    {study.title}
                                </h3>
                                <p className="text-white/60 mb-8 text-lg leading-relaxed">
                                    {study.description}
                                </p>

                                <div className="grid grid-cols-3 gap-6 mb-8">
                                    {study.stats.map((stat, i) => (
                                        <div key={i}>
                                            <div className="flex items-center gap-2 mb-2 text-white/40 text-xs uppercase font-semibold">
                                                <stat.icon className={`w-4 h-4 ${study.color}`} />
                                                {stat.label}
                                            </div>
                                            <div className={`text-2xl md:text-3xl font-black text-white`}>
                                                {stat.value}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white font-semibold hover:text-primary transition-colors group">
                                    Get similar results
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </a>
                            </div>

                            {/* Image */}
                            <div className={`order-1 ${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                                <div className="relative rounded-2xl overflow-hidden aspect-video border border-white/10 group-hover:shadow-2xl transition-all duration-500">
                                    <div className={`absolute inset-0 bg-gradient-to-tr ${study.bg} opacity-20 mix-blend-overlay z-10`}></div>
                                    <img
                                        src={study.image}
                                        alt={study.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA Section */}
            <div className="mt-16 text-center">
                <p className="text-white/40 mb-6">Ready to be our next success story?</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="rounded-xl px-12 py-6 text-lg font-semibold bg-white/5 border-white/10 hover:bg-white/10 text-white">
                        Book a Free Strategy Call
                    </Button>
                </a>
                <div className="mt-6">
                    <p className="text-white/40 text-sm mb-2">Or call us directly</p>
                    <a href="tel:+917297016879" className="text-xl font-bold text-white hover:text-primary transition-colors">
                        +91 72970 16879
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CaseStudiesPage;
