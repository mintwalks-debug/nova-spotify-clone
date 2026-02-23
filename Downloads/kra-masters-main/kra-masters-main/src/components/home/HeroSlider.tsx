import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    title: "Best Tax Consultants in Nairobi, Kenya.",
    subtitle: "We Handle Taxes, You Handle Business.",
    image: "/images/kenya-professionals.png", // Diverse Kenyan professional team
  },
  {
    title: "The #1 Choice for KRA Tax Audits.",
    subtitle: "Expert support in IRO, TAT, and ADR representation.",
    image: "/images/kenya-professionals-2.png", // Male Kenyan corporate executive
  },
  {
    title: "Elite Financial Mastery in Kenya.",
    subtitle: "100% Tax & Statutory Compliance Guaranteed.",
    image: "/images/who-we-are.png", // Kenyan woman professional
  },
];

function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 bg-[#E62C5B]">
      {/* Background Slider Implementation */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-x-0 bottom-0 top-0 bg-no-repeat bg-contain bg-center lg:bg-right-bottom lg:mr-[10%] pointer-events-none"
              style={{
                backgroundImage: `url(${slides[currentSlide].image})`,
                filter: 'drop-shadow(0 20px 50px rgba(0,0,0,0.3))'
              }}
            />
            {/* Artistic Overlay Gradients */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#E62C5B] via-[#E62C5B]/80 to-transparent lg:from-[#E62C5B] lg:via-[#E62C5B]/20 lg:to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Static Design Elements */}
        <div className="absolute inset-0 bg-[#E62C5B]/40 lg:bg-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 py-20 flex flex-col lg:flex-row items-center justify-between gap-12">
        {/* Left Side: Dynamic Content */}
        <div className="max-w-2xl text-white">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-heading text-5xl md:text-8xl font-black leading-[0.9] mb-8 tracking-tighter drop-shadow-2xl">
                {slides[currentSlide].title.split(' ').map((word, i) => (
                  <span key={i} className={word === 'Kenya.' || word === 'Audits.' || word === 'Kenya.' ? 'text-white block mt-2 opacity-90' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </h1>
              <p className="text-xl md:text-3xl mb-12 italic font-bold opacity-90 tracking-tight">
                {slides[currentSlide].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/tax-appointment">
                  <button className="px-10 py-5 bg-white text-[#E62C5B] rounded-lg font-black text-xl shadow-2xl hover:bg-[#2B3990] hover:text-white transition-all transform hover:-translate-y-1">
                    Book A Free Consultation
                  </button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slide Indicators */}
          <div className="flex gap-3 mt-12">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 transition-all duration-500 rounded-full ${i === currentSlide ? 'w-12 bg-white' : 'w-3 bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
        </div>

        {/* Right Side: Floating Form (Remains Static for UX) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full lg:max-w-[480px]"
        >
          <div className="bg-[#1E293B]/95 backdrop-blur-2xl p-10 rounded-[3rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.6)] border border-white/10 relative overflow-hidden ring-1 ring-white/20">
            <div className="absolute top-0 left-0 right-0 h-44 bg-[#E62C5B] -z-10" />

            <div className="mb-10 text-white relative">
              <h2 className="text-5xl font-black mb-2 tracking-tighter">Let's Talk</h2>
              <p className="text-white/80 font-black uppercase tracking-[0.3em] text-[10px]">Free Consultation</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
              <Input placeholder="Name" className="h-14 bg-white border-transparent text-gray-900 rounded-xl font-bold" />
              <div className="flex gap-2">
                <div className="w-24 h-14 bg-white rounded-xl flex items-center justify-center text-gray-900 font-black shrink-0">🇰🇪 +254</div>
                <Input placeholder="Mobile Number" className="h-14 bg-white border-transparent text-gray-900 rounded-xl font-bold flex-1" />
              </div>
              <Input type="email" placeholder="Email" className="h-14 bg-white border-transparent text-gray-900 rounded-xl font-bold" />
              <Input placeholder="Company Name" className="h-14 bg-white border-transparent text-gray-900 rounded-xl font-bold" />
              <div className="relative">
                <select className="w-full h-14 bg-white border-transparent text-gray-900 rounded-xl px-4 font-bold appearance-none focus:ring-2 focus:ring-[#E62C5B]/20">
                  <option>What Services Are You Looking?</option>
                  <option>Audit Assurance</option>
                  <option>Tax Advisory</option>
                  <option>Bookkeeping Management</option>
                  <option>Payroll Compliance</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>

              <div className="bg-[#F9F9F9] p-5 rounded-xl flex items-center justify-between border border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 border-2 border-gray-300 rounded-md" />
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">I'm not a robot</span>
                </div>
                <div className="text-center">
                  <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" className="h-8 w-8 opacity-40 mx-auto" alt="reCAPTCHA" />
                  <span className="text-[6px] text-gray-400 font-bold">Privacy - Terms</span>
                </div>
              </div>

              <Button className="w-full h-16 bg-[#E62C5B] hover:bg-[#E62C5B]/90 text-white font-black text-xl transition-all shadow-2xl rounded-xl uppercase tracking-tighter">
                Request A Callback Now
              </Button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Slider Controls Hint */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-8 text-white/30">
        <div className="w-24 h-[1px] bg-white/20" />
        <span className="text-[10px] font-black uppercase tracking-[0.4em]">Scroll Down</span>
        <div className="w-24 h-[1px] bg-white/20" />
      </div>
    </section>
  );
}

export default HeroSlider;
