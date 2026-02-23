import { Mail, Phone, MessageCircle, MapPin, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SEO from "@/components/SEO";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const ContactPage = () => {
    const { toast } = useToast();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%20contacted%20you%20through%20your%20website.";

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Simulate form submission
        toast({
            title: "Message Sent!",
            description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", subject: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-background pt-32 pb-20 px-4 md:px-8">
            <SEO
                title="Contact Us | Orbyza Digital Marketing"
                description="Get in touch with Orbyza for a free 30-minute digital marketing consultation. We're here to help you grow your business."
                keywords="contact orbyza, digital marketing agency jaipur contact, seo consultation jaipur"
                canonical="/contact"
            />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div>
                            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
                                Let's Build Something <span className="text-gradient">Epic</span>
                            </h1>
                            <p className="text-white/60 text-lg leading-relaxed max-w-md">
                                Have a project in mind? Looking to scale your search rankings?
                                Drop us a message and we'll reply before your next coffee.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center gap-4 group">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
                                    <Mail className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <div className="text-white/40 text-sm">Email Us</div>
                                    <a href="mailto:orbyzaseo@gmail.com" className="text-white font-medium hover:text-accent transition-colors">
                                        orbyzaseo@gmail.com
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
                                    <Phone className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <div className="text-white/40 text-sm">Call Us</div>
                                    <a href="tel:+917297016879" className="text-white font-medium hover:text-accent transition-colors">
                                        +91 72970 16879
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-[#25D366]/20 group-hover:border-[#25D366]/40 transition-all duration-300">
                                    <MessageCircle className="w-6 h-6 text-[#25D366]" />
                                </div>
                                <div>
                                    <div className="text-white/40 text-sm">WhatsApp</div>
                                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-white font-medium hover:text-[#25D366] transition-colors">
                                        Chat with an Expert
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 group-hover:bg-accent/20 group-hover:border-accent/40 transition-all duration-300">
                                    <MapPin className="w-6 h-6 text-accent" />
                                </div>
                                <div>
                                    <div className="text-white/40 text-sm">Visit Us</div>
                                    <div className="text-white font-medium">Jaipur, Rajasthan, India</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass-card rounded-[2.5rem] p-8 md:p-10 border border-white/10 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-accent/10 transition-colors duration-500"></div>

                        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/60 ml-1">Full Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-white placeholder:text-white/20 
                               focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/60 ml-1">Email Address</label>
                                    <input
                                        required
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-white placeholder:text-white/20 
                               focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/60 ml-1">Subject</label>
                                <input
                                    required
                                    type="text"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-white placeholder:text-white/20 
                             focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                                    placeholder="How can we help?"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/60 ml-1">Message</label>
                                <textarea
                                    required
                                    rows={5}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full px-4 py-3 rounded-xl border border-white/10 bg-black/40 text-white placeholder:text-white/20 
                             focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                                    placeholder="Tell us about your project..."
                                />
                            </div>

                            <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-black font-bold h-14 rounded-xl scale-pop group">
                                Send Message
                                <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
