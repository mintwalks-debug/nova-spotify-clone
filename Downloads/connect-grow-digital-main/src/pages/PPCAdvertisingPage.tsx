import { ArrowLeft, Check, MousePointerClick, Target, TrendingUp, DollarSign, Search, BarChart3, ArrowRight, Zap } from "lucide-react";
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

const PPCAdvertisingPage = () => {
    const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

    const features = [
        {
            icon: Search,
            title: "Google Ads (Search)",
            description: "Capture high-intent traffic by appearing at the top of Google search results.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Capture Demand Instantly</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Google Search Ads allow you to skip the line and appear directly in front of customers who are actively searching for your products or services right now. It is bottom-of-funnel marketing at its finest.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Intent-Based Targeting</strong>
                        We target specific keywords that signal a readiness to buy. If someone searches "emergency plumber near me," they aren't browsing; they need a solution immediately. We make sure you are the first solution they see.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Quality Score Optimization</strong>
                        We don't just bid higher; we optimize your ads and landing pages to improve your Quality Score. This lowers your Cost Per Click (CPC) while getting you better ad placements.
                    </div>
                </div>
            `
        },
        {
            icon: MousePointerClick,
            title: "Display Advertising",
            description: "Build brand awareness with visual ads across millions of websites and apps.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Stay Top-of-Mind Everywhere</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    The Google Display Network (GDN) reaches 90% of internet users worldwide. Display ads are perfect for building brand awareness and retargeting users who have visited your site but haven't converted yet.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Visual Impact</strong>
                        Unlike text-based search ads, display ads allow us to use compelling imagery and design to grab attention on news sites, blogs, and YouTube.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Contextual Targeting</strong>
                        We place your ads on websites that are relevant to your industry, ensuring you are seen by people who are already interested in your niche.
                    </div>
                </div>
            `
        },
        {
            icon: Target,
            title: "Remarketing Campaigns",
            description: "Re-engage visitors who left your site without purchasing, increasing conversion rates.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Second Chance for Sales</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    96% of visitors leave a website without taking action. Remarketing brings them back. By showing targeted ads to past visitors as they browse other sites or social media, we keep your brand top-of-mind.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Reduced Cost Per Acquisition</strong>
                        Retargeting clicks are often cheaper and convert at a much higher rate because the user is already familiar with your brand.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Dynamic Retargeting</strong>
                        For e-commerce, we can show the exact products a user viewed but didn't buy, acting as a personalized reminder to complete the purchase.
                    </div>
                </div>
            `
        },
        {
            icon: TrendingUp,
            title: "Social Media Ads",
            description: "Targeted campaigns on Facebook, Instagram, LinkedIn, and more.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Precision Targeting on Social Platforms</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Social ad platforms offer the most detailed demographic and interest-based targeting available. We can zero in on your ideal customer based on their job title, interests, behaviors, and life events.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Facebook & Instagram</strong>
                        Ideal for B2C brands. We use visually striking creatives to interrupt the scroll and drive traffic to your store or landing page.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">LinkedIn Ads</strong>
                        The gold standard for B2B. We put your message directly in front of decision-makers and C-suite executives in your target industries.
                    </div>
                </div>
            `
        },
        {
            icon: DollarSign,
            title: "Shopping Ads",
            description: "Showcase your products directly in search results with image and price.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Visual Shopping Window on Google</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    For e-commerce stores, Google Shopping Ads are essential. They display your product photo, price, and store name right at the top of the search results, allowing users to window-shop before they even click.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">High Intent</strong>
                        Users who click on shopping ads have high purchase intent because they have already seen the product and the price.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Feed Optimization</strong>
                        We optimize your product data feed to ensure your products show up for the right search queries and stand out against competitors.
                    </div>
                </div>
            `
        },
        {
            icon: BarChart3,
            title: "A/B Testing & Analytics",
            description: "Continuous optimization of ad copy, visuals, and landing pages for maximum ROI.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Data-Driven Perfection</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    PPC isn't a "set it and forget it" strategy. We constantly test different headlines, images, and landing page layouts to scientifically determine what brings the best results.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Conversion Rate Optimization (CRO)</strong>
                        Driving traffic is half the battle; the other half is converting it. We continually refine your landing pages to ensure that paid clicks turn into paying customers.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Transparent Reporting</strong>
                        You will never have to guess where your budget is going. We provide clear, detailed reports showing exactly how much revenue every ad dollar is generating.
                    </div>
                </div>
            `
        }
    ];

    const benefits = [
        "Immediate traffic boost",
        "Precise audience targeting",
        "Measurable ROI",
        "Brand visibility",
        "Control over budget",
        "Fast results"
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20PPC%20Advertising%20services.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="PPC Advertising & Google Ads Management Service"
                description="Maximize ROI with premium Google Ads management and PPC campaign management. Our paid advertising services deliver high-quality leads and instant results."
                keywords="ppc management, google ads, shopping ads, remarketing, advertising agency"
                canonical="/services/ppc-advertising"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-widest mb-4">
                        <Zap className="w-4 h-4" />
                        Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        PPC <span className="text-gradient">Advertising</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Maximize your ROI with targeted Pay-Per-Click campaigns. We manage your ad spend efficiently to deliver high-quality leads and sales instantly.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow-blue group">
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
                    Our <span className="text-gradient">Strategies</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedFeature(feature)}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-blue-500/20 transition-all duration-300 group cursor-pointer relative overflow-hidden hover:shadow-lg hover:shadow-blue-500/10"
                        >
                            <feature.icon className="w-10 h-10 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-white/50 mb-4">{feature.description}</p>
                            <div className="text-xs font-semibold text-blue-400 flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 md:translate-y-2 group-hover:translate-y-0 duration-300">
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
                                    <selectedFeature.icon className="w-6 h-6 text-blue-400" />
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
                            className="bg-blue-600 hover:bg-blue-700 text-white"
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
                            Why Choose Our <span className="text-gradient">PPC Management</span>?
                        </h2>
                        <p className="text-white/60 mb-8">
                            We treat your ad budget like our own. Our focus is purely on profitability and growth.
                        </p>
                        <ul className="space-y-4">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-blue-400" />
                                    </div>
                                    <span className="text-white/80">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Ready to Scale?</h3>
                        <p className="text-white/60 mb-6">
                            Stop wasting budget on clicks that don't convert.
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

export default PPCAdvertisingPage;
