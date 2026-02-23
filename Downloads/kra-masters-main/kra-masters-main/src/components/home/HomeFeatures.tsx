import { Link } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { useCountUp } from '@/hooks/useCountUp';
import { Button } from '@/components/ui/button';
import { ArrowRight, Shield, Users, Calculator, AlertTriangle, FileCheck, Scale, Zap, Sparkles, Clock, ShieldCheck, Heart, ClipboardCheck, Briefcase, TrendingUp, Landmark, BookOpen, UserCheck, Handshake, Target } from 'lucide-react';
import { motion } from 'framer-motion';

function StatCounter({ value, suffix, label, isVisible, delay }: { value: number; suffix: string; label: string; isVisible: boolean; delay: number }) {
  const count = useCountUp(value, 2000, isVisible);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="p-6 glass-card rounded-2xl flex flex-col items-center justify-center border-transparent hover:border-accent/20 transition-all group"
    >
      <h3 className="text-4xl font-black text-primary group-hover:text-accent transition-colors">
        {count}{suffix}
      </h3>
      <p className="text-[10px] uppercase tracking-widest font-black text-muted-foreground mt-2">{label}</p>
    </motion.div>
  );
}

export default function HomeFeatures() {
  const introAnim = useScrollAnimation(0.1);
  const whatWeDoAnim = useScrollAnimation(0.1);
  const whoWeAreAnim = useScrollAnimation(0.1);
  const supportAnim = useScrollAnimation(0.1);
  const whyChooseAnim = useScrollAnimation(0.1);

  const serviceGrid = [
    {
      icon: AlertTriangle,
      title: 'Tax Disputes',
      desc: 'Expert support in IRO, TAT, and ADR representation to resolve KRA challenges.',
      path: '/kra-tax-assessment',
      color: 'text-accent',
      bg: 'bg-accent/10',
      image: '/images/kenya-professionals-2.png'
    },
    {
      icon: Calculator,
      title: 'Accounting',
      desc: 'Ensure accurate financial records, tax compliance, and meticulous reporting.',
      path: '/accounting-services-in-kenya',
      color: 'text-primary',
      bg: 'bg-primary/10',
      image: '/images/kenya-professionals.png'
    },
    {
      icon: ClipboardCheck,
      title: 'Audit Services',
      desc: 'Trusted audits to enhance transparency, risk management, and compliance.',
      path: '/auditing-services-in-kenya',
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      image: '/images/kenya-audit.png'
    },
    {
      icon: Shield,
      title: 'Tax Advisory',
      desc: 'Maximize savings and reduce liabilities with tailored tax-saving strategies.',
      path: '/tax-advisory-services-in-kenya',
      color: 'text-accent',
      bg: 'bg-accent/10',
      image: '/images/kenya-tax-advisory.png'
    },
    {
      icon: BookOpen,
      title: 'Bookkeeping',
      desc: 'Reliable services to keep your financial records organized and tax-ready.',
      path: '/bookkeeping-services-in-kenya',
      color: 'text-primary',
      bg: 'bg-primary/10',
      image: '/images/kenya-bookkeeping.png'
    },
    {
      icon: Users,
      title: 'Payroll Services',
      desc: 'Handle salaries, PAYE, SHIF, AHL and NSSF compliance for smooth operations.',
      path: '/payroll-services-in-kenya',
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
      image: '/images/kenya-payroll.png'
    },
  ];

  const supportModules = [
    { id: '01', title: 'Pin Registration', desc: 'KRA PIN, VAT, PAYE, TOT, and Excise Duty registration services.', icon: UserCheck },
    { id: '02', title: 'KRA Return Filing', desc: 'Timely VAT, PAYE, Corporate Tax, and Withholding Tax returns.', icon: ClipboardCheck },
    { id: '03', title: 'Tax Advisory', desc: 'Tailored tax-saving strategies and legal compliance advice.', icon: Shield },
    { id: '04', title: 'Tax Audit Support', desc: 'Tax health checks and KRA audit assistance to prevent disputes.', icon: Shield },
    { id: '05', title: 'Tax Dispute Resolution', desc: 'Handling KRA objections, appeals, and tribunal cases.', icon: Scale },
    { id: '06', title: 'Bookkeeping', desc: 'Accurate financial records and tax-compliant accounting.', icon: BookOpen },
    { id: '07', title: 'Payroll Management', desc: 'PAYE, NHIF, and NSSF compliance and salary calculations.', icon: Users },
    { id: '08', title: 'KRA Tax Amnesty', desc: 'Negotiating tax waivers and settling outstanding liabilities.', icon: Handshake },
    { id: '09', title: 'Business Compliance', desc: 'Statutory deductions, annual returns, and corporate tax.', icon: ShieldCheck },
  ];

  return (
    <div className="bg-background">
      {/* Dynamic News Ticker */}
      <div className="bg-primary/5 border-y border-border py-4 overflow-hidden">
        <div className="animate-marquee flex whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-16 mx-8 text-[10px] uppercase tracking-[0.2em] font-black text-muted-foreground/60">
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> Authorized KRA Agent</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> ICPAK Certified Firm</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> VAT Compliance Experts</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-rose-500" /> SME Specialists since 2013</span>
              <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent" /> WhatsApp Support Available</span>
            </div>
          ))}
        </div>
      </div>

      {/* Intro Section: Best Tax Consultants */}
      <section ref={introAnim.ref} className="py-24 container mx-auto px-4 border-b border-border/30 bg-[radial-gradient(circle_at_top_right,rgba(43,57,144,0.02),transparent)]">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-10">
            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-[#2B3990] font-heading text-5xl md:text-7xl font-black tracking-tight leading-[0.95]"
              >
                Best <span className="text-accent italic block mt-2">Tax Consultants</span>
              </motion.h2>
            </div>

            <div className="space-y-8 text-gray-600 text-lg leading-relaxed relative">
              {/* Vertical accent line */}
              <div className="absolute -left-6 top-2 bottom-2 w-1 bg-accent/20 rounded-full" />

              <p>
                Gichuri & Partners is the <span className="font-bold text-gray-900 border-b-2 border-accent/20">Best Tax Consultants in Nairobi, Kenya</span>, specializing in KRA Tax Audits, KRA Tax Assessments, Bookkeeping, Payroll Services, and professional representation in <span className="text-accent font-bold uppercase text-xs tracking-widest bg-accent/5 px-2 py-1 rounded">KRA Independent Review of Objections</span> (IRO), <span className="text-accent font-bold uppercase text-xs tracking-widest bg-accent/5 px-2 py-1 rounded">Tax Appeal Tribunal</span> (TAT), and <span className="text-accent font-bold uppercase text-xs tracking-widest bg-accent/5 px-2 py-1 rounded">Alternative Dispute Resolution</span> (ADR).
              </p>
              <p className="font-medium text-gray-700">
                Our tax consultants helps you navigate <span className="font-bold text-[#2B3990]">KRA tax disputes</span>, manage tax liabilities, and develop effective <span className="font-bold text-[#2B3990]">tax planning strategies</span> tailored to your business needs while maximizing tax compliance and returns.
              </p>
              <p className="text-sm opacity-80 leading-loose">
                As the best tax consultants Nairobi, Kenya, we offer the best solutions for all businesses. We assist you with <span className="italic">auditing services, tax advisory, bookkeeping services, business services, payroll services, accounting services, KRA services</span>, and <span className="italic">business registration</span>.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center lg:items-end">
            <div className="text-center lg:text-right mb-16 relative">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
              <h3 className="text-gray-400 font-black text-2xl md:text-3xl uppercase tracking-[0.3em] leading-none mb-4">ESTABLISHED IN</h3>
              <div className="text-[#2B3990] font-black text-[10rem] md:text-[13rem] tracking-tighter leading-none select-none opacity-10 absolute -bottom-16 right-0 -z-10">2013</div>
              <div className="text-[#2B3990] font-black text-8xl md:text-9xl tracking-tighter leading-none relative">2013</div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 w-full">
              {[
                { label: 'Happy Customers', value: 10000, suffix: '+', icon: Heart, color: 'text-rose-500' },
                { label: 'Consultations', value: 25000, suffix: '+', icon: FileCheck, color: 'text-blue-500' },
                { label: 'Business Served', value: 5000, suffix: '+', icon: Briefcase, color: 'text-amber-500' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 bg-white border border-gray-100 rounded-[2rem] flex flex-col items-center text-center group hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-500"
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <stat.icon className={`w-7 h-7 ${stat.color} opacity-70`} />
                  </div>
                  <h3 className="text-4xl font-black text-gray-900 tracking-tighter">
                    {useCountUp(stat.value, 2000, introAnim.isVisible)}{stat.suffix}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mt-3">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Grid of Core Services */}
      <section ref={whatWeDoAnim.ref} className="py-32 bg-secondary/20 relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] w-8 bg-primary/30" />
                <span className="text-primary text-[10px] font-black uppercase tracking-[0.5em] block">Comprehensive Solutions</span>
              </div>
              <h2 className="font-heading text-6xl md:text-8xl font-black tracking-tighter leading-none text-gray-900 italic">How We <span className="text-primary not-italic">Support You</span></h2>
            </div>
            <Link to="/tax-appointment">
              <Button size="lg" className="h-16 px-12 rounded-full border-2 border-[#2B3990] text-[#2B3990] hover:bg-[#2B3990] hover:text-white font-bold text-lg group bg-transparent transition-all">
                Explore All Services <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform h-6 w-6" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {serviceGrid.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group relative"
              >
                {/* Glow Background Effect */}
                <div className={`absolute -inset-2 bg-gradient-to-br from-white to-transparent opacity-0 group-hover:opacity-100 blur-2xl transition-all duration-700 -z-10`} />

                <Link to={service.path} className="block h-full">
                  <div className="relative bg-white h-full p-12 rounded-[3rem] border border-gray-100 group-hover:border-[#2B3990]/20 transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(43,57,144,0.15)] flex flex-col items-start gap-10 overflow-hidden">

                    {/* Service Background Image (Reveals on Hover) */}
                    <div className="absolute inset-0 z-0">
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[2000ms] group-hover:scale-110 opacity-[0.03] group-hover:opacity-[0.15]"
                        style={{ backgroundImage: `url(${service.image})` }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-white via-white/95 to-transparent" />
                    </div>

                    {/* Decorative Background Pattern */}
                    <div className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none z-10">
                      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,#2B3990_1px,transparent_1px)] bg-[size:20px_20px]" />
                    </div>

                    {/* Profile Image Representation */}
                    <div className="w-28 h-28 rounded-3xl relative transition-all duration-700 group-hover:-translate-y-2 shadow-2xl overflow-hidden shadow-black/5 z-10 border-4 border-white">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>

                    {/* Content Section */}
                    <div className="space-y-6 flex-1 relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="h-[2px] w-8 bg-[#2B3990]/20 group-hover:w-16 group-hover:bg-[#E62C5B] transition-all duration-700" />
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 group-hover:text-[#E62C5B] transition-colors">Premium Service</span>
                      </div>
                      <h3 className="font-heading text-4xl font-black text-gray-900 group-hover:text-[#2B3990] transition-colors tracking-tighter leading-tight">{service.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-lg font-medium opacity-80 group-hover:opacity-100 transition-opacity">{service.desc}</p>
                    </div>

                    {/* Action Bar */}
                    <div className="w-full pt-10 mt-auto flex items-center justify-between border-t border-gray-50 group-hover:border-[#2B3990]/10 transition-colors relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#2B3990]">Active Tracker</span>
                      </div>
                      <div className="flex items-center gap-3 text-[#2B3990] font-bold text-sm">
                        <span className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-700 uppercase tracking-widest text-[10px]">Explore</span>
                        <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center group-hover:bg-[#2B3990] group-hover:text-white transition-all duration-700 shadow-sm group-hover:shadow-xl group-hover:shadow-[#2B3990]/20">
                          <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section ref={whoWeAreAnim.ref} className="py-32 container mx-auto px-4 overflow-hidden bg-[rgba(43,57,144,0.01)]">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Structured Frame with Pink Gradient Background */}
            <div className="relative aspect-[4/5] rounded-[4rem] rounded-tr-[1rem] rounded-bl-[1rem] overflow-hidden group shadow-2xl border-2 border-white p-3 bg-white">
              <div className="relative h-full w-full rounded-[3.5rem] rounded-tr-[0.5rem] rounded-bl-[0.5rem] overflow-hidden bg-gradient-to-b from-[#E62C5B] via-[#E8477A] to-[#F4A0B7]">
                {/* User's Provided Professional Image */}
                <img
                  src="/images/kenya-professionals.png"
                  alt="Gichuri & Partners Kenya Professional"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[3000ms] group-hover:scale-105"
                  style={{ filter: 'drop-shadow(0 30px 40px rgba(0,0,0,0.3))' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>
            </div>
            {/* Floating Info Box */}
            <div className="absolute -bottom-10 -right-6 p-10 bg-[#E62C5B] text-white rounded-[3rem] rounded-tr-none shadow-2xl max-w-xs transform hover:-translate-y-2 transition-transform duration-500 border border-white/20">
              <Sparkles className="text-[#FCD34D] mb-4 h-8 w-8" />
              <h4 className="text-2xl font-black mb-2 leading-tight tracking-tight">Expert Audit Defense</h4>
              <p className="text-white/80 text-xs font-bold uppercase tracking-widest leading-loose">Specializing in KRA disputes & statutory compliance since 2013.</p>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-[2px] w-12 bg-accent" />
                <span className="text-accent text-xs font-black uppercase tracking-[0.4em]">Establishment Authority</span>
              </div>
              <h2 className="text-glow font-heading text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-10">
                <span className="text-gray-300">Who</span> <span className="text-[#2B3990] block">We Are</span>
              </h2>
              <div className="space-y-8 text-gray-600 text-lg leading-relaxed font-normal">
                <p className="border-l-4 border-[#2B3990] pl-8 py-2 italic font-medium text-gray-800 bg-[#2B3990]/5 rounded-r-2xl">
                  Gichuri & Partners is one of the <span className="text-accent font-bold">best tax consultants</span> in Kenya that provides a diverse range of tax and business advisory services to unlock your business’s full potential.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-loose opacity-90">
                  <p>Our team of qualified experts and dedicated professionals is well-equipped to navigate the complex business and financial landscape in Kenya. As a top audit and tax consulting firm, our mission is to help businesses thrive and scale efficiently through expert strategies.</p>
                  <p>We work closely with our clients to foster growth, enhance profitability, and ensure sustainable success. With our deep understanding of SMEs and corporations, we tailor our audit, tax, and accounting services to your unique needs.</p>
                </div>
                <p className="text-gray-500 text-[13px] leading-relaxed max-w-2xl border-t border-gray-100 pt-8">
                  At Gichuri & Partners, we are driven by one purpose; to help your business achieve its full potential. In us, you find a trusted ally that stands with you in every aspect of your business. We offer services including <span className="font-bold text-[#2B3990]">auditing, bookkeeping, accounting, tax advisory, and business registration services</span>.
                </p>
              </div>
            </div>
            <Link to="/about-us">
              <Button size="lg" className="h-16 px-16 rounded-full bg-[#E62C5B] hover:bg-[#E62C5B]/90 text-white font-extrabold text-lg group shadow-xl shadow-red-500/20 transform hover:-translate-y-1 transition-all">
                About The Firm <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform h-6 w-6" />
              </Button>
            </Link>
          </div>
        </div>
      </section>


      {/* Support Modules 01-09 */}
      <section ref={supportAnim.ref} className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-glow font-heading text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter leading-tight italic">Ensuring Tax <span className="text-accent">Compliance</span></h2>
            <p className="text-white/40 text-xl font-medium max-w-2xl mx-auto">How we support businesses in Kenya with specialized consultancy.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {supportModules.map((module, i) => (
              <motion.div
                key={module.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-8 rounded-[2rem] bg-white/5 border border-white/10 hover:bg-white/10 hover:border-amber-500/30 transition-all duration-500"
              >
                <div className="flex items-center gap-6 mb-6">
                  <span className="text-4xl font-black text-white/10 group-hover:text-accent/20 transition-colors uppercase italic font-heading">{module.id}</span>
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center shadow-lg group-hover:bg-accent transition-all">
                    <module.icon className="text-accent group-hover:text-white h-6 w-6" />
                  </div>
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-3 group-hover:text-accent transition-colors">{module.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{module.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us: 4 Key Pillars */}
      <section ref={whyChooseAnim.ref} className="py-32 container mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-accent text-xs font-black uppercase tracking-[0.3em] mb-4 block">Our DNA</span>
          <h2 className="text-glow font-heading text-5xl md:text-7xl font-black tracking-tighter leading-none mb-10 italic">Why Choose <span className="text-primary italic">G&P?</span></h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'One-Stop Shop', icon: Briefcase, desc: 'Bookkeeping, tax management, and payroll services—all in one place.' },
            { title: 'Tax Saving', icon: Target, desc: 'Optimizing your tax strategy to streamline bookkeeping and minimize liabilities.' },
            { title: 'Satisfaction', icon: Heart, desc: '100% client satisfaction through transparency and meeting strict deadlines.' },
            { title: '100% Compliance', icon: ShieldCheck, desc: 'Staying updated with Kenya’s ever-changing tax landscape for your peace of mind.' },
          ].map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 glass-card rounded-[2.5rem] text-center flex flex-col items-center group cursor-default hover:border-amber-500/20 transition-all shadow-xl shadow-primary/5"
            >
              <div className="w-20 h-20 bg-primary/5 rounded-[2rem] flex items-center justify-center mb-8 group-hover:bg-accent group-hover:rotate-6 transition-all duration-500">
                <pillar.icon className="h-10 w-10 text-primary group-hover:text-white transition-colors" />
              </div>
              <h4 className="font-heading font-black text-2xl mb-4">{pillar.title}</h4>
              <p className="text-muted-foreground leading-relaxed">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
