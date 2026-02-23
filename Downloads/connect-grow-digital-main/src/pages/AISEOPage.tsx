import { ArrowLeft, Check, Bot, Brain, Sparkles, Cpu, Layers, MessageSquare, ArrowRight, Zap, Database, Network } from "lucide-react";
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

const AISEOPage = () => {
    // We define the type for the selected feature state
    const [selectedFeature, setSelectedFeature] = useState<typeof features[0] | null>(null);

    const features = [
        {
            icon: Bot,
            title: "Generative Engine Optimization (GEO)",
            description: "Optimize your content to be cited by AI models like ChatGPT, Gemini, and Perplexity.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Ranking in the Age of AI Answers</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Generative Engine Optimization (GEO) is the new frontier of search. Unlike traditional SEO which targets blue links, GEO targets the "AI Overview" or direct answer provided by Large Language Models (LLMs). When a user asks ChatGPT or Google Gemini a question, your goal is to be the primary source cited in the answer.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Citation Optimization</strong>
                        LLMs prioritize content that is authoritative, data-backed, and clearly structured. We optimize your content to maximize "citation potential" by structuring direct answers to common questions ("What is...", "How to..."), using statistical data that AI models crave, and ensuring your brand entity is clearly defined in the Knowledge Graph.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Fluency and Perplexity</strong>
                        AI models favor content that is easy to process yet high in information density. We analyze your content's "perplexity" and "burstiness" to ensure it aligns with how LLMs process information. This involves stripping away fluff and focusing on high-value, expert-led insights that an AI can easily summarize and attribute to you.
                    </div>
                </div>
            `
        },
        {
            icon: Network,
            title: "Knowledge Graph Construction",
            description: "Establish your brand as a recognized Entity in Google's Knowledge Graph.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Becoming a Known Entity</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Modern search engines don't just index strings of text; they map "Entities" (People, Places, Things, Concepts). If Google doesn't understand *who* you are, you won't rank for competitive terms. Knowledge Graph Construction is the process of explicitly defining your brand's identity, relationships, and authority in a way machines understand.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Entity Association</strong>
                        We use advanced Schema markup and "SameAs" properties to link your website to your social profiles, Crunchbase, Wikipedia (if applicable), and industry directories. This creates a "concensus" about your brand across the web, making it harder for competitors to spoof your authority.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Topical Authority</strong>
                        By connecting your brand entity to specific niche topics in the Knowledge Graph, we signal to Google that you are a subject matter expert. This is critical for E-E-A-T (Experience, Expertise, Authoritativeness, Trustworthiness). When you are a known entity for "AI Software," you rank faster for all related terms.
                    </div>
                </div>
            `
        },
        {
            icon: MessageSquare,
            title: "Answer Engine Optimization (AEO)",
            description: "Structure your content to directly answer user queries for Voice and Chat search.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">The End of the Ten Blue Links</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Gartner predicts a 25% drop in traditional search volume by 2026 as users shift to Chatbots and Voice Assistants. Answer Engine Optimization (AEO) focuses on capturing these "Zero-Click" searches. Users want the answer *now*, without visiting a website.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Q&A Formatting</strong>
                        We restructure your content into clear Question & Answer formats that mimic natural language conversation. This makes it incredibly easy for an AI to grab your paragraph and read it aloud to a user asking, "Hey Siri, what is the best..."
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Brand Visibility in Zero-Click</strong>
                        Even if a user gets the answer directly from the AI, we ensure your brand name is attached. "According to Orbyza..." becomes the new #1 ranking. We focus on brand mentions and "share of voice" within AI responses, ensuring you remain top-of-mind even when traffic doesn't click through immediately.
                    </div>
                </div>
            `
        },
        {
            icon: Database,
            title: "Programmatic SEO",
            description: "Scale your reach with thousands of AI-generated, high-value landing pages.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Scale at the Speed of AI</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Programmatic SEO involves using code and data to generate thousands of landing pages targeting specific long-tail keywords (e.g., "Best CRM for Dentists," "Best CRM for Lawyers," "Best CRM for Plumbers"). With AI, we can now generate unique, high-quality content for each of these pages at scale.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Data-Driven Page Generation</strong>
                        We build datasets of your target variables (locations, industries, use cases) and use templates to generate thousands of pages. Unlike the "spammy" programmatic SEO of the past, we use LLMs to inject unique insights, statistics, and variations into every page, preventing duplicate content penalties.
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Capture Long-Tail Demand</strong>
                        This strategy allows you to capture the "Long Tail" of search demand—the 70% of searches that are highly specific and high-intent but low volume individually. Aggregated together, these pages can drive massive traffic growth.
                    </div>
                </div>
            `
        },
        {
            icon: Brain,
            title: "Agentic Marketing Readiness",
            description: "Prepare your brand to be discovered and purchased by autonomous AI Agents.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Selling to Machines</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    The next wave of commerce isn't humans buying things; it's AI Agents buying things for humans. "Siri, book me a flight." "Alexa, order more detergent." If your products and services aren't machine-readable, you are invisible to these agents.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">API-First Content</strong>
                        We help structure your product data and inventory availability via APIs and structured feeds that AI agents can query. This is "API-First Marketing."
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Schema for Actions</strong>
                        Using advanced Schema.org types like "BuyAction" or "ReserveAction," we signal to agents that your service is transactional. We optimize your digital footprint so that when an agent looks for a solution, successful execution on your site is guaranteed.
                    </div>
                </div>
            `
        },
        {
            icon: Sparkles,
            title: "Predictive Content Strategy",
            description: "Use AI to predict trends and write content before the competition even knows about them.",
            detailedContent: `
                <h3 class="text-xl font-bold text-white mb-4">Be First, Not Second</h3>
                <p class="mb-4 text-white/80 leading-relaxed">
                    Traditional keyword research looks at historical data (what people searched for last month). Predictive AI looks at forward-facing signals to guess what people *will* search for next month.
                </p>
                <div class="space-y-4 text-white/80 leading-relaxed">
                    <div>
                        <strong class="text-white block mb-1">Trend Forecasting</strong>
                        We use AI tools to analyze social media chatter, rising search queries, and news sentiment to identify breakout topics before they show up in standard SEO tools. This allows you to publish content early and establish authority ("First Mover Advantage").
                    </div>
                    <div>
                        <strong class="text-white block mb-1">Content Gap Analysis at Scale</strong>
                        AI analyzes your competitors' entire sitemaps in seconds, finding gaps where they are weak and you can win. We build a content roadmap based on mathematical probability of ranking, not just gut feeling.
                    </div>
                </div>
            `
        },
    ];

    const benefits = [
        "Dominate AI Overviews (SGE)",
        "Future-proof against traffic drops",
        "Capture Zero-Click searches",
        "Scale content production x100",
        "Rank for high-intent voice queries",
        "Establish unshakeable topical authority",
    ];

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%27m%20interested%20in%20AI%20SEO%20and%20Future-Proofing%20my%20site.";

    return (
        <div className="min-h-screen bg-background pt-28 px-4 pb-8 md:px-8">
            <SEO
                title="AI SEO & GEO Services | Future-Proof Ranking"
                description="Master AI Search with our expert Generative Engine Optimization (GEO) services. We ensure your brand is cited by ChatGPT, Perplexity, and Google Gemini."
                keywords="ai seo, geo optimization, generative engine optimization, sge seo, chatgpt search optimization"
                canonical="/services/ai-seo"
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
                        <Bot className="w-4 h-4" />
                        Next-Gen Service
                    </span>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                        AI <span className="text-gradient from-purple-400 to-pink-600">SEO</span>
                    </h1>
                    <p className="text-lg text-white/60 mb-8 leading-relaxed">
                        Future-proof your business for the era of Generative AI. Optimize for ChatGPT, Search Generative Experience (SGE), and the new web where answers replace links.
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                            <Button className="bg-purple-600 hover:bg-purple-700 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow group">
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
                    What's <span className="text-gradient from-purple-400 to-pink-600">Included</span>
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
                                    <selectedFeature.icon className="w-6 h-6 text-purple-400" />
                                    {selectedFeature.title}
                                </>
                            )}
                        </DialogTitle>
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
                            Why Choose Our <span className="text-gradient from-purple-400 to-pink-600">AI SEO</span>?
                        </h2>
                        <p className="text-white/60 mb-8">
                            The internet is changing faster than ever. Standard SEO is no longer enough. Our AI-first strategy positions your brand as the authoritative source for the next generation of search engines.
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
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-600/20 border border-white/10">
                        <h3 className="text-xl font-bold text-white mb-4">Ready for the Future?</h3>
                        <p className="text-white/60 mb-6">
                            Don't get left behind by the AI revolution. Let's audit your site for Generative AI readiness.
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

export default AISEOPage;
