import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const countries = [
    'Kenya', 'Tanzania', 'Uganda', 'Rwanda',
    'Egypt', 'Ethiopia', 'South Africa', 'Zambia',
    'Congo', 'Somalia', 'Morocco', 'Tunisia',
    'Nigeria', 'Ghana', 'Ivory Coast', 'Burundi',
    'Djibouti', 'Angola', 'Zimbabwe', 'Mauritius'
];

function PresenceMap() {
    return (
        <section className="relative py-24 bg-[#0A1121] overflow-hidden">
            {/* Background Grid Pattern */}
            <div
                className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '30px 30px' }}
            />

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left: Country List Box */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="bg-[#003057] p-8 md:p-12 rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5"
                    >
                        <div className="flex items-center gap-4 mb-10">
                            <MapPin className="text-[#FF8C00] h-10 w-10 fill-[#FF8C00]/20" />
                            <div className="flex flex-col">
                                <h2 className="text-white text-3xl font-black tracking-tighter uppercase mb-1 leading-none">African Presence</h2>
                                <div className="h-1 w-20 bg-[#FF8C00]" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
                            {countries.map((country) => (
                                <div
                                    key={country}
                                    className="bg-white py-3 px-1 text-center rounded-sm hover:translate-y-[-2px] transition-all cursor-default shadow-lg"
                                >
                                    <span className="text-[#003057] font-black text-[11px] uppercase tracking-tighter leading-none">{country}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: Africa Map Visualization */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="relative flex flex-col items-center py-10"
                    >
                        {/* Map SVG (Stylized Africa) */}
                        <div className="w-full max-w-[450px] relative">
                            {/* Realistic Africa Map Asset */}
                            <img
                                src="/images/africa-presence-map.png"
                                alt="African Presence Map"
                                className="w-full h-auto drop-shadow-[0_0_30px_rgba(255,140,0,0.1)] object-contain rounded-3xl z-10 relative saturate-150 contrast-125"
                            />

                            {/* Globe Wireframe Overlay (Behind) */}
                            <div className="absolute inset-[-10%] border border-white/5 rounded-full scale-110 pointer-events-none rotate-[20deg] z-0" />
                            <div className="absolute inset-[-10%] border border-white/5 rounded-full scale-125 -rotate-[30deg] pointer-events-none z-0" />
                        </div>

                        {/* Legend */}
                        <div className="mt-12 space-y-4 w-full max-w-[300px]">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-[#FF8C00] shadow-[0_0_10px_rgba(255,140,0,0.5)]" />
                                <span className="text-white/70 text-[10px] font-black uppercase tracking-widest leading-none">Ronalds Member Countries</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 bg-[#DC2626] shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
                                <span className="text-white/70 text-[10px] font-black uppercase tracking-widest leading-none">Allinial Global Member Countries</span>
                            </div>
                        </div>
                    </motion.div>

                </div>

                {/* Bottom Bar: Our Partners */}
                <div className="mt-24 relative overflow-hidden group max-w-max">
                    <Link to="/contact-us" className="inline-flex items-center transition-all duration-700">
                        <div className="bg-white py-5 px-10 flex items-center gap-4 shadow-2xl relative overflow-hidden group-hover:bg-[#FF8C00] transition-colors duration-500">
                            <div className="absolute bottom-0 left-0 w-full h-[4px] bg-[#FF8C00] group-hover:bg-white transition-colors" />
                            <span className="text-[#FF8C00] group-hover:text-white text-3xl font-black italic tracking-tighter">Our Partners</span>
                            <ArrowRight className="text-[#FF8C00] group-hover:text-white h-8 w-8 group-hover:translate-x-3 transition-transform duration-500" />
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default PresenceMap;
