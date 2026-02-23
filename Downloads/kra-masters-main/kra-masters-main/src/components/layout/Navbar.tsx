import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, MessageCircle, Calculator, ExternalLink, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';

const serviceLinks = [
  { label: 'Auditing', path: '/auditing-services-in-kenya' },
  { label: 'Accounting', path: '/accounting-services-in-kenya' },
  { label: 'Bookkeeping', path: '/bookkeeping-services-in-kenya' },
  { label: 'Tax Advisory', path: '/tax-advisory-services-in-kenya' },
  { label: 'Payroll Services', path: '/payroll-services-in-kenya' },
  { label: 'Business Registration', path: '/business-registration-services-in-kenya' },
  { label: 'International Tax', path: '/international-tax-services-in-kenya' },
];

const resourceLinks = [
  { label: 'Insights & Blog', path: '/blogs' },
  { label: 'News & Media', path: '/news-media' },
  { label: 'PAYE Calculator', path: '/paye-calculator' },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
    setMobileExpanded(null);
  }, [location]);

  const isHome = location.pathname === '/';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Row: Logo & Contact Info */}
      <div className={`bg-white border-b border-gray-100 py-3 ${scrolled ? 'shadow-md lg:py-2' : 'lg:py-4'} transition-all duration-300`}>
        <div className="container mx-auto px-4 lg:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="shrink-0 transition-transform hover:scale-102">
            <Logo className="scale-90 lg:scale-100 origin-left" />
          </Link>

          {/* Contact Info (Visible on Large Screens) */}
          <div className="hidden lg:flex items-center gap-10 xl:gap-14 ml-auto mr-12">
            {/* Call Now */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-[#2B3990] flex items-center justify-center shadow-md shadow-blue-900/10">
                <Phone size={20} className="text-white fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Call Now</span>
                <span className="text-base font-black text-[#2B3990] tracking-tight leading-none">+254 711 827 149</span>
              </div>
            </div>

            {/* WhatsApp */}
            <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shadow-md shadow-green-500/10 group-hover:scale-110 transition-transform">
                <MessageCircle size={24} className="text-white fill-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">WhatsApp</span>
                <span className="text-base font-black text-[#2B3990] tracking-tight leading-none">+254 711 827 149</span>
              </div>
            </a>
          </div>

          {/* Right Action: PAYE Calculator */}
          <div className="flex items-center gap-4">
            <Link to="/paye-calculator" className="hidden sm:block">
              <button className="px-7 py-2.5 bg-gradient-to-r from-[#2B3990] to-[#E62C5B] text-white rounded-full font-extrabold text-sm shadow-lg shadow-red-500/20 hover:-translate-y-0.5 transition-all active:scale-95 whitespace-nowrap">
                PAYE Calculator
              </button>
            </Link>
            {/* Mobile Toggle */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 rounded-xl text-primary border border-gray-200">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Row: Navigation Links */}
      <div className={`hidden lg:block bg-white transition-all duration-300 ${scrolled ? 'py-1 shadow-lg border-b border-gray-50' : 'py-3'}`}>
        <div className="container mx-auto px-4">
          <nav className="flex items-center justify-center gap-2">
            {[
              { label: 'Home', path: '/', isRed: true },
              { label: 'Auditing', path: '/auditing-services-in-kenya' },
              { label: 'Accounting', path: '/accounting-services-in-kenya' },
              { label: 'Bookkeeping', path: '/bookkeeping-services-in-kenya' },
              { label: 'Tax Advisory', path: '/tax-advisory-services-in-kenya' },
              { label: 'About Us', path: '/about-us' },
              { label: 'News & Media', path: '/news-media' },
              { label: 'Blogs', path: '/blogs' },
              { label: 'Contact Us', path: '/contact-us' },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 text-[13px] font-bold tracking-tight transition-all relative group ${link.isRed ? 'text-[#E62C5B]' : 'text-[#2B3990] hover:text-[#E62C5B]'
                  }`}
              >
                {link.label}
                <span className={`absolute bottom-1 left-4 right-4 h-0.5 bg-current transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left ${link.isRed ? 'hidden' : ''}`} />
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-50 lg:hidden flex justify-end"
          >
            <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div className="relative w-[85%] max-w-sm h-full bg-background shadow-2xl p-8 flex flex-col">
              <div className="flex justify-between items-center mb-12">
                <Logo scrolled={true} isHome={false} />
                <button onClick={() => setMobileOpen(false)} className="p-2 text-muted-foreground"><X size={24} /></button>
              </div>

              <div className="flex-1 overflow-y-auto space-y-2">
                <Link to="/" className="block px-6 py-4 text-xl font-black uppercase tracking-widest border-b border-border/50 text-[#E62C5B]">Home</Link>
                <div className="py-2">
                  {serviceLinks.map(link => (
                    <Link key={link.path} to={link.path} className="block px-6 py-3 font-bold text-[#2B3990] hover:text-[#E62C5B] transition-colors">{link.label}</Link>
                  ))}
                </div>
                <Link to="/about-us" className="block px-6 py-4 text-xl font-black uppercase tracking-widest border-b border-border/50 text-[#2B3990]">About Us</Link>
                <Link to="/contact-us" className="block px-6 py-4 text-xl font-black uppercase tracking-widest border-b border-border/50 text-[#2B3990]">Contact</Link>
              </div>

              <div className="pt-8 space-y-4">
                <Link to="/paye-calculator">
                  <Button className="w-full h-16 bg-gradient-to-r from-[#2B3990] to-[#E62C5B] text-white font-black uppercase tracking-widest rounded-2xl text-sm">PAYE Calculator</Button>
                </Link>
                <div className="grid grid-cols-2 gap-4">
                  <a href="tel:+254711827149" className="flex items-center justify-center gap-2 h-14 bg-gray-100 rounded-2xl font-black uppercase text-[10px] tracking-widest text-[#2B3990]"><Phone size={14} /> Call</a>
                  <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 h-14 bg-[#25D366]/10 text-[#25D366] rounded-2xl font-black uppercase text-[10px] tracking-widest"><MessageCircle size={14} /> WhatsApp</a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
