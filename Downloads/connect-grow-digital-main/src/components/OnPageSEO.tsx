import { FileSearch, Code, Gauge, FileText, Link2, Settings, ArrowUpRight } from "lucide-react";

const OnPageSEO = () => {
  const services = [
    { title: "Keyword Research", icon: FileSearch },
    { title: "Technical SEO", icon: Code },
    { title: "Page Speed", icon: Gauge },
    { title: "Content Opt.", icon: FileText },
    { title: "Internal Linking", icon: Link2 },
    { title: "Site Arch.", icon: Settings },
  ];

  return (
    <div className="h-full glass-card tilt-card glow-border-hover rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer">
      {/* Animated Background Orb */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-colors duration-500"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 rounded-full blur-[60px] translate-y-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="text-secondary font-bold text-xs uppercase tracking-widest mb-2">Service Module</div>
            <h2 className="text-3xl font-black text-white group-hover:text-gradient transition-all duration-300">On-Page SEO</h2>
          </div>
          <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-primary/20 group-hover:border-primary/30 group-hover:rotate-45 transition-all duration-300">
            <ArrowUpRight className="w-6 h-6 text-white" />
          </div>
        </div>

        <p className="text-muted-foreground mb-8 line-clamp-2 group-hover:text-white/70 transition-colors">
          Optimize every element of your website for maximum search engine visibility and user experience.
        </p>

        <div className="grid grid-cols-2 gap-3 mt-auto">
          {services.map((s, i) => (
            <div
              key={i}
              className="icon-spin-hover flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 
                         hover:bg-white/10 hover:border-primary/30 hover:shadow-[0_0_20px_-5px_rgba(115,92,176,0.3)]
                         scale-pop transition-all duration-300"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <s.icon className="w-4 h-4 text-primary transition-transform duration-300" />
              <span className="text-sm font-medium text-white/90">{s.title}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OnPageSEO;

