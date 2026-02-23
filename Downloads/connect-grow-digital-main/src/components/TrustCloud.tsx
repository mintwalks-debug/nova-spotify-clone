const TrustCloud = () => {
    const industries = [
        "SaaS & Tech", "Real Estate", "Healthcare", "E-commerce", "FinTech", "Education", "Legal Services", "Automotive"
    ];

    return (
        <section className="py-12 border-y border-white/5">
            <div className="container mx-auto px-4 text-center">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.5em] mb-8 block">
                    Trusted by Global Leaders Across Industries
                </span>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 hover:opacity-80 transition-opacity duration-700">
                    {industries.map((industry, i) => (
                        <span key={i} className="text-lg md:text-xl font-black text-white tracking-tighter whitespace-nowrap">
                            {industry}
                        </span>
                    ))}
                </div>

                <div className="mt-8 flex justify-center gap-4">
                    {['USA', 'UK', 'EU', 'INDIA'].map((region, i) => (
                        <div key={i} className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-[8px] font-bold text-white/40">
                            <div className="w-1 h-1 rounded-full bg-secondary"></div>
                            {region} MARKET READY
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TrustCloud;
