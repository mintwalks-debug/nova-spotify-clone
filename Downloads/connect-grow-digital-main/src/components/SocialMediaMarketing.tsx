import { Facebook, Instagram, MessageCircle, Camera, Send, ArrowUpRight } from "lucide-react";

const SocialMediaMarketing = () => {
  const platforms = [
    { name: "Facebook", icon: Facebook, color: "text-blue-500", glow: "hover:shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]" },
    { name: "Instagram", icon: Instagram, color: "text-pink-500", glow: "hover:shadow-[0_0_20px_-5px_rgba(236,72,153,0.5)]" },
    { name: "Reddit", icon: MessageCircle, color: "text-orange-500", glow: "hover:shadow-[0_0_20px_-5px_rgba(249,115,22,0.5)]" },
    { name: "Snapchat", icon: Camera, color: "text-yellow-400", glow: "hover:shadow-[0_0_20px_-5px_rgba(250,204,21,0.5)]" },
    { name: "WhatsApp", icon: Send, color: "text-emerald-500", glow: "hover:shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]" },
  ];

  return (
    <div className="h-full glass-card tilt-card glow-border-hover rounded-[2rem] p-8 relative overflow-hidden group cursor-pointer">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-pink-500/5 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-500"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-blue-500/10 to-pink-500/10 rounded-full blur-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="text-white/70 font-bold text-xs uppercase tracking-widest mb-2">Service Module</div>
            <h2 className="text-3xl font-black text-white group-hover:text-gradient transition-all duration-300">Social Media</h2>
          </div>
          <div className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-pink-500/20 group-hover:border-pink-500/30 group-hover:rotate-45 transition-all duration-300">
            <ArrowUpRight className="w-6 h-6 text-white" />
          </div>
        </div>

        <p className="text-muted-foreground mb-8 group-hover:text-white/70 transition-colors">
          Strategic social media marketing across all major platforms to grow your audience.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-auto">
          {platforms.map((p, i) => (
            <div
              key={i}
              className={`bounce-hover flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 
                         hover:bg-white/10 hover:border-${p.color.split('-')[1]}-500/30 ${p.glow}
                         scale-pop transition-all duration-300 cursor-pointer`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <p.icon className={`w-5 h-5 ${p.color} transition-all duration-300`} />
              <span className="text-sm font-medium text-white/90">{p.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialMediaMarketing;
