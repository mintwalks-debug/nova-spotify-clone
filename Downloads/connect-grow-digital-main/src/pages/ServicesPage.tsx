import { Rocket, Globe, Megaphone, Search, PenTool, Mail, BarChart, ArrowRight, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";

const ServicesPage = () => {
    const services = [
        {
            icon: <Bot className="w-8 h-8 text-indigo-400" />,
            title: "AI SEO & GEO",
            description: "Future-proof your brand for AI Search Engines (SGE, ChatGPT, Perplexity). We optimize for the Knowledge Graph and Answer Engines.",
            features: ["Generative Engine Optimization", "Knowledge Graph Setup", "Zero-Click Strategy", "Voice Search Readiness"],
            link: "/services/ai-seo"
        },
        {
            icon: <Search className="w-8 h-8 text-blue-400" />,
            title: "On-Page SEO",
            description: "Optimize your website's internal elements to rank higher. We focus on meta tags, keyword placement, content quality, and HTML structure optimization.",
            features: ["Keyword Research", "Meta Tag Optimization", "Content Strategy", "Internal Linking"],
            link: "/services/on-page-seo"
        },
        {
            icon: <Globe className="w-8 h-8 text-purple-400" />,
            title: "Off-Page SEO",
            description: "Build authority and trust through external signals. Our backlink strategies and brand mention campaigns boost your domain authority.",
            features: ["High-Quality Backlinks", "Guest Posting", "Brand Mentions", "Local Listings"],
            link: "/services/off-page-seo"
        },
        {
            icon: <Megaphone className="w-8 h-8 text-pink-400" />,
            title: "Social Media Marketing",
            description: "Engage your audience where they spend the most time. We manage campaigns across Instagram, Facebook, LinkedIn, and Twitter.",
            features: ["Content Calendar", "Community Management", "Paid Ad Campaigns", "Influencer Collaboration"],
            link: "/services/social-media"
        },
        {
            icon: <PenTool className="w-8 h-8 text-orange-400" />,
            title: "Content Marketing",
            description: "Create valuable content that attracts and converts. From blog posts to whitepapers, we establish your brand as a thought leader.",
            features: ["Blog Writing", "Copywriting", "E-books & Guides", "Video Scripts"],
            link: "/blog"
        },
        {
            icon: <Mail className="w-8 h-8 text-yellow-400" />,
            title: "Email Marketing",
            description: "Nurture leads and drive recurring sales. Our personalized email campaigns ensure high open rates and conversions.",
            features: ["Drip Campaigns", "Newsletter Design", "A/B Testing", "List Segmentation"],
            link: "/contact"
        },
        {
            icon: <BarChart className="w-8 h-8 text-green-400" />,
            title: "Analytics & Reporting",
            description: "Make data-driven decisions. We provide comprehensive reports on traffic, behavior, and ROI to refine your strategy.",
            features: ["Google Analytics 4", "Conversion Tracking", "Custom Dashboards", "Monthly Reports"],
            link: "/contact"
        }
    ];

    return (
        <div className="min-h-screen bg-background">
            <SEO
                title="Our Digital Marketing Services"
                description="Explore our range of ROI-focused digital marketing services including AI SEO, On-Page SEO, Off-Page SEO, Content Marketing, and social media management."
                keywords="digital marketing services, seo services jaipur, ai seo, on-page seo, off-page seo, social media marketing"
                canonical="/services"
            />
            <div className="pt-32 pb-20 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="text-center mb-20">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm mb-6">
                            <Rocket className="w-4 h-4" />
                            Comprehensive Digital Solutions
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
                            Services That <span className="text-gradient">Drive Growth</span>
                        </h1>
                        <p className="text-lg text-white/60 max-w-2xl mx-auto leading-relaxed">
                            We offer a full suite of digital marketing services designed to elevate your brand, increase visibility, and generate qualified leads.
                        </p>
                    </div>

                    {/* Services Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, index) => (
                            <a
                                key={index}
                                href={service.link}
                                className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors"></div>

                                <div className="mb-6 p-4 bg-white/5 rounded-2xl w-fit border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-300">
                                    {service.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                                <p className="text-white/60 mb-8 leading-relaxed flex-grow">
                                    {service.description}
                                </p>

                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-2 text-sm text-white/80">
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <div className="inline-flex items-center text-primary font-semibold group-hover:gap-2 transition-all mt-auto">
                                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* CTA Section */}
                    <div className="mt-32 p-12 rounded-[2.5rem] bg-gradient-to-r from-primary/20 to-secondary/20 border border-white/10 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Ready to Scale Your Business?</h2>
                            <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg">
                                Don't let your competitors get ahead. Partner with Orbyza and experience the power of data-driven digital marketing.
                            </p>
                            <a href="/contact">
                                <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold h-14 px-10 text-lg rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                                    Get Started Now
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;
