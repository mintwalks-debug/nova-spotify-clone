import { Layout, Globe, Share2, PenTool, MousePointerClick, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
    {
        icon: <Layout className="w-8 h-8 text-blue-400" />,
        title: "On-Page SEO",
        description: "Optimize your website's architecture and content for maximum visibility. We fix technical errors, improve Core Web Vitals, and ensure Google understands your business relevance.",
        link: "/services/on-page-seo",
        color: "group-hover:text-blue-400"
    },
    {
        icon: <Globe className="w-8 h-8 text-green-400" />,
        title: "Off-Page SEO",
        description: "Build domain authority with high-quality backlinks and digital PR. Our ethical link-building strategies signal trust to search engines, driving sustainable ranking improvements.",
        link: "/services/off-page-seo",
        color: "group-hover:text-green-400"
    },
    {
        icon: <Share2 className="w-8 h-8 text-purple-400" />,
        title: "Social Media Marketing",
        description: "Engage your audience where they spend their time. We create viral content strategies for Instagram, LinkedIn, and Facebook that convert followers into loyal brand advocates.",
        link: "/services/social-media",
        color: "group-hover:text-purple-400"
    },
    {
        icon: <PenTool className="w-8 h-8 text-pink-400" />,
        title: "Content Marketing",
        description: "Content that ranks and converts. Our expert copywriters craft SEO-optimized blog posts, whitepapers, and landing page copy that establishes your brand as an industry thought leader.",
        link: "/services/content-marketing",
        color: "group-hover:text-pink-400"
    },
    {
        icon: <MousePointerClick className="w-8 h-8 text-orange-400" />,
        title: "PPC Advertising",
        description: "Instant traffic, measurable ROI. We manage high-performance Google Ads and Social Media campaigns that target high-intent buyers and lower your Cost Per Acquisition (CPA).",
        link: "/services/ppc-advertising",
        color: "group-hover:text-orange-400"
    }
];

const ServiceOverview = () => {
    return (
        <section className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="text-center mb-16">
                    <span className="text-primary font-bold tracking-wider uppercase text-sm">Our Expertise</span>
                    <h2 className="text-3xl md:text-5xl font-black text-white mt-4 mb-6">
                        360° <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Digital Dominance</span>
                    </h2>
                    <p className="text-white/60 max-w-2xl mx-auto text-lg">
                        We don't just do one thing; we integrate SEO, Content, and Paid Media into a unified growth engine for your business.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Link
                            to={service.link}
                            key={index}
                            className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors"></div>

                            <div className="mb-6 relative z-10 w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>

                            <h3 className={`text-2xl font-bold text-white mb-4 transition-colors ${service.color}`}>
                                {service.title}
                            </h3>

                            <p className="text-white/60 leading-relaxed mb-6">
                                {service.description}
                            </p>

                            <div className="flex items-center gap-2 text-sm font-bold text-white/40 group-hover:text-white transition-colors">
                                Learn More <ArrowRight className="w-4 h-4" />
                            </div>
                        </Link>
                    ))}

                    {/* CTA Card for the 6th slot */}
                    <Link to="/contact" className="group flex flex-col items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10 rounded-3xl p-8 text-center hover:scale-[1.02] transition-transform">
                        <h3 className="text-2xl font-black text-white mb-4">Need a Custom Strategy?</h3>
                        <p className="text-white/80 mb-8">
                            Every business is unique. Let's build a tailored roadmap for your specific growth goals.
                        </p>
                        <div className="bg-white text-black font-bold py-3 px-8 rounded-full shadow-lg group-hover:shadow-white/20 transition-all">
                            Get a Free Audit
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ServiceOverview;
