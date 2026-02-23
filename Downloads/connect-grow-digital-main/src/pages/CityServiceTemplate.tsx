import { useParams } from "react-router-dom";
import { CheckCircle2, ArrowRight, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { cityServiceData } from "@/data/cityServiceData";

interface CityServiceTemplateProps {
    serviceId: string;
    city: string;
}

const CityServiceTemplate = ({ serviceId, city }: CityServiceTemplateProps) => {
    // Construct key from props, or use a default
    const key = `${serviceId}-${city.toLowerCase()}`;
    const data = cityServiceData[key];

    if (!data) {
        return (
            <div className="min-h-screen pt-32 text-center text-white">
                <h1 className="text-4xl font-bold">Service Not Found for {city}</h1>
                <p className="mt-4">We are currently expanding our {serviceId.replace("-", " ")} services in {city}.</p>
                <Button className="mt-8" onClick={() => window.location.href = "/contact"}>Contact Us</Button>
            </div>
        );
    }

    // Map serviceId to the actual URL path used in App.tsx
    const getPath = () => {
        const c = data.city.toLowerCase();
        if (serviceId === "social-media") return `/social-media-marketing-${c}`;
        if (serviceId === "ppc-advertising") return `/ppc-advertising-${c}`;
        if (serviceId === "content-marketing") return `/content-marketing-${c}`;
        return `/${serviceId}-services-${c}`;
    };

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <SEO
                title={data.meta.title}
                description={data.meta.description}
                canonical={getPath()}
            />

            {/* Hero Section */}
            <div className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
                <div className="absolute top-0 right-1/4 w-1/2 h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="max-w-4xl">
                        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 font-bold text-sm mb-8 animate-fade-in">
                            <Rocket className="w-4 h-4" />
                            Premier {data.city} Agency
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight animate-fade-in delay-100">
                            {data.hero.heading}
                        </h1>
                        <p className="text-xl text-white/60 max-w-2xl mb-10 leading-relaxed animate-fade-in delay-200">
                            {data.hero.subheading}
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in delay-300">
                            <a href="/contact">
                                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-10 text-lg rounded-full shadow-lg shadow-primary/25">
                                    Start Your Campaign
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Introduction & Sub-Services */}
            <div className="py-20 px-4 md:px-8 bg-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <h2 className="text-3xl font-black text-white mb-6">Expertise That Drives Growth in {data.city}</h2>
                            <p className="text-lg text-white/70 leading-relaxed mb-8">
                                {data.intro}
                            </p>
                            <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                                Learn More About Us <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                        <div className="bg-background rounded-3xl p-8 border border-white/10">
                            <h3 className="text-xl font-bold text-white mb-6">Our {data.city} {serviceId.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())} Services</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {data.subServices.map((service, index) => (
                                    <div key={index} className="flex items-start gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-white/80 font-medium">{service}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="py-20 px-4 md:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Ready to Dominate {data.city}?</h2>
                    <p className="text-xl text-white/60 mb-10">
                        Join the top businesses in {data.city} who trust Orbyza for their digital growth.
                    </p>
                    <a href="/contact">
                        <Button size="lg" className="h-16 px-12 text-xl rounded-full bg-white text-black hover:bg-white/90 font-bold">
                            Get Your Free Proposal
                        </Button>
                    </a>
                </div>
            </div>

        </div>
    );
};

export default CityServiceTemplate;
