import { ArrowLeft, Check, PenTool, BookOpen, Search, BarChart, Zap, ArrowRight, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useState } from "react";

const ContentMarketingPage = () => {
    const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

    const features = [
        {
            icon: PenTool,
            title: "Blog Writing",
            description: "High-quality, SEO-optimized blog posts that engage readers and drive organic traffic.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Engine of Organic Growth</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Blogging is not just about writing; it's about answering your customers' questions before they even ask them. Our blog writing service focuses on creating value-driven content that establishes your brand as an industry thought leader.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">SEO Alignment</strong>
                        Every post is crafted around specific keywords and search intent. We don't just write for humans; we write for algorithms too, ensuring your content ranks high and pulls in qualified leads.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Consistency is Key</strong>
                        Regular posting signals to search engines that your site is active and relevant. We maintain a consistent editorial calendar, keeping your audience engaged and returning for more.
                    </div>
                </div>
            `
        },
        {
            icon: BookOpen,
            title: "Ebooks & Whitepapers",
            description: "In-depth resources that generate leads and establish authority in your industry.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Lead Magnets that Convert</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    When you need to capture emails and nurture leads, short blog posts aren't enough. Ebooks and Whitepapers offer deep dives into complex topics, providing immense value in exchange for contact information.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Authority Building</strong>
                        Publishing a comprehensive whitepaper demonstrates deep expertise. It builds trust with B2B decision-makers who are looking for serious partners, not just service providers.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Evergreen Assets</strong>
                        Unlike social media posts that disappear in hours, a good ebook can generate leads for years. It's an investment in a long-term asset for your marketing funnel.
                    </div>
                </div>
            `
        },
        {
            icon: Search,
            title: "SEO Copywriting",
            description: "Persuasive website copy optimized for search engines and conversion.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Words successfully Selling</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Your website copy needs to do two things: rank in Google and convince visitors to buy. SEO copywriting is the art of balancing keyword density with persuasive sales psychology.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Conversion Focused</strong>
                        Traffic is useless if it doesn't convert. We use psychological triggers and clear Calls to Action (CTAs) to guide visitors toward making a purchase or booking a call.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Brand Voice</strong>
                        We adapt to your unique brand voice. Whether you are professional and corporate or fun and quirky, your copy will sound authentically like *you*.
                    </div>
                </div>
            `
        },
        {
            icon: Target,
            title: "Content Strategy",
            description: "Data-driven roadmaps to guide your content creation and distribution efforts.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Don't Guess, Strategize</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Random acts of content rarely work. Our content strategy service builds a comprehensive roadmap based on market research, competitor analysis, and your business goals.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Audience Personas</strong>
                        We define exactly who we are talking to. Understanding your audience's pain points, desires, and behaviors allows us to create content that resonates deeply.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Gap Analysis</strong>
                        We find what your competitors are missing. By identifying content gaps in your niche, we can help you capture traffic that others are ignoring.
                    </div>
                </div>
            `
        },
        {
            icon: BarChart,
            title: "Content Optimization",
            description: "Revamping existing content to improve performance and search rankings.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">New Life for Old Content</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    You probably have content on your site right now that is *almost* ranking. Content optimization involves updating old posts with fresh data, better keywords, and improved structure to boost them to Page 1.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Historical Optimization</strong>
                        It's often easier to improve an existing post than to write a new one from scratch. We analyze your underperforming assets and turn them into traffic drivers.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">User Experience</strong>
                        We improve readability, add visuals, and structure content for "skimmers," increasing time-on-page and reducing bounce rates.
                    </div>
                </div>
            `
        },
        {
            icon: Zap,
            title: "Email Newsletters",
            description: "Engaging newsletters that nurture leads and keep your audience coming back.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Direct Access to Your Audience</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Email marketing remains one of the highest ROI channels. Our newsletters aren't just updates; they are value-packed communications that build a relationship with your subscribers.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Nurture Sequences</strong>
                        We build automated email flows that welcome new subscribers, educate them about your product, and gently guide them toward a purchase.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Retention</strong>
                        It's cheaper to keep an existing customer than find a new one. Regular newsletters keep your brand top-of-mind, encouraging repeat business and referrals.
                    </div>
                </div>
            `
        }
    ];

    const benefits = [
        "Establish brand authority",
        "Improve SEO rankings",
        "Generate qualified leads",
        "Nurture customer relationships",
        "Boost conversion rates",
        "Build long-term assets"
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20Content%20Marketing%20services.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="Content Marketing Services | SEO Content Writing"
                description="Fuel growth with expert SEO content writing and website content services. Our content creation service helps build authority and drive organic results."
                keywords="content marketing, SEO content writing, website content, content creation service, blog writing, copywriting"
                canonical="/services/content-marketing"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-purple-400 font-bold text-xs uppercase tracking-widest mb-4">
                        <PenTool className="w-4 h-4" />
                        Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        Content <span className="text-gradient">Marketing</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Fuel your growth with compelling content. We create data-driven strategies and high-quality content that engages your audience and drives real business results.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow-purple group">
                                Get Started
                                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </a>
                        <a href="/contact">
                            <Button variant="outline" className="rounded-xl px-8 py-6 text-lg font-semibold bg-white/5 border-white/10 hover:bg-white/10 text-white">
                                Contact Us
                            </Button>
                        </a>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-8">
                    Our <span className="text-gradient">Solutions</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedFeature(feature)}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-purple-500/20 transition-all duration-300 group cursor-pointer relative overflow-hidden hover:shadow-lg hover:shadow-purple-500/10"
                        >
                            <feature.icon className="w-10 h-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-white/50 mb-4">{feature.description}</p>
                            <div className="text-xs font-semibold text-purple-400 flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 md:translate-y-2 group-hover:translate-y-0 duration-300">
                                Learn more <ArrowRight className="w-3 h-3" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Detailed Content Dialog */}
            <Dialog open={!!selectedFeature} onOpenChange={(open) => !open && setSelectedFeature(null)}>
                <DialogContent className="glass-card border-white/10 text-white max-w-2xl max-h-[85vh] p-0 overflow-hidden flex flex-col">
                    <DialogHeader className="p-6 pb-2 border-b border-white/10 bg-white/5 shrink-0">
                        <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                            {selectedFeature && (
                                <>
                                    <selectedFeature.icon className="w-6 h-6 text-purple-400" />
                                    {selectedFeature.title}
                                </>
                            )}
                        </DialogTitle>
                        <DialogDescription className="sr-only">
                            Detailed explanation about {selectedFeature?.title}
                        </DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-grow p-6">
                        {selectedFeature && (
                            <div
                                className="prose prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: selectedFeature.detailedContent }}
                            />
                        )}
                    </ScrollArea>

                    <div className="p-6 pt-4 border-t border-white/10 bg-white/5 flex justify-end gap-3 shrink-0">
                        <Button
                            variant="default"
                            className="bg-purple-600 hover:bg-purple-700 text-white"
                            onClick={() => setSelectedFeature(null)}
                        >
                            Close
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Benefits Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
                            Why Choose Our <span className="text-gradient">Content Marketing</span>?
                        </h2>
                        <p className="text-white/60 mb-8">
                            We don't just create content; we create assets that work for your business 24/7.
                        </p>
                        <ul className="space-y-4">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-purple-400" />
                                    </div>
                                    <span className="text-white/80">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Start Your Content Journey</h3>
                        <p className="text-white/60 mb-6">
                            Let's build a content strategy that drives growth.
                        </p>
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                            <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-xl">
                                Chat on WhatsApp
                            </Button>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContentMarketingPage;
