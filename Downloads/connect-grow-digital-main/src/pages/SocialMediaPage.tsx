import { ArrowLeft, Check, Camera, Facebook, Instagram, Linkedin, MessageCircle, Send, Twitter, Zap, ArrowRight } from "lucide-react";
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

const SocialMediaPage = () => {
    // State for the interactive modal
    const [selectedFeature, setSelectedFeature] = useState<typeof platforms[0] | null>(null);

    const platforms = [
        {
            icon: Facebook,
            name: "Facebook Marketing",
            description: "Engage with billions of users through targeted ads and community management.",
            color: "text-blue-500",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Why Facebook Remains the Titan of Traffic</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    With over 2.9 billion monthly active users, Facebook is not just a social network; it is the internet's largest database of consumer behavior. Marketing here isn't optional for most businesses—it's foundational. The platform's true power lies not just in its scale, but in its unparalleled targeting capabilities.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Precision Targeting</strong>
                        Facebook's advertising algorithm is arguably the most sophisticated in history. It allows you to target users not just by age or location, but by life events (got engaged, moved house), interests, and behaviors. This ensures your ad spend is focused laser-tight on people genuinely likely to buy, maximizing Return on Ad Spend (ROAS).
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Full-Funnel capability</strong>
                        From building brand awareness with video ads to driving direct sales with dynamic product catalogs, Facebook covers the entire customer journey. Its retargeting pixel allows you to "follow" visitors who left your site without buying, reminding them of your product and drastically increasing conversion recovery rates.
                    </div>
                </div>
            `
        },
        {
            icon: Instagram,
            name: "Instagram Marketing",
            description: "Visual storytelling that connects with your audience and drives engagement.",
            color: "text-pink-500",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Visual Storefront: Capturing Hearts and Wallets</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Instagram has evolved from a photo-sharing app into a global commerce engine. It is where brands are built visually. In a world of shrinking attention spans, Instagram's format forces you to communicate value instantly through imagery and video. It is the primary discovery engine for younger generations (Gen Z and Millennials).
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">High Engagement Rates</strong>
                        Visual content processes 60,000 times faster in the brain than text. Instagram typically sees engagement rates (likes, comments, shares) far higher than Twitter or Facebook. Building a community here creates a loyal fan base that actively interacts with your brand narrative rather than just passively consuming it.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Influencer & Creator Economy</strong>
                        Instagram is the home of influencer marketing. Partnering with creators allows you to bypass ad-blindness. When a trusted figure showcases your product in their daily life (via Stories or Reels), it feels like a recommendation from a friend, not a corporate interruption, leading to higher trust and conversion.
                    </div>
                </div>
            `
        },
        {
            icon: MessageCircle,
            name: "Reddit Marketing",
            description: "Tap into niche communities and build authentic brand conversations.",
            color: "text-orange-500",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Front Page of the Internet: Winning on Clarity and Trust</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Reddit is unique. It is a network of communities (Subreddits) organized around limitless interests, from skincare addiction to mechanical keyboards. Marketing here requires a shift from "broadcasting" to "participating." It is high risk, but extremely high reward for brands willing to be transparent.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Hyper-Niche Targeting</strong>
                        There is no need to guess interest; users self-select into highly specific groups. If you sell specialized coding gear, advertising directly in r/programming puts you in front of your exact audience without wasted impressions. The intent in these communities is often research-heavy, meaning users are actively looking for solutions.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Authenticity Wins</strong>
                        Redditors hate blatant advertising but love genuine value. Brands that engage in "AMA" (Ask Me Anything) sessions or provide helpful, non-salesy advice can achieve cult-like status. Success on Reddit signals to the entire internet that your brand is confident, transparent, and consumer-friendly.
                    </div>
                </div>
            `
        },
        {
            icon: Camera,
            name: "Snapchat Marketing",
            description: "Reach younger demographics with creative, ephemeral content.",
            color: "text-yellow-400",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Capturing the Now: Why Ephemeral Content Resonates</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Snapchat dominates the 13-24 demographic. If your brand targets Gen Z, you cannot ignore this platform. It pioneered the "Stories" format and Augmented Reality (AR) lenses. Marketing on Snapchat feels raw, real, and urgent because the content disappears. This Fear Of Missing Out (FOMO) drives immediate attention.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Undivided Attention</strong>
                        Snapchat ads are full-screen and vertical. When a user is viewing your Story ad, there are no distractions—no sidebar, no news feed clutter. You have 100% of the screen share, which is increasingly rare on mobile devices.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Augmented Reality (AR)</strong>
                        Snapchat is the leader in AR advertising. Creating a branded lens (filter) allows users to virtually "try on" your product or interact with your brand character. This isn't just an ad; it's an experience. Users often share these snaps with friends, turning your ad into a viral, user-generated endorsement.
                    </div>
                </div>
            `
        },
        {
            icon: Send,
            name: "WhatsApp Business",
            description: "Direct customer communication and support through messaging.",
            color: "text-emerald-500",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Direct Line: Personalizing the Brand Experience</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    WhatsApp is the world's most popular messaging app. Shifting marketing to WhatsApp is about moving from "public feed" to "private inbox." It offers an intimate, one-on-one connection that email typically cannot match. Open rates on WhatsApp messages often exceed 90%, compared to ~20% for email.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Instant Customer Service</strong>
                        In the age of instant gratification, waiting 24 hours for an email reply is unacceptable. WhatsApp allows real-time support, order updates, and quick FAQs. This dramatically reduces friction in the buying process and builds massive customer loyalty.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Conversational Commerce</strong>
                        Entire sales can now happen within a chat thread. By using catalogs and automated replies, you can guide a customer from "just looking" to "purchase" without them ever leaving the app they use to talk to their friends. It makes commerce feel as natural as a conversation.
                    </div>
                </div>
            `
        },
        {
            icon: Linkedin,
            name: "LinkedIn Marketing",
            description: "B2B lead generation and professional brand positioning.",
            color: "text-blue-400",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Professional Network: Where Decisions are Made</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    For B2B companies, LinkedIn is the gold standard. It is the only platform where users update their profiles with accurate job titles, company names, and seniority levels. This allows you to target "Decision Makers" specifically, bypassing gatekeepers and putting your solution directly in front of the person who signs the check.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Thought Leadership</strong>
                        LinkedIn rewards content that educates. Publishing whitepapers, industry insights, and case studies positions your brand as an expert. When a company is looking for a vendor, they want a partner who understands their industry. LinkedIn is where you prove that expertise.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">High-Value Leads</strong>
                        Leads generated from LinkedIn convert at a 3x higher rate than other major ad platforms for B2B. While the Cost Per Click (CPC) is higher, the quality is superior. You aren't paying for random clicks; you are paying to get on the radar of a VPs or C-Suite executive.
                    </div>
                </div>
            `
        },
    ];

    const services = [
        "Social media strategy development",
        "Content creation & curation",
        "Community management",
        "Paid social advertising",
        "Influencer partnerships",
        "Analytics & reporting",
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20Social%20Media%20Marketing%20services.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="Social Media Marketing Agency | SMM Services"
                description="Scale your brand with expert Instagram and Facebook marketing services. Our social media management service drives engagement and ROI for your business."
                keywords="smm services, facebook ads, instagram marketing, linkedin lead gen"
                canonical="/services/social-media"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 rounded-full blur-[100px]"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-pink-500 font-bold text-xs uppercase tracking-widest mb-4">
                        <Zap className="w-4 h-4" />
                        Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        Social Media <span className="text-gradient">Marketing</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Strategic social media marketing that grows your audience, builds brand loyalty, and drives conversions across all major platforms.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow group">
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

            {/* Platforms Grid */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8">
                <h2 className="text-2xl md:text-3xl font-black text-white mb-8">
                    Platforms We <span className="text-gradient">Cover</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {platforms.map((platform, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedFeature(platform)}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden hover:shadow-lg hover:shadow-primary/10"
                        >
                            <platform.icon className={`w-10 h-10 ${platform.color} mb-4 group-hover:scale-110 transition-transform`} />
                            <h3 className="font-bold text-white mb-2">{platform.name}</h3>
                            <p className="text-sm text-white/50 mb-4">{platform.description}</p>
                            <div className={`text-xs font-semibold ${platform.color} flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 md:translate-y-2 group-hover:translate-y-0 duration-300`}>
                                Click for insights <ArrowRight className="w-3 h-3" />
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
                                    <selectedFeature.icon className={`w-6 h-6 ${selectedFeature.color}`} />
                                    {selectedFeature.name}
                                </>
                            )}
                        </DialogTitle>
                        <DialogDescription className="sr-only">
                            Strategic importance of {selectedFeature?.name}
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
                            className="bg-white/10 hover:bg-white/20 text-white border border-white/10"
                            onClick={() => setSelectedFeature(null)}
                        >
                            Close
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Services Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
                            Our <span className="text-gradient">Services</span>
                        </h2>
                        <p className="text-white/60 mb-8">
                            From strategy to execution, we handle every aspect of your social media presence to ensure consistent growth and engagement.
                        </p>
                        <ul className="space-y-4">
                            {services.map((service) => (
                                <li key={service} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-pink-500/20 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-pink-500" />
                                    </div>
                                    <span className="text-white/80">{service}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Grow Your Social Presence</h3>
                        <p className="text-white/60 mb-6">
                            Ready to transform your social media? Let's create a strategy that works for your brand.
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

export default SocialMediaPage;
