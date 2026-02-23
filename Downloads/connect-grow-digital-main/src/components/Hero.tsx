import { ArrowRight, Sparkles, Zap, Globe, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <div className="relative h-full flex flex-col justify-center overflow-hidden glass-card rounded-[2rem] p-8 md:p-12">
      {/* Optimized Background - Reduced complexity for performance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-primary/20 rounded-full blur-[80px] opacity-50"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-secondary/10 rounded-full blur-[80px] opacity-50"></div>
      </div>

      {/* Grid Pattern Overlay - Kept simple */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
        backgroundSize: '40px 40px'
      }}></div>

      <div className="relative z-10 max-w-4xl">
        {/* Global Trust Badge */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 px-4 py-1.5 shadow-glow hover:bg-white/10 transition-all duration-300 group cursor-default">
            <Globe className="h-3.5 w-3.5 text-secondary animate-spin-slow" />
            <span className="text-[10px] font-bold text-white/90 uppercase tracking-[0.2em]">
              Global Reach: USA • UK • EU • INDIA
            </span>
          </div>
          <div className="flex -space-x-2">
            {['🇺🇸', '🇬🇧', '🇪🇺', '🇮🇳'].map((flag, i) => (
              <div key={i} className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-sm backdrop-blur-sm grayscale-[0.5] hover:grayscale-0 transition-all duration-300 transform hover:-translate-y-1">
                {flag}
              </div>
            ))}
          </div>
        </div>

        {/* Main Heading - Removed delay for faster LCP */}
        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-foreground leading-[0.85] mb-8 tracking-tighter animate-fade-in">
          Architecting
          <br />
          <span className="text-gradient text-glow">
            Global Growth
          </span>
        </h1>

        <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-8 leading-relaxed">
          Next-generation marketing strategies powered by data and creativity. Elevate your brand presence.
        </p>

        {/* CTA Buttons - Simplified animations */}
        <div className="flex flex-wrap gap-4">
          <Link to="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl px-8 py-6 text-lg font-semibold shadow-glow group border-none transition-transform hover:scale-105">
              Start Project
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/services">
            <Button variant="outline" className="rounded-xl px-8 py-6 text-lg font-semibold bg-white/5 border-white/10 hover:bg-white/10 hover:border-secondary/30 text-white backdrop-blur-md transition-transform hover:scale-105">
              <Sparkles className="mr-2 h-5 w-5 text-secondary" />
              View Services
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Hero;
