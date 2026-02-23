import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

const FAQ = () => {
    const faqs = [
        {
            question: "What is AI SEO and GEO, and how does it differ from traditional SEO?",
            answer: "Traditional SEO focuses on search engines like Google, while AI SEO and Generative Engine Optimization (GEO) target AI platforms like ChatGPT, Perplexity, and Gemini. We optimize your content to ensure your brand is the 'cited source' when AI systems provide answers to potential customers.",
        },
        {
            question: "How long until I see a ROI from my digital marketing campaign?",
            answer: "While SEO typically shows significant momentum in 3-6 months, our integrated approach—combining PPC and Social lead-gen—can deliver measurable ROI within the first 30-60 days. We focus on 'High-Intent' traffic that converts quickly.",
        },
        {
            question: "Do you handle international SEO for markets in the USA, UK, and Europe?",
            answer: "Yes, Orbyza is a global agency. We specialize in cross-border digital marketing, helping businesses in India scale into Western markets and vice-versa by navigating local search trends, cultural nuances, and regional competition.",
        },
        {
            question: "Are your digital marketing packages customizable for small businesses?",
            answer: "Absolutely. We offer scalable solutions ranging from 'Early-Stage Growth' packages to 'Enterprise Market Dominance' strategies. Every blueprint we create is bespoke to your specific industry and budget constraints.",
        },
        {
            question: "How do you ensure my data and brand voice are protected?",
            answer: "We prioritize brand integrity. Every piece of content is human-reviewed to ensure it aligns with your unique brand voice. We also use secure, transparent reporting dashboards so you have 24/7 visibility into your campaign performance.",
        },
    ];

    return (
        <div className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
            {/* Background */}
            <div className="absolute top-0 center w-96 h-96 bg-accent/5 rounded-full blur-[100px] left-1/2 -translate-x-1/2 -translate-y-1/2"></div>

            <div className="relative z-10 max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <span className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest mb-2">
                        <HelpCircle className="w-4 h-4" />
                        FAQ
                    </span>
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
                        Frequently Asked <span className="text-gradient">Questions</span>
                    </h2>
                    <p className="text-white/60">
                        Got questions? We've got answers. Here's what our clients ask us the most.
                    </p>
                </div>

                <Accordion type="single" collapsible className="w-full space-y-4">
                    {faqs.map((faq, index) => (
                        <AccordionItem
                            key={index}
                            value={`item-${index}`}
                            className="border border-white/10 rounded-xl bg-white/5 px-6 data-[state=open]:bg-white/10 data-[state=open]:border-primary/20 transition-all duration-300"
                        >
                            <AccordionTrigger className="text-white font-semibold text-lg py-6 hover:no-underline hover:text-primary transition-colors">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-white/70 leading-relaxed pb-6 text-base">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
    );
};

export default FAQ;
