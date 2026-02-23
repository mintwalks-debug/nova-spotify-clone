import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star, Quote, ChevronLeft, ChevronRight, Landmark, Phone, MessageCircle, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    name: 'Serah Kariuki',
    role: 'DENTIST',
    image: '/images/who-we-are.png', // Woman with braids
    quote: 'The best tax consultants in Kenya. They handle every KRA matter with extreme professionalism, giving me peace of mind.'
  },
  {
    name: 'Peter Maina',
    role: 'ENTERPRENUER',
    image: '/images/kenya-professionals-2.png', // Man in suit
    quote: 'Gichuri & Partners helped us navigate a complex KRA audit and saved our business from huge liabilities.'
  },
  {
    name: 'Wambui Maina',
    role: 'CONTRACTOR',
    image: '/images/kenya-professionals.png', // Second professional woman
    quote: 'Meticulous bookkeeping and timely tax filings. I highly recommend them for any business looking for 100% compliance.'
  },
  {
    name: 'Kelvin Wairagu',
    role: 'DESIGNER',
    image: '/images/kenya-professionals-2.png', // Second professional man
    quote: 'Efficient and reliable. Their PAYE and statutory filing services are seamless. Truly the elite choice for SMEs.'
  },
];

const faqs = [
  { q: "Can I file all returns on iTax?", a: "Yes you can. First, you need to login into the system then go to the returns tab and select file return and download the return. You need to fill the return offline before you generate a zipped file that you will upload." },
  { q: "What is a waiver application?", a: "A waiver application is a formal request to KRA to forgive penalties and interest on late tax payments, usually based on valid grounds like financial hardship or system errors." },
  { q: "How do I apply for TCC in iTax?", a: "You apply for a Tax Compliance Certificate (TCC) by logging into iTax, navigating to the Certificates tab, and selecting Apply for TCC. Your accounts must be in order to be approved." },
  { q: "How do tax assessments arise?", a: "Tax assessments often arise from KRA audits, desk reviews, or discrepancies found between your filed returns and third-party data or eTIMS records." },
  { q: "Are employee benefits taxable?", a: "Yes, most employee benefits (non-cash benefits) exceeding KES 3,000 per month are taxable as part of employment income and should be included in PAYE calculations." },
];

const trustAgencies = [
  { name: 'NTSA', logo: 'Ntsa' },
  { name: 'Keninvest', logo: 'Keninvest' },
  { name: 'NSSF', logo: 'Nssf' },
  { name: 'SHA', logo: 'Sha' },
  { name: 'BRS', logo: 'Brs' },
];

const homeBlogs = [
  { title: "Timeline and Costs of KRA Tax Appeals in Kenya", date: "Feb 12, 2026", cat: "KRA Tax Appeal Tribunal" },
  { title: "KRA Tax Appeal Tribunal vs ADR", date: "Feb 11, 2026", cat: "KRA Tax Appeal Tribunal" },
  { title: "How Tax Advisory Services Can Save Your Business Money", date: "Feb 1, 2026", cat: "Tax Advisory Services" },
];

function HomeSocial() {
  const testimonials_anim = useScrollAnimation(0.1);
  const faq_anim = useScrollAnimation(0.1);
  const trust_anim = useScrollAnimation(0.1);
  const blogs_anim = useScrollAnimation(0.1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [startIndex, setStartIndex] = useState(0);

  const nextTestimonials = () => setStartIndex((prev) => (prev + 1) % testimonials.length);
  const prevTestimonials = () => setStartIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="bg-background">

      {/* ELITE GRADIENT TESTIMONIALS (Matches User Screenshot) */}
      <section ref={testimonials_anim.ref} className="py-32 bg-gradient-to-r from-[#1E293B] via-[#2B3990] to-[#E62C5B] relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="font-heading text-6xl md:text-7xl font-black text-white mb-6 tracking-tighter shadow-sm">Client Testimonials</h2>
          <p className="text-white font-medium text-xl mb-20 opacity-90">Take a look at what our esteemed clients say about us!</p>

          <div className="relative max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  className="flex flex-col items-center group"
                >
                  <div className="relative mb-10">
                    <div className="w-56 h-64 rounded-2xl overflow-hidden border-[6px] border-[#2B3990]/30 shadow-2xl relative transition-transform duration-500 group-hover:scale-105">
                      <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    </div>
                    {/* Double Quote Overlap - Matches Screenshot */}
                    <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                      <div className="bg-white px-4 py-2 shadow-2xl rounded-lg">
                        <Quote size={32} className="text-gray-400 fill-gray-400" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <h4 className="text-white font-black text-2xl mb-1 tracking-tight">{t.name}</h4>
                    <p className="text-white/70 font-black text-xs tracking-widest uppercase">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="absolute -left-16 top-1/2 -translate-y-1/2 hidden xl:block">
              <button onClick={prevTestimonials} className="text-white bg-white/10 hover:bg-white/30 w-14 h-14 flex items-center justify-center rounded-full transition-all backdrop-blur-md border border-white/20">
                <ChevronLeft size={32} />
              </button>
            </div>
            <div className="absolute -right-16 top-1/2 -translate-y-1/2 hidden xl:block">
              <button onClick={nextTestimonials} className="text-white bg-white/10 hover:bg-white/30 w-14 h-14 flex items-center justify-center rounded-full transition-all backdrop-blur-md border border-white/20">
                <ChevronRight size={32} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Link to Agencies */}
      <section ref={trust_anim.ref} className="py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-100 to-transparent" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8">
            <Landmark size={14} /> Official Strategic Partners
          </div>
          <h2 className="font-heading text-4xl md:text-6xl font-black mb-6 tracking-tight text-gray-900 leading-[0.95]">Your Trusted Link to <span className="text-primary italic">All Government Agencies</span></h2>
          <p className="text-gray-500 text-xl mb-20 max-w-2xl mx-auto leading-relaxed">Seamless collaboration with government agencies — ensuring 100% compliance without the stress.</p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-12 md:gap-8 items-center justify-center">
            {trustAgencies.map(agency => (
              <motion.div
                key={agency.name}
                whileHover={{ y: -5 }}
                className="flex flex-col items-center gap-6 group p-8 rounded-[2.5rem] bg-gray-50/50 border border-transparent hover:border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                <div className="w-20 h-20 rounded-2xl bg-white shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-gray-50">
                  <Landmark className="h-10 w-10 text-primary opacity-20 group-hover:opacity-100 group-hover:text-accent transition-all duration-500" />
                </div>
                <span className="font-heading font-black text-xs uppercase tracking-widest text-gray-400 group-hover:text-primary transition-colors">{agency.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section ref={faq_anim.ref} className="py-32 bg-secondary/20 border-y border-border/30">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <div className="sticky top-32">
                <span className="text-accent text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Knowledge Base</span>
                <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black tracking-tighter mb-8 leading-[0.9]">Common <span className="text-primary block">Queries</span></h2>
                <p className="text-gray-500 text-lg leading-relaxed mb-10">Have questions about KRA audits or tax compliance? Our experts have compiled some answers.</p>
                <Link to="/contact-us">
                  <Button size="lg" className="h-14 px-8 bg-[#2B3990] text-white font-bold rounded-full group shadow-lg shadow-blue-900/10">
                    Ask Something Else <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:w-2/3 space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className={`rounded-[2rem] overflow-hidden border transition-all duration-500 ${openFaq === i ? 'border-primary/20 bg-white shadow-2xl' : 'border-gray-100 bg-white/50 hover:bg-white'}`}>
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full p-8 flex items-center justify-between text-left group"
                  >
                    <span className={`font-heading font-bold text-xl md:text-2xl transition-colors duration-500 ${openFaq === i ? 'text-primary' : 'text-gray-900 group-hover:text-primary'}`}>{faq.q}</span>
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${openFaq === i ? 'bg-primary text-white rotate-180' : 'bg-gray-100 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'}`}>
                      <ChevronDown size={20} />
                    </div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="p-8 pt-0 text-gray-600 text-[17px] leading-relaxed border-t border-gray-50 bg-gray-50/30">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* News & Blogs */}
      <section ref={blogs_anim.ref} className="py-32 container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-accent/30" />
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.5em] block">Industry Insights</span>
            </div>
            <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter leading-none mb-6">Expert <span className="text-primary italic">Perspectives</span></h2>
            <p className="text-gray-500 text-xl leading-relaxed">Stay updated with the latest constitutional and financial shifts in Kenya.</p>
          </div>
          <Link to="/blogs">
            <Button variant="outline" className="h-16 px-12 rounded-full border-2 border-gray-200 text-gray-900 font-bold text-lg group hover:border-[#2B3990] hover:text-[#2B3990] transition-all bg-transparent">
              View All Insights <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform h-6 w-6" />
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {homeBlogs.map((blog, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-[3rem] p-10 flex flex-col h-full border border-gray-100 hover:border-primary/20 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(43,57,144,0.1)]"
            >
              <div className="mb-8 flex items-center justify-between">
                <span className="px-4 py-1.5 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-widest rounded-full">{blog.cat}</span>
                <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{blog.date}</span>
              </div>
              <h3 className="font-heading text-3xl font-bold mb-10 group-hover:text-primary transition-colors leading-tight tracking-tight">{blog.title}</h3>
              <Link to="/blogs" className="mt-auto inline-flex items-center gap-4 text-primary font-black text-xs uppercase tracking-[0.2em] group/btn">
                <span className="relative overflow-hidden h-4 block">
                  <span className="block group-hover/btn:-translate-y-full transition-transform duration-500">Read Article</span>
                  <span className="block absolute inset-0 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 text-accent">Full Access</span>
                </span>
                <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform duration-500" />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Final Premium CTA Bar */}
      <section className="py-24 bg-gradient-to-r from-[#1E293B] via-[#2B3990] to-[#E62C5B] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-[0.05] mix-blend-overlay" />
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 relative z-10">
          <div className="flex items-center gap-6 group cursor-pointer">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center group-hover:bg-white group-hover:text-[#2B3990] transition-all duration-700 shadow-2xl border border-white/10">
              <Phone className="h-10 w-10 transition-transform duration-700" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/50 mb-1">Direct Line</p>
              <p className="text-3xl font-black tracking-tighter leading-none">+254 711 827 149</p>
            </div>
          </div>
          <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
            <div className="w-20 h-20 bg-[#25D366]/20 backdrop-blur-md rounded-3xl flex items-center justify-center group-hover:bg-[#25D366] transition-all duration-700 shadow-2xl border border-[#25D366]/20">
              <MessageCircle className="h-10 w-10 text-white transition-transform duration-700" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.4em] font-black text-white/50 mb-1">WhatsApp Hub</p>
              <p className="text-3xl font-black tracking-tighter leading-none">+254 711 827 149</p>
            </div>
          </a>
        </div>
      </section>

    </div>
  );
}

export default HomeSocial;
