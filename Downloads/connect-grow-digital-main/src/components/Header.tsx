import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle scrolling to section after navigation
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleNavClick = (href: string) => {
    setIsOpen(false);

    // Check if it's a hash link
    if (href.includes("#")) {
      const sectionId = href.split("#")[1];

      // If we're already on the homepage, just scroll
      if (location.pathname === "/") {
        scrollToSection(sectionId);
      } else {
        // Navigate to homepage first, then scroll
        navigate("/");
        // Wait for navigation to complete, then scroll
        setTimeout(() => scrollToSection(sectionId), 100);
      }
    } else {
      // Regular page navigation
      navigate(href);
    }
  };

  const navLinks = [
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "On-Page", href: "/services/on-page-seo" },
    { name: "Off-Page", href: "/services/off-page-seo" },
    { name: "Social", href: "/services/social-media" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className={`fixed top-4 left-4 right-4 z-50 transition-all duration-500 rounded-2xl ${scrolled
      ? "bg-background/80 backdrop-blur-md border border-white/10 shadow-lg"
      : "bg-transparent"
      }`}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 flex items-center justify-center transition-transform duration-500 group-hover:rotate-12">
              <img
                src="/orbyza-logo.png"
                alt="Orbyza Logo"
                className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white tracking-tighter">
                ORBYZA
              </span>
              <span className="text-[8px] font-bold text-secondary tracking-widest uppercase -mt-1 hidden md:block">
                Global Digital Agency
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-xs font-bold text-white/60 hover:text-white transition-all cursor-pointer uppercase tracking-widest hover:-translate-y-0.5"
              >
                {link.name}
              </button>
            ))}

            <div className="h-4 w-[1px] bg-white/10 mx-2"></div>

            {/* Region Selector (Visual Only) */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/40 cursor-default hover:border-white/20 transition-colors">
              <Globe className="w-3 h-3 text-secondary" />
              <span>GLOBAL / EN</span>
              <ChevronDown className="w-3 h-3" />
            </div>

            <Button
              className="ml-4 bg-primary hover:bg-primary/90 text-white font-bold rounded-full px-6 transition-all hover:scale-105 shadow-glow hover:shadow-primary/50"
              onClick={() => window.open("https://wa.me/917297016879?text=Hi%2C%20I%20want%20to%20discuss%20a%20project", "_blank")}
            >
              Let's Talk
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden py-6 border-t border-white/10 bg-background/95 backdrop-blur-xl absolute left-0 right-0 top-16 shadow-2xl rounded-b-2xl animate-fade-in">
            <div className="flex flex-col gap-2 p-4">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-base font-semibold text-white/90 hover:text-accent transition-colors px-4 py-4 text-left cursor-pointer border-b border-white/5 last:border-0"
                >
                  {link.name}
                </button>
              ))}
              <div className="px-4 pt-4">
                <Button
                  className="w-full bg-primary text-white h-12 text-lg"
                  onClick={() => window.open("https://wa.me/917297016879?text=Hi%2C%20I%20want%20to%20discuss%20a%20project", "_blank")}
                >
                  Let's Talk
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
