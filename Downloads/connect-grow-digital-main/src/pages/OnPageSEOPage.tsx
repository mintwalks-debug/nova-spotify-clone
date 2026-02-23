import { ArrowLeft, Check, FileSearch, Code, Gauge, FileText, Link2, Settings, ArrowRight, Zap } from "lucide-react";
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

const OnPageSEOPage = () => {
    // We define the type for the selected feature state
    const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

    const features = [
        {
            icon: FileSearch,
            title: "Keyword Research",
            description: "In-depth analysis to identify high-value keywords that drive targeted traffic to your website.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Why Keyword Research is the Compass of Digital Success</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Keyword research is arguably the most critical step in the SEO process because it acts as the foundation for your entire digital marketing strategy. It is not merely about finding words that people type into search engines; it is about understanding market demand, user behavior, and the psychology behind every search query. Without data-driven keyword research, you are essentially creating content in the dark, hoping the right people will stumble upon it.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Aligning with User Intent</strong>
                        The true power of keyword research lies in uncovering "User Intent." Does the user want to buy, learn, or compare? Targeting "best running shoes" (commercial intent) requires a completely different page structure than "how to tie running shoes" (informational intent). By aligning your content with the specific intent behind a keyword, you drastically increase the likelihood of satisfying the user's needs, which Google rewards with higher rankings.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">High ROI & Targeted Traffic</strong>
                        Immense traffic volume is vanity; targeted traffic is sanity and revenue. Effective research distinguishes between generic terms with low conversion rates and specific, "long-tail" keywords that signal a readiness to purchase. Ranking for these high-value terms often delivers a significantly higher Return on Investment (ROI) than broader terms, even if the search volume is lower.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Competitive Insight</strong>
                        Keyword research also provides a window into your competitors' strategies. By analyzing what they rank for, you can identify gaps in their content strategy—topic areas they have neglected or questions they haven't answered thoroughly—and capitalize on those opportunities to capture market share.
                    </div>
                </div>
            `
        },
        {
            icon: Code,
            title: "Technical SEO",
            description: "Optimize your site's technical foundation including site speed, mobile-friendliness, and crawlability.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Hidden Infrastructure: Why Technical SEO is Non-Negotiable</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Technical SEO is the backbone of your website. You can have the most compelling content and the most robust backlink profile, but if your technical house is not in order, search engines will struggle to access, read, and index your pages. Think of Technical SEO as the plumbing and wiring of a house; nobody notices it when it works perfectly, but if it breaks, the entire structure becomes uninhabitable.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Crawlability and Indexability</strong>
                        The primary goal of technical SEO is creating a clear path for search engine "spiders" to crawl your site. Issues like broken links (404s), improper redirects (redirect chains), or blocking resources via robots.txt can create dead ends. If a search engine can't find your page, it cannot rank it. Ensuring a clean XML sitemap and logical site architecture is paramount for visibility.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Security and Trust</strong>
                        In an era of increasing cyber threats, website security is a direct ranking factor. Migrating to HTTPS ensures that data passed between the user's browser and your server is encrypted. Google explicitly warns users about non-secure sites, which can devastate trust and immediately increase your bounce rate.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Mobile-First Indexing</strong>
                        With the majority of global web traffic now coming from mobile devices, Google has shifted to "Mobile-First Indexing." This means Google predominantly uses the mobile version of the content for indexing and ranking. Technical SEO ensures your responsive design communicates effectively with search engines, preventing issues where mobile users (and Google) see a broken or lesser version of your site.
                    </div>
                </div>
            `
        },
        {
            icon: Gauge,
            title: "Page Speed Optimization",
            description: "Lightning-fast load times that improve user experience and boost search rankings.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Speed Kills... The Competition: The Critical Role of Load Time</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    In the digital economy, speed is a currency. Page speed optimization is no longer just a "nice-to-have"—it is a critical performance metric that directly dictates user satisfaction, engagement, and conversion rates. Modern users have near-zero patience; studies show that a delay of just one second in page response can result in a 7% reduction in conversions.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Core Web Vitals & Ranking</strong>
                        Google has formalized the importance of speed with "Core Web Vitals"—a set of specific metrics that measure loading performance (LCP), interactivity (INP), and visual stability (CLS). These are confirmed ranking factors. Sites that fail to meet these thresholds are actively de-prioritized in search results because Google wants to avoid sending users to frustrating experiences.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Bounce Rate Reduction</strong>
                        There is a direct correlation between load time and bounce rate (the percentage of visitors who leave after viewing only one page). As page load time goes from 1s to 3s, the probability of bounce increases by 32%. If your site takes 5 seconds to load, you have likely lost half your potential audience before they even read your headline.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Efficiency and Sustainability</strong>
                        Beyond user experience, optimized code, compressed images, and efficient caching policies reduce the bandwidth required to serve your site. This not only lowers hosting costs but also ensures your site performs well for users on slower 3G/4G networks or older devices, broadening your accessible market.
                    </div>
                </div>
            `
        },
        {
            icon: FileText,
            title: "Content Optimization",
            description: "Strategic content enhancement with proper headings, meta tags, and keyword placement.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Content is King, but Context is Queen: The Art of Optimization</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Content optimization is the process of transforming raw text into a high-performance asset that communicates clearly to both humans and search algorithms. It bridges the gap between creative writing and technical retrieval. Simply writing "good content" isn't enough; search engines need specific signals to understand the topic, relevance, and depth of your material.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Semantic Relevance & E-E-A-T</strong>
                        Modern SEO has moved beyond "keyword stuffing" to Semantic Search. Google understands topics and entities. Content optimization involves covering a topic comprehensively—answering related questions and using semantically related terms. This signals Experience, Expertise, Authoritativeness, and Trustworthiness (E-E-A-T), which are the pillars of high-quality content assessment.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Structure and Readability</strong>
                        Massive walls of text repel users. Optimization involves structuring content with logical Heading tags (H1, H2, H3) that form a clear outline for search crawlers. It includes using bullet points, short paragraphs, and bold text to improve "skimmability." A user who can quickly find the answer they need is more likely to stay, reducing "pogo-sticking" (jumping back to search results), which is a strong negative ranking signal.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">The Meta Layer</strong>
                        Optimization extends to what users see *before* they click. Title tags and Meta descriptions act as your ad copy in the search results. A well-optimized title improves ranking, while a compelling meta description improves Click-Through Rate (CTR). Optimizing these elements is often the fastest way to get more traffic from existing rankings.
                    </div>
                </div>
            `
        },
        {
            icon: Link2,
            title: "Internal Linking",
            description: "Build a strong site architecture with strategic internal link structures.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The Nervous System of Your Website: Why Linking Matters</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Internal linking—the practice of linking one page of your website to another—is one of the most underrated yet powerful SEO strategies available. If your website is a body, internal links are the nervous system, transmitting signals (authority and context) to every part of the organism. It gives Google a map of your website's hierarchy and helps it understand which pages are arguably the most important.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Distributing Page Authority</strong>
                        Every website has pages that attract more backlinks and authority (usually the Homepage or high-quality blog posts). Internal linking allows you to funnel this "link juice" (PageRank) to other important pages that might be harder to rank, such as service or product pages. It democratizes authority across your domain, lifting the performance of the entire site.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">User Navigation and Session Duration</strong>
                        Strategic internal links guide users through a journey. By linking to relevant "Next Step" content or related articles, you keep users engaged with your brand longer. This increases "time on site" and "pages per session," both of which signal to Google that your website provides value and holds user attention.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Defining Content Architecture</strong>
                        Internal links allow you to create "Content Silos" or "Topic Clusters." By tightly linking pages related to a specific topic (e.g., all pages about "SEO Services"), you establish clear topical authority. This helps search engines understand exactly what your website is an expert in, making it easier to rank for broad, competitive terms within that niche.
                    </div>
                </div>
            `
        },
        {
            icon: Settings,
            title: "Schema Markup",
            description: "Implement structured data to help search engines understand your content better.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Speaking the Robot's Language: The Power of Structured Data</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Schema markup (Structured Data) is code that you put on your website to help search engines return more informative results for users. In a web of unstructured chaos (text and HTML), Schema provides explicit clues about the meaning of a page. It tells Google, "This string of numbers is a phone number," or "This text is a 4-star review."
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Dominate SERP Real Estate with Rich Snippets</strong>
                        The most visible benefit of Schema is "Rich Snippets." These are the eye-catching enhancements you see in search results: star ratings, product prices, event dates, or FAQs directly under the link. These visual differentiators make your listing pop out against competitors. Studies consistently show that Rich Snippets can increase Click-Through Rates (CTR) by 30% or more, even if your ranking position doesn't change.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Future-Proofing for AI and Voice Search</strong>
                        As search evolves toward AI-generated answers (like Google's SGE) and Voice Search ("Hey Google"), structured data becomes vital. Machines rely on structured inputs to confidently extract facts. By implementing Schema, you make your content machine-readable, increasing the chances of being cited as the source in AI answers or voice assistant responses.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Context Disambiguation</strong>
                        Schema clears up ambiguity. If your site talks about "Avatar," Schema tells search engines whether you mean the movie, the concept, or a user profile. This precise communication prevents your content from showing up for irrelevant queries, refining your traffic quality to users who are actually looking for what you offer.
                    </div>
                </div>
            `
        },
    ];

    const benefits = [
        "Higher search engine rankings",
        "Increased organic traffic",
        "Better user experience",
        "Improved conversion rates",
        "Long-term sustainable results",
        "Competitive advantage",
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20On-Page%20SEO%20services.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="On-Page SEO Services | Optimize for Top Ranks"
                description="Enhance your search visibility with expert on-page SEO. We optimize content, meta tags, and technical structure to drive organic traffic and higher ROI."
                canonical="/services/on-page-seo"
            />
            {/* Back Button */}
            <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Home
            </a>

            {/* Hero Section */}
            <div className="glass-card rounded-[2rem] p-8 md:p-12 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>

                <div className="relative z-10 max-w-3xl">
                    <span className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-4">
                        <Zap className="w-4 h-4" />
                        Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        On-Page <span className="text-gradient">SEO</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Optimize every element of your website for maximum search engine visibility. Our on-page SEO services ensure your content is perfectly structured to rank higher and convert better.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow group">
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
                            className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-primary/20 transition-all duration-300 group cursor-pointer relative overflow-hidden hover:shadow-lg hover:shadow-primary/10"
                        >
                            <feature.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                            <h3 className="font-bold text-white mb-2">{feature.title}</h3>
                            <p className="text-sm text-white/50 mb-4">{feature.description}</p>
                            <div className="text-xs font-semibold text-primary flex items-center gap-1 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity translate-y-0 md:translate-y-2 group-hover:translate-y-0 duration-300">
                                Click to learn why it's crucial <ArrowRight className="w-3 h-3" />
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
                                    <selectedFeature.icon className="w-6 h-6 text-primary" />
                                    {selectedFeature.title}
                                </>
                            )}
                        </DialogTitle>
                        {/* Description is visually hidden to satisfy screen readers but keep design clean */}
                        <DialogDescription className="sr-only">
                            Detailed explanation about the importance of {selectedFeature?.title}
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
                            className="bg-primary hover:bg-primary/90 text-white"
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
                            Why Choose Our <span className="text-gradient">On-Page SEO</span>?
                        </h2>
                        <p className="text-white/60 mb-8">
                            Our comprehensive on-page SEO strategy is designed to transform your website into a search engine magnet, driving qualified traffic and improving your online visibility.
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
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Ready to Rank Higher?</h3>
                        <p className="text-white/60 mb-6">
                            Let's discuss how our on-page SEO services can boost your search visibility.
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

export default OnPageSEOPage;
