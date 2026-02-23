import { ExternalLink, Users, FileText, TrendingUp, Award, Globe, ArrowUpRight } from "lucide-react";

const OffPageSEO = () => {
  const services = [
    { title: "Link Building", icon: ExternalLink },
    { title: "Influencer Outreach", icon: Users },
    { title: "Content Marketing", icon: FileText },
    { title: "Brand Signals", icon: TrendingUp },
    { title: "Local Citations", icon: Award },
    { title: "PR Coverage", icon: Globe },
  ];

  return (
    <div className="h-full glass-card tilt-card glow-border-hover rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer">
      {/* Animated Background Orb */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/2 group-hover:bg-secondary/20 transition-colors duration-500"></div>
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/5 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="text-primary font-bold text-xs uppercase tracking-widest mb-2">Service Module</div>
            <h2 className="text-3xl font-black text-white group-hover:text-gradient transition-all duration-300">Off-Page SEO</h2>
          </div>
          <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-secondary/20 group-hover:border-secondary/30 group-hover:rotate-45 transition-all duration-300">
            <ArrowUpRight className="w-6 h-6 text-white" />
          </div>
        </div>

        <p className="text-muted-foreground mb-8 line-clamp-2 group-hover:text-white/70 transition-colors">
          Strengthen your domain authority with our proven off-page strategies that drive sustainable results.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-auto">
          {services.map((s, i) => (
            <div
              key={i}
              className="icon-spin-hover flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 
                         hover:bg-white/10 hover:border-secondary/30 hover:shadow-[0_0_20px_-5px_rgba(57,255,20,0.2)]
                         scale-pop transition-all duration-300"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <s.icon className="w-4 h-4 text-secondary transition-transform duration-300" />
              <span className="text-sm font-medium text-white/90">{s.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OffPageSEO;
