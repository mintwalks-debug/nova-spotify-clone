import { Mail, Phone, MessageCircle, Facebook, Instagram, Linkedin, Twitter, MapPin } from "lucide-react";

const Footer = () => {
  const services = [
    { name: "On-Page SEO", href: "/services/on-page-seo" },
    { name: "Off-Page SEO", href: "/services/off-page-seo" },
    { name: "Social Media Marketing", href: "/services/social-media" },
    { name: "Content Marketing", href: "/services/content-marketing" },
    { name: "PPC Advertising", href: "/services/ppc-advertising" },
  ];

  const company = [
    { name: "About Us", href: "/about" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
    { name: "Case Studies", href: "/case-studies" },
  ];

  const locations = [
    { name: "SEO Services Jaipur", href: "/seo-services-jaipur" },
    { name: "SEO Services Delhi", href: "/seo-services-delhi" },
    { name: "SEO Services Bangalore", href: "/seo-services-bangalore" },
  ];



  const whatsappUrl = "https://wa.me/917297016879?text=Hi%2C%20I%20contacted%20you%20through%20your%20website.";

  return (
    <footer className="glass-card rounded-[2rem] p-8 md:p-12 relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>

      <div className="relative z-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <img src="/orbyza-logo.png" alt="Orbyza" className="w-12 h-12 object-contain" />
              <span className="text-2xl font-bold text-white">Orbyza</span>
            </div>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Empowering businesses with cutting-edge digital marketing solutions that drive real, measurable results.
            </p>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="font-bold text-white mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations Column */}
          <div>
            <h4 className="font-bold text-white mb-4">Locations</h4>
            <ul className="space-y-3">
              {locations.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="font-bold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {company.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-sm text-white/50 hover:text-accent transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:orbyzaseo@gmail.com" className="flex items-center gap-3 text-sm text-white/50 hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 text-primary" />
                  orbyzaseo@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+917297016879" className="flex items-center gap-3 text-sm text-white/50 hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                  +91 72970 16879
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm text-white/50 hover:text-[#25D366] transition-colors">
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-primary mt-0.5" />
                <span>India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            © {new Date().getFullYear()} Orbyza. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
