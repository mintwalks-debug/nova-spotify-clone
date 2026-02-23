import { ArrowLeft, Check, ExternalLink, Users, FileText, TrendingUp, Award, Globe, ArrowRight, Zap } from "lucide-react";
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

const OffPageSEOPage = () => {
    const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

    const features = [
        {
            icon: ExternalLink,
            title: "Link Building",
            description: "Acquire high-quality backlinks from authoritative websites to boost your domain authority.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Currency of the Web: Why Link Building Reigns Supreme</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Link building remains the single most powerful signal to search engines that your website is a trusted authority. In the eyes of Google, a link from another website is a "vote of confidence." However, not all votes are equal. Our strategy focuses on ethical, high-quality acquisition that builds a fortress of authority around your brand, protecting you from algorithm updates and competitors alike.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Domain Authority & Trust</strong>
                        Think of Domain Authority (DA) as your website's credit score. High-quality backlinks from reputable sites (like news outlets through PR or industry leaders) drastically boost this score. The higher your authority, the easier it is to rank for competitive keywords. It's the difference between being a local whisper and a national broadcast.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Quality Over Quantity</strong>
                        Gone are the days of spamming directory links. A single link from a relevant, high-traffic site is worth more than 1,000 links from low-quality blogs. We focus on "Relevance" and "Traffic" metrics. A link from a site in your specific niche signals to Google that you are a leader <em>in that specific topic</em>, which is crucial for semantic search ranking.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Referral Traffic Benefits</strong>
                        Beyond SEO, good links bring humans, not just bots. A strategic link on a popular industry blog puts your brand directly in front of your target audience when they are already in "reading/researching" mode. This referral traffic often has a higher conversion rate than cold search traffic because the user arrives with a transferred sense of trust from the referring site.
                    </div>
                </div>
            `
        },
        {
            icon: Users,
            title: "Influencer Outreach",
            description: "Connect with industry influencers to amplify your brand's reach and credibility.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Leveraging Social Proof: The Power of Influencer Outreach</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Influencer outreach bridges the gap between traditional PR and modern SEO. By collaborating with key opinion leaders in your industry, you borrow their audience's trust. When an influencer shares your content or mentions your brand, they aren't just sending traffic; they are validating your existence to both users and search engine algorithms that track social signals and brand mentions.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Trust Transfer</strong>
                        People buy from people they trust. When an influencer endorses your content, that trust is transferred to your brand effectively and instantly. This "halo effect" improves user engagement metrics on your site (like time on page), which sends positive feedback loops to Google's ranking algorithms.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Access to New Audiences</strong>
                        SEO takes time, but influencers are instant. Outreach allows you to tap into established communities that you haven't captured yet. It is an excellent way to jumpstart traffic to a new piece of content or product launch while your organic rankings are still climbing.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Authentic Backlinks</strong>
                        Influencers who genuinely love your product often link to it naturally on their blogs or social profiles. These are the "Holy Grail" of SEO: organic, editorial links that money technically can't buy (but relationships can build). Search engines highly value these unforced citations.
                    </div>
                </div>
            `
        },
        {
            icon: FileText,
            title: "Content Marketing",
            description: "Create shareable content that naturally attracts backlinks and social shares.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Content as a Magnet: Analyzing the "Link Bait" Strategy</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Off-page content marketing isn't just about guest posting; it's about creating assets on your own site so valuable that others <em>have</em> to link to them. This is often called "Link Bait." Whether it's original research, a free tool, or a definitive guide, high-value content earns links while you sleep, creating a passive engine for authority growth.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Viral Potential</strong>
                        Great content travels. Infographics, controversial opinion pieces, and data studies have high viral potential on social media. While social shares aren't a <em>direct</em> ranking factor, the massive visibility often leads to bloggers and journalists seeing your content and linking to it from their websites, which <em>is</em> a ranking factor.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Establishing Thought Leadership</strong>
                        Consistently publishing high-tier content positions your brand as a teacher, not just a seller. When other sites cite your articles as a reference, you become a "source of truth." Google's E-E-A-T guidelines explicitly reward this kind of authoritative standing.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">The Flywheel Effect</strong>
                        Content marketing creates a positive feedback loop. Better content gets more links. More links lead to higher rankings. Higher rankings bring more visitors, some of whom will link to you again. Once this flywheel starts spinning, your SEO growth becomes exponential rather than linear.
                    </div>
                </div>
            `
        },
        {
            icon: TrendingUp,
            title: "Brand Signals",
            description: "Build brand mentions and citations across the web to establish authority.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Beyond the Link: The Rising Importance of Brand Signals</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Search engines have evolved to understand "Entities." They know that <em>Nike</em> is a brand, not just a keyword. Brand signals—mentions of your company name, even without a hyperlink—are becoming a crucial ranking factor. Google looks at the volume and sentiment of these mentions to determine if you are a real, notable business or just a generic affiliate site.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">"Implied" Links</strong>
                        A mention of your brand in a New York Times article is valuable even if it's not clickable. Google's patent filings suggest they treat these "implied links" as validation. A consistent footprint of brand mentions across the web tells search engines you are part of the cultural conversation in your niche.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Branded Search Volume</strong>
                        One of the strongest signals of authority is when people search for your brand specifically (e.g., "Orbyza SEO services" instead of just "SEO services"). Off-page efforts that build brand awareness increase this "Branded Search Volume," which is a confirmed correlate with higher rankings for non-branded terms.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Trust & Legitimacy</strong>
                        Spam sites don't have people talking about them on forums, Reddit, specialized communities, or news sites. A diverse profile of brand mentions is a "Legitimacy Check" that protects your site from being flagged as low-quality or spam by automated filters.
                    </div>
                </div>
            `
        },
        {
            icon: Award,
            title: "Local Citations",
            description: "Ensure consistent NAP information across directories and local listings.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Putting You on the Map: The Mechanics of Local Authority</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    For businesses serving a specific geographic area, Local Citations are the bedrock of visibility. A citation is any mention of your Name, Address, and Phone Number (NAP) on the web. Consistency here is key; if your address is different on Yelp versus YellowPages, Google loses trust in your data and may hide you in Local Pack results.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">The Local Pack Dominance</strong>
                        Local SEO is often a "winner-take-all" game. The "Map Pack" (the top 3 map results) gets the lion's share of clicks for local queries. Citations from authoritative local directories (like the Chamber of Commerce or local news) are a primary signal Google uses to determine who belongs in those top 3 spots.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">NAP Consistency</strong>
                        Think of NAP consistency as data hygiene. Inconsistent data confuses search bots. Are you located at "123 Main St" or "123 Main Street, Suite 1"? We audit and align your details across the entire ecosystem—Google Business Profile, Bing Places, Apple Maps, and hundreds of directories—to ensure a unified signal.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Trust Signals</strong>
                        Being listed in reputable industry directories (like Clutch for agencies or TripAdvisor for travel) validates your business legitimacy. It proves you are an active, operating entity, which helps prevent suspension of your Google Business Profile and builds consumer trust before they even visit your website.
                    </div>
                </div>
            `
        },
        {
            icon: Globe,
            title: "PR & Media Coverage",
            description: "Get featured in news outlets and industry publications for maximum exposure.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The VIP Pass: Digital PR for Maximum Authority</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Digital PR is link building on steroids. Instead of asking for links, you earn coverage. By positioning your brand as an expert source for journalists, you can secure features in high-tier publications (Forbes, TechCrunch, local news). These backlinks carry significantly more weight (PageRank) than almost any other type of link.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">High Authority Links</strong>
                        A link from a site with DR (Domain Rating) 90+ can do more for your rankings than 100 links from small blogs. These "seed sites" are highly trusted by Google. A connection from them to you essentially tells Google, "This website is important because we say it is."
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Reputation Management</strong>
                        PR isn't just about offense; it's about defense. Having positive news stories ranking for your brand name pushes down negative reviews or competitor comparisons. It allows you to control the narrative of your brand in search results (SERPs).
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Expert Positioning</strong>
                        Being quoted in the media cements your status as an industry leader. It's the ultimate social proof. Users are far more likely to convert when they see "As featured in [Major Publication]" on your landing page. It short-circuits the skepticism that creates friction in the sales process.
                    </div>
                </div>
            `
        },
    ];

    const benefits = [
        "Increased domain authority",
        "Higher search rankings",
        "More referral traffic",
        "Enhanced brand credibility",
        "Sustainable link profile",
        "Competitive edge",
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20Off-Page%20SEO%20services.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="Off-Page SEO & Backlink Building Strategies"
                description="Build high-authority backlinks and establish brand dominance with our premium off-page SEO services. Focus on quality link building for sustainable growth."
                keywords="off-page seo, link building, backlink strategy, digital pr, domain authority"
                canonical="/services/off-page-seo"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8 relative overflow-hidden">
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-secondary font-bold text-xs uppercase tracking-widest mb-4">
                        <Zap className="w-4 h-4" />
                        Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        Off-Page <span className="text-gradient">SEO</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Strengthen your domain authority with our proven off-page strategies. We build high-quality backlinks and brand signals that drive sustainable results.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-secondary hover:bg-secondary/90 text-black rounded-xl px-8 py-6 text-lg font-semibold shadow-glow-green group">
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
                    What's <span className="text-gradient">Included</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            onClick={() => setSelectedFeature(feature)}
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-secondary/20 transition-all duration-300 group cursor-pointer relative overflow-hidden hover:shadow-lg hover:shadow-secondary/10"
                        >
                            <feature.icon className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-white/50 mb-4">{feature.description}</p>
                            <div className="text-xs font-semibold text-secondary flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 md:translate-y-2 group-hover:translate-y-0 duration-300">
                                Click to learn more <ArrowRight className="w-3 h-3" />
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
                                    <selectedFeature.icon className="w-6 h-6 text-secondary" />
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
                            className="bg-secondary hover:bg-secondary/90 text-black font-semibold"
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
                            Why Choose Our <span className="text-gradient">Off-Page SEO</span>?
                        </h2>
                        <p className="text-white/60 mb-8">
                            Our off-page SEO strategies focus on building your website's authority through ethical, white-hat techniques that deliver long-lasting results.
                        </p>
                        <ul className="space-y-4">
                            {benefits.map((benefit) => (
                                <li key={benefit} className="flex items-center gap-3">
                                    <div className="w-6 h-6 rounded-full bg-secondary/20 flex items-center justify-center">
                                        <Check className="w-4 h-4 text-secondary" />
                                    </div>
                                    <span className="text-white/80">{benefit}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-secondary/20 to-primary/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Build Your Authority</h3>
                        <p className="text-white/60 mb-6">
                            Let's discuss how our off-page SEO services can strengthen your online presence.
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

export default OffPageSEOPage;
