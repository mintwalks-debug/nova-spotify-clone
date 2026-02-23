import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Facebook, Twitter, Linkedin, Instagram, Youtube, MessageCircle, ChevronRight, Award, ShieldCheck, Star, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from './Logo';

function Footer() {
  return (
    <footer className="relative bg-white">
      {/* 1. Elite Service & Certification Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-[#172554] via-[#2B3990] to-[#E62C5B] py-20 px-4">
        {/* Repeating Logo Pattern Overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 400 300' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 220L75 220L82 170L57 170Z' fill='white' /%3E%3Cpath d='M90 220L120 220L130 130L100 130Z' fill='white' /%3E%3Cpath d='M135 220L170 220L185 80L150 80Z' fill='white' /%3E%3Cpath d='M40 230L140 285L380 40' stroke='white' stroke-width='28' stroke-linecap='round' stroke-linejoin='round' /%3E%3C/svg%3E")`,
            backgroundSize: '80px auto'
          }}
        />

        <div className="container mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">

            {/* Left: Action & Certifications */}
            <div className="lg:col-span-3 space-y-10">
              <Link to="/tax-appointment" className="block">
                <div className="bg-white px-8 py-4 border-2 border-[#1E293B] text-center hover:bg-gray-50 transition-colors shadow-lg">
                  <span className="text-[#2B3990] font-black text-lg tracking-tight">Book A Free Consultation</span>
                </div>
              </Link>

              <div className="grid grid-cols-2 gap-4">
                {/* 1. Best Workplaces */}
                <div className="bg-[#1E293B] p-3 shadow-2xl border border-white/10">
                  <div className="bg-white p-2 flex flex-col items-center justify-center text-center h-full">
                    <div className="text-[10px] font-black text-gray-900 leading-none mb-1">Best Workplaces™</div>
                    <div className="bg-[#E62C5B] text-white text-[6px] font-bold px-1 py-0.5 mb-1">Great Place To Work</div>
                    <div className="text-[7px] font-black text-gray-800">KENYA 2024</div>
                  </div>
                </div>
                {/* 2. Superbrands */}
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-[#FCD34D] rounded-full flex flex-col items-center justify-center text-center border-[3px] border-white shadow-xl">
                    <span className="text-[8px] font-black text-[#2B3990] leading-none">Awarded</span>
                    <span className="text-[10px] font-black text-[#2B3990] leading-none uppercase">Superbrands</span>
                    <span className="text-[6px] font-bold text-[#2B3990]/60 italic">2023-2024</span>
                  </div>
                </div>
                {/* 3. ISO Certified */}
                <div className="flex items-center justify-center">
                  <div className="w-20 h-20 bg-[#FCD34D] rounded-full flex flex-col items-center justify-center text-center border-[3px] border-white shadow-xl p-1">
                    <span className="text-[8px] font-black text-gray-900 leading-none">CERTIFIED</span>
                    <div className="h-[1px] w-8 bg-gray-900/20 my-1" />
                    <span className="text-[9px] font-black text-gray-900 uppercase">ISO 9001:2015</span>
                  </div>
                </div>
                {/* 4. Global Awards */}
                <div className="bg-[#2B3990] p-3 shadow-2xl border border-white/10">
                  <div className="flex flex-col items-center justify-center text-center h-full">
                    <div className="text-[6px] font-black text-white/60 uppercase mb-1">GLOBAL BUSINESS AWARDS</div>
                    <div className="text-[10px] font-black text-[#FCD34D]">WINNER</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Link Columns */}
            <div className="lg:col-span-9 grid grid-cols-2 md:grid-cols-4 gap-8">
              {/* Advisory */}
              <div className="text-white">
                <h4 className="font-heading font-black text-2xl mb-8 tracking-tight border-b-2 border-white/20 pb-2 inline-block">Advisory</h4>
                <ul className="space-y-3 text-[13px] font-bold opacity-90">
                  {['Tax Advisory', 'KRA Tax Agent', 'Payroll Services', 'Auditing Services', 'Accounting Services', 'Business Registration', 'Bookkeeping Services'].map(item => (
                    <li key={item}><Link to="#" className="hover:translate-x-1 transition-transform inline-block whitespace-nowrap">{item}</Link></li>
                  ))}
                </ul>
              </div>
              {/* KRA Services */}
              <div className="text-white">
                <h4 className="font-heading font-black text-2xl mb-8 tracking-tight border-b-2 border-white/20 pb-2 inline-block">KRA Services</h4>
                <ul className="space-y-3 text-[13px] font-bold opacity-90">
                  {['KRA Audit', 'Tax Appeal', 'Tax Compliance', 'KRA Assessments', 'KRA Waiver Letter', 'E-tims Registration', 'KRA Pin Registration'].map(item => (
                    <li key={item}><Link to="#" className="hover:translate-x-1 transition-transform inline-block whitespace-nowrap">{item}</Link></li>
                  ))}
                </ul>
              </div>
              {/* Return Filing */}
              <div className="text-white">
                <h4 className="font-heading font-black text-2xl mb-8 tracking-tight border-b-2 border-white/20 pb-2 inline-block">Return Filing</h4>
                <ul className="space-y-3 text-[13px] font-bold opacity-90">
                  {['iTax Return', 'Income Tax Returns', 'Turnover Tax Returns', 'Monthly Rental Income', 'Capital Gains Tax return', 'Value Added Tax Returns', 'Digital Service Tax Returns'].map(item => (
                    <li key={item}><Link to="#" className="hover:translate-x-1 transition-transform inline-block whitespace-nowrap">{item}</Link></li>
                  ))}
                </ul>
              </div>
              {/* Our Firm */}
              <div className="text-white">
                <h4 className="font-heading font-black text-2xl mb-8 tracking-tight border-b-2 border-white/20 pb-2 inline-block">Our Firm</h4>
                <ul className="space-y-3 text-[13px] font-bold opacity-90">
                  {['Blogs', 'About Us', 'Tax News', 'Privacy Policy', 'Appointment', 'PAYE Calculator', 'digital service tax returns', 'monthly rental income'].map((item, idx) => (
                    <li key={idx}><Link to="#" className="hover:translate-x-1 transition-transform inline-block whitespace-nowrap">{item}</Link></li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. Professional Contact Bar */}
      <div className="bg-white py-16 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 items-center">
            {/* Logo Section */}
            <div className="lg:col-span-1">
              <Link to="/">
                <Logo className="scale-110 origin-left" />
              </Link>
            </div>

            {/* Address */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-[#E62C5B] transition-colors duration-500">
                <MapPin className="text-[#E62C5B] group-hover:text-white transition-colors" size={20} />
              </div>
              <div>
                <h5 className="font-black text-[11px] tracking-[0.2em] uppercase text-gray-900 mb-1">Address</h5>
                <p className="text-gray-500 text-xs font-bold leading-tight uppercase">College House, University Way, Nairobi.</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-[#E62C5B] transition-colors duration-500">
                <Phone className="text-[#E62C5B] group-hover:text-white transition-colors" size={20} />
              </div>
              <div>
                <h5 className="font-black text-[11px] tracking-[0.2em] uppercase text-gray-900 mb-1">Phone</h5>
                <p className="text-gray-500 text-xs font-bold leading-tight uppercase">+254 711 82 71 49 / +254 702 13 13 13</p>
              </div>
            </div>

            {/* Contacts */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-[#E62C5B] transition-colors duration-500">
                <Mail className="text-[#E62C5B] group-hover:text-white transition-colors" size={20} />
              </div>
              <div>
                <h5 className="font-black text-[11px] tracking-[0.2em] uppercase text-gray-900 mb-1">Contacts</h5>
                <p className="text-gray-500 text-xs font-bold leading-tight uppercase">info@gichuripartners.com</p>
              </div>
            </div>

            {/* Working Hours */}
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center shrink-0 group-hover:bg-[#E62C5B] transition-colors duration-500">
                <Clock className="text-[#E62C5B] group-hover:text-white transition-colors" size={20} />
              </div>
              <div>
                <h5 className="font-black text-[11px] tracking-[0.2em] uppercase text-gray-900 mb-1">Working Hours</h5>
                <p className="text-gray-500 text-xs font-bold leading-tight uppercase">Mon – Fri: 8:00 – 18:00</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
