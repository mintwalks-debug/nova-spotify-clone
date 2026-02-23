import { Mail, ArrowRight, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%20contacted%20you%20through%20your%20website.";

  return (
    <div className="h-full glass-card tilt-card rounded-[2rem] p-8 relative overflow-hidden flex flex-col justify-center">
      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 animate-pulse-glow"></div>

      <div className="relative z-10">
        <div className="mb-6">
          <span className="inline-block text-accent font-bold text-xs uppercase tracking-widest mb-2">
            Get In Touch
          </span>
          <h2 className="text-3xl font-black text-white mb-2">
            Ready to <span className="text-gradient">Grow?</span>
          </h2>
          <p className="text-muted-foreground text-sm">
            Book a free 30-minute consultation.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <input
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/20 text-white placeholder:text-white/40 
                         focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent/50 
                         focus:shadow-[0_0_25px_-5px_rgba(57,255,20,0.3)]
                         transition-all duration-300 backdrop-blur-sm"
              placeholder="Enter your email"
            />
          </div>
          <Button className="w-full bg-accent hover:bg-accent/90 text-black font-bold h-12 rounded-xl scale-pop gradient-shift-hover shadow-glow-green group">
            Start Now
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>

          <div className="flex flex-col gap-3 pt-4 border-t border-white/5">
            <a href="mailto:orbyzaseo@gmail.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors">
              <Mail className="h-4 w-4" />
              orbyzaseo@gmail.com
            </a>
            <a href="tel:+917297016879" className="flex items-center gap-2 text-sm text-white/60 hover:text-accent transition-colors">
              <Phone className="h-4 w-4" />
              +91 72970 16879
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-[#25D366] hover:text-[#128C7E] transition-colors font-medium">
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
