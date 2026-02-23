import { Layout, Globe, Share2, PenTool, MousePointerClick, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ServicesSidebar = () => {
    const services = [
        {
            icon: Layout,
            title: "On-Page SEO",
            desc: "Technical optimization & content structure.",
            link: "/services/on-page-seo",
            color: "text-blue-400"
        },
        {
            icon: Globe,
            title: "Off-Page SEO",
            desc: "Authority building & backlinks.",
            link: "/services/off-page-seo",
            color: "text-green-400"
        }
    ];

    return (
        <div className="h-full glass-card rounded-[2rem] p-6 flex flex-col justify-between gap-4">
            <div className="text-xs font-bold text-white/50 uppercase tracking-widest">
                Our Services
            </div>

            <div className="flex flex-col gap-3">
                {services.map((service, i) => (
                    <Link
                        key={i}
                        to={service.link}
                        className="group flex items-center gap-4 p-3 rounded-xl bg-white/5 border border-white/5 
                                 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
                    >
                        <div className={`p-2.5 rounded-lg bg-white/5 ${service.color} group-hover:scale-110 transition-transform`}>
                            <service.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate">
                                {service.title}
                            </div>
                            <div className="text-xs text-white/50 truncate">
                                {service.desc}
                            </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-white/20 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </Link>
                ))}
            </div>

            <div className="pt-2 border-t border-white/5">
                <Link to="/services" className="flex items-center justify-center gap-2 text-primary font-bold text-sm group">
                    View All Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </div>
        </div>
    );
};

export default ServicesSidebar;
