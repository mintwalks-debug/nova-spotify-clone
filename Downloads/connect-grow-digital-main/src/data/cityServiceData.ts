export interface ServiceCityData {
    serviceId: string; // e.g. "on-page-seo"
    city: string; // "Jaipur"
    meta: {
        title: string;
        description: string;
    };
    hero: {
        heading: string;
        subheading: string;
    };
    subServices: string[]; // List of specific services (e.g. "Instagram Marketing")
    intro: string; // Brief intro text
}

export const cityServiceData: Record<string, ServiceCityData> = {
    // --- JAIPUR ---
    "on-page-seo-jaipur": {
        serviceId: "on-page-seo",
        city: "Jaipur",
        meta: {
            title: "On-Page SEO Services in Jaipur | Orbyza Digital Marketing",
            description: "Boost your Jaipur business rankings with professional On-Page SEO services. We optimize meta tags, content, and site structure for local dominance."
        },
        hero: {
            heading: "Professional On-Page SEO Services in Jaipur",
            subheading: "Optimize your website's core to rank higher on Google. Tailored strategies for Jaipur's local market."
        },
        subServices: [
            "Technical Site Audits",
            "Meta Tag Optimization",
            "Schema Markup Implementation",
            "Internal Linking Strategy",
            "Speed Optimization (Core Web Vitals)",
            "Image SEO & Alt Tags"
        ],
        intro: "In the competitive Jaipur market, having a website isn't enough. Our On-Page SEO services ensure that every pixel of your site is optimized for search engines and users alike. From analyzing your keyword density to fixing crawl errors, we handle the technical foundation of your growth."
    },
    "off-page-seo-jaipur": {
        serviceId: "off-page-seo",
        city: "Jaipur",
        meta: {
            title: "Off-Page SEO & Link Building Services in Jaipur | Orbyza",
            description: "Build authority with high-quality backlinks and Off-Page SEO in Jaipur. We help you gain trust and rankings through ethical link building."
        },
        hero: {
            heading: "Expert Off-Page SEO Services in Jaipur",
            subheading: "Build authority and trust. We help Jaipur businesses earn high-quality backlinks and digital PR coverage."
        },
        subServices: [
            "High-DA Link Building",
            "Local Citation Building",
            "Guest Posting Services",
            "Digital PR & Outreach",
            "Social Signals Optimization",
            "Competitor Backlink Analysis"
        ],
        intro: "Rankings aren't just about what's on your site; they're about how the web perceives you. Our Off-Page SEO strategies for Jaipur businesses focus on building genuine authority through ethical link acquisition and local community engagement."
    },
    "social-media-jaipur": {
        serviceId: "social-media",
        city: "Jaipur",
        meta: {
            title: "Social Media Marketing Agency in Jaipur | Instagram & Facebook Ads",
            description: "Engage your audience with top-tier Social Media Marketing in Jaipur. Instagram, Facebook, and LinkedIn experts driving real ROI."
        },
        hero: {
            heading: "Social Media Marketing Services in Jaipur",
            subheading: "From viral Instagram reels to targeted Facebook ads, we build brands that Jaipur talks about."
        },
        subServices: [
            "Instagram Marketing & Growth",
            "Facebook Ad Management",
            "Social Media Management Service",
            "Influencer Marketing",
            "LinkedIn B2B Lead Gen",
            "Creative Content Strategy"
        ],
        intro: "Jaipur is a visual city, and your brand needs to look the part. We create stunning social media campaigns that capture the essence of your brand and convert followers into loyal customers."
    },
    "ppc-advertising-jaipur": {
        serviceId: "ppc-advertising",
        city: "Jaipur",
        meta: {
            title: "PPC Management Services in Jaipur | Google Ads Experts",
            description: "Maximize your ROI with expert PPC Advertising in Jaipur. Google Ads and Social Media campaigns optimized for conversions."
        },
        hero: {
            heading: "Results-Driven PPC Advertising in Jaipur",
            subheading: "Stop wasting budget. Get instant leads with precision-targeted Google Ads campaigns."
        },
        subServices: [
            "Google Ads Management",
            "PPC Campaign Management",
            "Google PPC Services",
            "Remarketing & Retargeting",
            "Display Advertising",
            "Landing Page Optimization"
        ],
        intro: "When you need leads yesterday, PPC is the answer. Our Jaipur-based PPC experts manage your ad spend with sniper-like precision, ensuring you get the lowest Cost Per Acquisition (CPA) possible."
    },
    "content-marketing-jaipur": {
        serviceId: "content-marketing",
        city: "Jaipur",
        meta: {
            title: "Content Marketing Services in Jaipur | SEO Content Writing",
            description: "High-quality content that ranks and converts. Expert content writing and marketing services for Jaipur businesses."
        },
        hero: {
            heading: "Content Marketing Services in Jaipur",
            subheading: "Tell your story with authority. We create content that answers your customer's questions and builds trust."
        },
        subServices: [
            "SEO Content Writing",
            "Content Creation Service",
            "Website Content Service",
            "Blog Management",
            "Whitepapers & E-books",
            "Video Script Writing"
        ],
        intro: "Content is the fuel for your digital growth engine. Whether it's persuasive website copy or educational blog posts, our Jaipur content team delivers words that work."
    },

    // --- DELHI (Replicated structure with Delhi context) ---
    "on-page-seo-delhi": {
        serviceId: "on-page-seo",
        city: "Delhi",
        meta: {
            title: "On-Page SEO Services in Delhi | Orbyza Digital Marketing",
            description: "Advanced On-Page SEO for Delhi's competitive market. Optimize your site structure and content for maximum visibility."
        },
        hero: {
            heading: "Professional On-Page SEO Services in Delhi",
            subheading: "Technical excellence for high-performance websites. Compete in the Delhi NCR market with a flawless site foundation."
        },
        subServices: ["Technical Site Audits", "Meta Tag Optimization", "Schema Markup", "Internal Linking", "Core Web Vitals", "Image SEO"],
        intro: "In Delhi's saturated digital space, technical errors cost you money. Our On-Page SEO experts deep-dive into your site's architecture to ensure Google loves your website as much as your customers do."
    },
    "off-page-seo-delhi": {
        serviceId: "off-page-seo",
        city: "Delhi",
        meta: {
            title: "Off-Page SEO & Link Building Services in Delhi | Orbyza",
            description: "Authority building for Delhi enterprises. High-quality backlinks and Digital PR to boost your domain rating."
        },
        hero: {
            heading: "Expert Off-Page SEO Services in Delhi",
            subheading: "Build a fortress of authority. We secure premium backlinks and coverage for Delhi businesses."
        },
        subServices: ["High-DA Link Building", "Digital PR", "Guest Posting", "Competitor Analysis", "Local Citations", "Brand Mentions"],
        intro: "Dominate the SERPs in Delhi by building a robust backlink profile. We focus on acquiring links from relevant, high-authority domains that signal trust to search engines."
    },
    // ... (Social/PPC/Content for Delhi would follow similar patterns - abbreviated for this file to save space but assuming logic holds)
    "social-media-delhi": {
        serviceId: "social-media",
        city: "Delhi",
        meta: { title: "Social Media Agency Delhi", description: "Top Social Media Marketing in Delhi." },
        hero: { heading: "Social Media Marketing Services in Delhi", subheading: "Engage Delhi's massive audience." },
        subServices: ["Instagram Marketing", "Facebook Ads", "LinkedIn B2B", "Influencer Campaigns", "Social Management", "Creative Strategy"],
        intro: "From South Delhi luxury to Gurgaon corporate, our social strategies cover the entire spectrum of Delhi's diverse audience."
    },


    // --- BANGALORE (Replicated structure with Bangalore context) ---
    "on-page-seo-bangalore": {
        serviceId: "on-page-seo",
        city: "Bangalore",
        meta: {
            title: "On-Page SEO Services in Bangalore | Orbyza Digital Marketing",
            description: "Technical SEO for Bangalore's SaaS and Tech startups. Optimize for speed, mobile, and user intent."
        },
        hero: {
            heading: "Professional On-Page SEO Services in Bangalore",
            subheading: "Code-perfect SEO for the tech capital. We optimize for speed, scale, and semantics."
        },
        subServices: ["Technical Audits", "React/Next.js SEO", "Schema Markup", "Programmatic SEO", "Core Web Vitals", "Mobile Optimization"],
        intro: "Bangalore's tech-savvy audience demands a fast, seamless web experience. Our On-Page optimization ensures your tech stack is perfectly aligned with Google's ranking algorithms."
    },
    // ... (Adding a generic fallback or other services as needed)
};
