import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';

function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Back to top visibility
  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col grain">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />

      {/* Floating Action Buttons (Right Edge) */}
      <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-0 items-end pointer-events-none">
        {/* Get In Touch Tab */}
        <Link
          to="/contact-us"
          className="bg-[#FF8C00] text-white px-2.5 py-8 font-black uppercase tracking-widest text-[11px] [writing-mode:vertical-lr] flex items-center gap-2 pointer-events-auto shadow-2xl hover:bg-[#E62C5B] transition-colors border-l border-y border-white/20 whitespace-nowrap mb-1"
        >
          Get In Touch
        </Link>

        {/* Call Hub */}
        <a
          href="tel:+254711827149"
          className="w-12 h-14 bg-[#2B3990] text-white flex flex-col items-center justify-center pointer-events-auto shadow-xl hover:-translate-x-1 transition-transform border-y border-l border-white/10 group mb-[1px]"
        >
          <Phone className="h-5 w-5 mb-1" />
          <span className="text-[7px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity">Call</span>
        </a>

        {/* WhatsApp Hub */}
        <a
          href="https://wa.me/254711827149"
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-14 bg-[#25D366] text-white flex flex-col items-center justify-center pointer-events-auto shadow-xl hover:-translate-x-1 transition-transform border-y border-l border-white/10 group"
        >
          <MessageCircle className="h-6 w-6 mb-0.5" />
          <span className="text-[7px] font-black uppercase opacity-0 group-hover:opacity-100 transition-opacity">Chat</span>
        </a>
      </div>

      {/* Back to Top */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-10 right-10 z-50 w-12 h-12 bg-white text-[#2B3990] rounded-full flex items-center justify-center shadow-2xl shadow-black/20 hover:scale-110 transition-all active:scale-95 group border border-gray-100"
            aria-label="Back to top"
          >
            <ArrowUp className="h-6 w-6 group-hover:-translate-y-1 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Layout;
