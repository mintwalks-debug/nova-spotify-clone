import { Rocket, BarChart, Users, Zap, CheckCircle2, ArrowRight, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import SEO from "@/components/SEO";
import { cityData } from "@/data/cityData";

interface CityPageProps {
    city: string;
}

const CityDigitalMarketingPage = ({ city }: CityPageProps) => {
    const data = cityData[city] || cityData["Jaipur"]; // Fallback

    // LocalBusiness Schema
    const schemaMarkup = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `Orbyza ${city}`,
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
        "url": `https://orbyza.com/digital-marketing-services-${data.slug}`,
        "priceRange": "$$"
    };

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <SEO
                title={data.meta.title}
                description={data.meta.description}
                canonical={`/digital-marketing-services-${data.slug}`}
                schema={schemaMarkup}
            />

            {/* Hero Section */}
            <div className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center max-w-4xl mx-auto">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm mb-8 animate-fade-in">
                            <Rocket className="w-4 h-4" />
                            #1 Digital Marketing Agency in {city}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight animate-fade-in delay-100">
                            {data.hero.heading}
                        </h1>
                        <p className="text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in delay-200">
                            {data.hero.subheading}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-300">
                            <a href="/contact">
                                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 text-lg rounded-full shadow-lg shadow-primary/25">
                                    Get Your Growth Plan
                                </Button>
                            </a>
                            <Link to="/case-studies">
                                <Button variant="outline" size="lg" className="h-14 px-10 text-lg rounded-full border-white/10 text-white hover:bg-white/5">
                                    View Success Stories
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content & Features */}
            <div className="py-20 px-4 md:px-8 bg-white/5 border-y border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-6">{data.intro.heading}</h2>
                            <div className="space-y-6 text-lg text-white/70 leading-relaxed">
                                {data.intro.content.map((paragraph, i) => (
                                    <p key={i}>{paragraph}</p>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            {data.features.items.map((feature, i) => (
                                <div key={i} className="p-6 rounded-2xl bg-background border border-white/10 hover:border-primary/50 transition-colors">
                                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                                    <p className="text-white/60">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Local Case Study */}
            <div className="py-20 px-4 md:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[3rem] p-10 md:p-16 border border-white/10 relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-block px-4 py-1 rounded-full bg-white/10 text-white font-semibold text-sm mb-6 border border-white/20">
                                    Local Success Story
                                </div>
                                <h2 className="text-3xl md:text-5xl font-black text-white mb-6">{data.localCaseStudy.title}</h2>
                                <p className="text-xl text-white/80 mb-8">{data.localCaseStudy.description}</p>
                                <div className="grid grid-cols-3 gap-6">
                                    {data.localCaseStudy.stats.map((stat, i) => (
                                        <div key={i}>
                                            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                            <div className="text-sm text-white/50 uppercase tracking-wide">{stat.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/10">
                                <h3 className="text-2xl font-bold text-white mb-6">Client Feedback</h3>
                                <div className="space-y-8">
                                    {data.testimonials.map((testimonial, i) => (
                                        <div key={i} className="border-b border-white/10 last:border-0 pb-8 last:pb-0">
                                            <div className="flex gap-1 mb-2">
                                                {[...Array(testimonial.rating)].map((_, r) => (
                                                    <Star key={r} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                ))}
                                            </div>
                                            <p className="text-white/80 italic mb-4">"{testimonial.content}"</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                                                    {testimonial.name[0]}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-white">{testimonial.name}</div>
                                                    <div className="text-sm text-white/50">{testimonial.role}, {testimonial.company}</div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Map Section */}
            <div className="py-20 px-4 md:px-8 bg-white/5">
                <div className="max-w-7xl mx-auto text-center">
                    <h2 className="text-3xl font-black text-white mb-12">Visit Our {city} Presence</h2>
                    <div className="w-full h-[400px] rounded-3xl overflow-hidden border border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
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

export default CityDigitalMarketingPage;
