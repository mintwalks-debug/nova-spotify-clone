import { Search, TrendingUp, Target, MapPin, CheckCircle2, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { cityData } from "@/data/cityData";

interface CityPageProps {
    city: string;
}

const CitySEOPage = ({ city }: CityPageProps) => {
    const data = cityData[city] || cityData["Jaipur"];

    // ProfessionalService Schema for SEO service page
    const schemaMarkup = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": `Orbyza SEO ${city}`,
        "description": data.meta.description,
        "image": "https://orbyza.com/orbyza-logo.png",
        "telephone": data.schema.telephone,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": data.schema.streetAddress,
            "addressLocality": data.schema.addressLocality,
            "addressRegion": data.schema.addressRegion,
            "postalCode": data.schema.postalCode,
            "addressCountry": "IN"
        },
        "url": `https://orbyza.com/seo-services-${data.slug}`,
        "priceRange": "$$"
    };

    return (
        <div className="min-h-screen bg-background">
            <SEO
                title={data.meta.title.replace("Digital Marketing", "SEO Services").replace("Agency", "Comparny")}
                description={data.meta.description.replace("digital marketing", "ROI-driven SEO")}
                canonical={`/seo-services-${data.slug}`}
                schema={schemaMarkup}
            />

            {/* Hero Section */}
            <div className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-3/5">
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold text-sm mb-8 animate-fade-in">
                                <Search className="w-4 h-4" />
                                Top Rated SEO Agency in {city}
                            </span>
                            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight animate-fade-in delay-100">
                                Rank #1 on Google in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">{city}</span>
                            </h1>
                            <p className="text-xl text-white/60 max-w-2xl mb-10 leading-relaxed animate-fade-in delay-200">
                                {data.hero.subheading}
                            </p>
                            <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in delay-300">
                                <a href="/contact">
                                    <Button size="lg" className="bg-blue-500 hover:bg-blue-500/90 text-white font-bold h-14 px-10 text-lg rounded-full shadow-lg shadow-blue-500/25">
                                        Get Free SEO Audit
                                    </Button>
                                </a>
                            </div>
                        </div>
                        <div className="lg:w-2/5 animate-fade-in delay-200">
                            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md relative">
                                <div className="mb-6 flex items-center gap-4 border-b border-white/10 pb-6">
                                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <TrendingUp className="w-6 h-6 text-green-400" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-white/60">Organic Traffic Growth</p>
                                        <p className="text-2xl font-bold text-white">+250% <span className="text-sm font-normal text-white/40">avg. for {city} clients</span></p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[85%] rounded-full"></div>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-white/60">Keyword Rankings</span>
                                        <span className="text-white font-bold">Top 3</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dedicated City Content */}
            <div className="py-20 px-4 md:px-8 bg-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-6">SEO that works for {city}</h2>
                            <div className="prose prose-invert max-w-none text-white/70">
                                {data.intro.content.map((p, i) => (
                                    <p key={i} className="mb-4">{p}</p>
                                ))}
                            </div>
                        </div>
                        <div>
                            <div className="bg-background rounded-3xl p-8 border border-white/10">
                                <h3 className="text-xl font-bold text-white mb-6">Local SEO Checklist for {city}</h3>
                                <div className="space-y-4">
                                    {data.features.items.map((feature, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="mt-1 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white">{feature.title}</h4>
                                                <p className="text-sm text-white/50">{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Local Success Story */}
            <div className="py-20 px-4 md:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-black text-white mb-4">Case Study: {data.localCaseStudy.title}</h2>
                        <p className="text-white/60">{data.localCaseStudy.result}</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {data.localCaseStudy.stats.map((stat, i) => (
                            <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/5 text-center hover:border-blue-500/50 transition-colors">
                                <div className="text-4xl font-black text-blue-400 mb-2">{stat.value}</div>
                                <div className="text-white/60">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="py-20 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="w-full h-[300px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
                        <iframe
                            src={data.mapEmbedUrl}
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CitySEOPage;
