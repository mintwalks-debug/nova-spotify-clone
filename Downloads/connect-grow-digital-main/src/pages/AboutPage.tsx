import { motion } from "framer-motion";
import { Target, Users, Rocket, Award, TrendingUp, Zap } from "lucide-react";
import SEO from "@/components/SEO";

const AboutPage = () => {
    const values = [
        {
            icon: Target,
            title: "Results-Driven",
            description: "We measure success by your growth, not vanity metrics."
        },
        {
            icon: Users,
            title: "Client-First",
            description: "Your goals become our mission. We're partners, not vendors."
        },
        {
            icon: Rocket,
            title: "Innovation",
            description: "Always ahead of trends with AI-powered strategies."
        },
        {
            icon: Award,
            title: "Excellence",
            description: "Premium quality in every campaign, every time."
        }
    ];

    const stats = [
        { number: "50+", label: "Clients Served" },
        { number: "200%", label: "Avg. Growth" },
        { number: "5+", label: "Years Experience" },
        { number: "100%", label: "Satisfaction" }
    ];

    return (
        <div className="min-h-screen pt-32 pb-20">
            <SEO
                title="About Orbyza | Global Growth Agency Experts"
                description="Learn about Orbyza, a leading digital marketing powerhouse helping brands in the USA, UK, and India achieve market dominance through innovative strategies."
                canonical="/about"
            />
            {/* Hero Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="container mx-auto px-4 mb-20"
            >
                <div className="max-w-4xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent"
                    >
                        We Architect
                        <br />
                        <span className="text-primary">Digital Realities</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-muted-foreground leading-relaxed"
                    >
                        Orbyza is not just another digital marketing agency. We're growth architects who transform ambitious brands into market leaders through data-driven strategies and cutting-edge AI technology.
                    </motion.p>
                </div>
            </motion.section>

            {/* Stats Section */}
            <section className="container mx-auto px-4 mb-20">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="text-center group"
                        >
                            <div className="relative inline-block">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-cyan-500/20 blur-2xl group-hover:blur-3xl transition-all duration-300" />
                                <div className="relative text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
                                    {stat.number}
                                </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Mission Section */}
            <section className="container mx-auto px-4 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-purple-900/20 via-background to-cyan-900/20 border border-white/10 p-12">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <TrendingUp className="w-8 h-8 text-primary" />
                                <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
                            </div>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                To empower businesses of all sizes with enterprise-level digital marketing strategies. We believe that growth shouldn't be a privilege—it should be accessible, measurable, and transformative. By combining human creativity with AI precision, we deliver results that don't just meet expectations—they shatter them.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Values Section */}
            <section className="container mx-auto px-4 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-6xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                        What We Stand For
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative rounded-2xl p-8 bg-gradient-to-br from-background/50 to-background border border-white/10 hover:border-primary/50 transition-all duration-300"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <value.icon className="w-7 h-7 text-primary" />
                                    </div>
                                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* Story Section */}
            <section className="container mx-auto px-4 mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto"
                >
                    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-cyan-900/20 via-background to-purple-900/20 border border-white/10 p-12">
                        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-500/10 via-transparent to-transparent" />
                        <div className="relative">
                            <div className="flex items-center gap-3 mb-6">
                                <Zap className="w-8 h-8 text-cyan-400" />
                                <h2 className="text-3xl md:text-4xl font-bold">Our Story</h2>
                            </div>
                            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                                <p>
                                    Orbyza was born from a simple realization: most businesses were being left behind in the digital revolution. Traditional marketing agencies charged premium prices but delivered cookie-cutter solutions. Meanwhile, AI and automation were transforming the industry—but only the biggest brands had access.
                                </p>
                                <p>
                                    We set out to change that. By combining strategic thinking, creative execution, and cutting-edge AI technology, we've built a modern marketing powerhouse that levels the playing field.
                                </p>
                                <p>
                                    Today, we serve ambitious businesses across India and beyond—from local startups to established enterprises—helping them grow faster, smarter, and more profitably than ever before.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* CTA Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="container mx-auto px-4"
            >
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-6">
                        Ready to Grow Your Business?
                    </h2>
                    <p className="text-xl text-muted-foreground mb-8">
                        Let's build your digital success story together.
                    </p>
                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-cyan-500 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg shadow-primary/25"
                    >
                        <Rocket className="w-5 h-5" />
                        Start Your Journey
                    </a>
                </div>
            </motion.section>
        </div>
    );
};

export default AboutPage;
