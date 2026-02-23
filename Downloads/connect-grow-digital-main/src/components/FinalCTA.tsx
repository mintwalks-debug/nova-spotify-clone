import { ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FinalCTA = () => {
    return (
        <section className="relative py-24 px-4 overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"></div>

            <div className="max-w-5xl mx-auto relative z-10">
                <div className="glass-card rounded-[3rem] p-12 md:p-20 text-center border-white/10 premium-border shadow-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-1.5 mb-8 shadow-glow">
                        <Zap className="h-4 w-4 text-secondary fill-secondary" />
                        <span className="text-xs font-bold text-white/90 uppercase tracking-[0.2em]">
                            Global Growth Engine
                        </span>
                    </div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-none mb-8 tracking-tighter">
                        Ready to Scale <br />
                        <span className="text-gradient text-glow">Beyond Borders?</span>
                    </h2>

                    <p className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
                        Join hundreds of brands dominating their industries with Orbyza's digital intelligence. Your global journey starts with a single click.
                    </p>

                    <div className="flex flex-wrap justify-center gap-6">
                        <Link to="/contact">
                            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-black text-xl px-12 py-8 rounded-2xl shadow-glow hover:scale-105 transition-all group">
                                Start Your Audit
                                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </Button>
                        </Link>

                        <div className="w-full mt-8 flex flex-wrap justify-center gap-8 text-xs font-bold text-white/30 uppercase tracking-widest">
                            <span>No Strings Attached</span>
                            <span>Expert Consultation</span>
                            <span>Global ROI Focus</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FinalCTA;
