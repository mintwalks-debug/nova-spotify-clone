import { TrendingUp, Clock, ShieldCheck, Zap } from "lucide-react";

const features = [
    {
        icon: <TrendingUp className="w-6 h-6 text-green-400" />,
        title: "ROI-Obsessed Strategies",
        description: "We don't chase vanity metrics like 'likes' or 'impressions'. We focus on what matters: Revenue, Leads, and Customer Acquisition Cost (CAC)."
    },
    {
        icon: <Zap className="w-6 h-6 text-yellow-400" />,
        title: "Speed to Execution",
        description: "In the digital world, speed is currency. Our agile team launches campaigns in days, not months, allowing you to capture market trends instantly."
    },
    {
        icon: <ShieldCheck className="w-6 h-6 text-blue-400" />,
        title: "100% Transparency",
        description: "No hidden fees, no jargon. You get access to live dashboards showing exactly where your budget is going and what results it's driving."
    },
    {
        icon: <Clock className="w-6 h-6 text-purple-400" />,
        title: "24/7 Support & Monitoring",
        description: "The internet never sleeps, and neither do we. Our systems monitor your campaigns around the clock to prevent downtime and wasted spend."
    }
];

const WhyChooseUs = () => {
    return (
        <section className="py-20 bg-white/5 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/2">
                        <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">Why Orbyza?</span>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 leading-tight">
                            We Bridge the Gap Between <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Traffic & Revenue</span>.
                        </h2>
                        <p className="text-lg text-white/70 mb-8 leading-relaxed">
                            Most agencies stop at getting you clicks. We go further. We optimize your entire funnel—from the first impression to the final sale. By combining technical SEO expertise with creative content marketing, we build sustainable growth engines that compound over time.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Data-Driven Decision Making",
                                "Custom Strategies for Every Client",
                                "Weekly Performance Reporting",
                                "Proactive Communication"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-white font-medium">
                                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center">
                                        <div className="w-2 h-2 rounded-full bg-primary"></div>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="lg:w-1/2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <div key={index} className="bg-background rounded-2xl p-6 border border-white/10 hover:border-primary/50 transition-colors">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 border border-white/10">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                                    <p className="text-white/60 text-sm leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
