export interface CityData {
    city: string;
    slug: string;
    meta: {
        title: string;
        description: string;
    };
    hero: {
        heading: string;
        subheading: string;
    };
    intro: {
        heading: string;
        content: string[]; // Array of paragraphs
    };
    features: {
        heading: string;
        items: { title: string; description: string }[];
    };
    localCaseStudy: {
        title: string;
        clientType: string;
        result: string;
        description: string;
        stats: { label: string; value: string }[];
    };
    testimonials: {
        name: string;
        role: string;
        company: string;
        content: string;
        rating: number;
    }[];
    mapEmbedUrl: string;
    schema: {
        streetAddress: string;
        addressLocality: string;
        addressRegion: string;
        postalCode: string;
        telephone: string;
    };
}

export const cityData: Record<string, CityData> = {
    Jaipur: {
        city: "Jaipur",
        slug: "jaipur",
        meta: {
            title: "Best Digital Marketing Agency in Jaipur | SEO & Social Media Experts",
            description: "Looking for top-rated digital marketing services in Jaipur? Orbyza helps local businesses grow with jewelry, tourism, and real estate focused SEO."
        },
        hero: {
            heading: "Dominate the Pink City Market",
            subheading: "From Johari Bazaar to Malviya Nagar, we help Jaipur businesses scale with data-driven digital strategies."
        },
        intro: {
            heading: "Why Jaipur Businesses Need a Digital Edge",
            content: [
                "Jaipur is no longer just a tourist hub; it's a rapidly evolving business ecosystem. With the rise of D2C jewelry brands, handicraft exporters, and tech startups in areas like Sitapura and Malviya Nagar, the competition is fierce. To stand out, you need more than just a website—you need a digital dominance strategy.",
                "At Orbyza, we understand the local nuances of the Jaipur market. We know that a jewelry brand needs a visual-heavy Instagram strategy, while a manufacturing unit in VKI needs robust B2B SEO. Our team crafts bespoke campaigns that resonate with the local culture while targeting global audiences.",
                "Whether you are a heritage hotel looking for high-net-worth travelers or a startup aiming for Series A funding, our digital marketing solutions are tailored to your specific growth stage. We don't just promise traffic; we promise revenue."
            ]
        },
        features: [
            { title: "Jewelry & Handicraft SEO", description: "Specialized e-commerce SEO to help Jaipur's famous jewelry and artifact brands sell globally." },
            { title: "Hospitality Marketing", description: "Targeted campaigns for hotels and resorts to attract international tourists." },
            { title: "Local Store Optimization", description: "Hyper-local SEO to drive foot traffic to your showroom in Raja Park or MI Road." }
        ],
        localCaseStudy: {
            title: "Scaling a Jaipur Jewelry Brand",
            clientType: "Legacy Jewelry Retailer",
            result: "300% Increase in International Sales",
            description: "A 50-year-old jewelry brand in Jaipur was struggling to move beyond their showroom sales. We implemented a Shopify-based SEO strategy and high-end Instagram marketing campaign targeting the US and UK markets.",
            stats: [
                { label: "Revenue Growth", value: "300%" },
                { label: "ROAS", value: "8.5x" },
                { label: "Traffic", value: "50k+" }
            ]
        },
        testimonials: [
            { name: "Rahul Agarwal", role: "Owner", company: "Gemstone Exports", content: "Orbyza understood our need to target B2B buyers in Europe. Their SEO strategy got us leads that we used to chase at trade shows.", rating: 5 },
            { name: "Priya Shekhawat", role: "Marketing Head", company: "Royal Heritage Hotel", content: "Our direct bookings went up by 40% within 3 months of working with their social media team.", rating: 5 }
        ],
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113844.25056779383!2d75.72051688647572!3d26.8851416799049!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396c4adf4c57e281%3A0xce1c63a0cf22e09!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1707000000000!5m2!1sen!2sin",
        schema: {
            streetAddress: "Tonk Road, Malviya Nagar",
            addressLocality: "Jaipur",
            addressRegion: "Rajasthan",
            postalCode: "302017",
            telephone: "+91-7297016879"
        }
    },
    Delhi: {
        city: "Delhi",
        slug: "delhi",
        meta: {
            title: "Top Digital Marketing Agency in Delhi NCR | Corporate & Retail SEO",
            description: "Orbyza delivers high-impact digital marketing for Delhi's competitive market. Expert SEO, PPC, and Brand Management for Connaught Place to Gurgaon."
        },
        hero: {
            heading: "Win the Capital's Competitive Market",
            subheading: "From Connaught Place to Cyber Hub, we help Delhi NCR businesses capture market share with aggressive digital strategies."
        },
        intro: {
            heading: "Navigating Delhi's Digital Landscape",
            content: [
                "Delhi NCR is the most competitive digital battlefield in India. With thousands of businesses vying for attention, generic marketing simply disappears in the noise. To win in Delhi, you need a strategy that is bold, data-backed, and relentlessly optimized.",
                "We specialize in high-stakes SEO and performance marketing for Delhi's corporate giants and retail powerhouses. Whether you are a legal firm in South Delhi needing reputation management or a D2C brand in Gurgaon scaling rapid delivery, our strategies are built for speed and scale.",
                "Our team understands the pulse of the Delhi consumer—fast-paced, value-driven, and mobile-first. We optimize your digital presence to capture intent at the exact moment of decision, ensuring you don't just get clicks, but customers."
            ]
        },
        features: [
            { title: "Corporate Reputation Management", description: "Protecting and enhancing brand image for high-profile Delhi firms." },
            { title: "Hyper-Local Delivery SEO", description: "Optimization for quick-commerce and local service delivery across NCR." },
            { title: "Enterprise B2B Lead Gen", description: "LinkedIn and Email marketing strategies for Gurgaon's corporate sector." }
        ],
        localCaseStudy: {
            title: "Lead Gen for South Delhi Legal Firm",
            clientType: "Corporate Law Firm",
            result: "50+ High-Ticket Retainers",
            description: "A top-tier law firm was losing clients to newer, digital-savvy competitors. We revamped their local SEO and launched a content marketing campaign establishing their partners as thought leaders.",
            stats: [
                { label: "Leads/Month", value: "150+" },
                { label: "Cost Per Lead", value: "-40%" },
                { label: "Top 3 Rankings", value: "25+" }
            ]
        },
        testimonials: [
            { name: "Vikram Malhotra", role: "CEO", company: "TechSolutions NCR", content: "The best ROI we've seen from any agency. They know how the Delhi market works.", rating: 5 },
            { name: "Sneha Gupta", role: "Founder", company: "Urban Decor", content: "Our online store traffic exploded. Even our offline store in GK sees more footfall now.", rating: 5 }
        ],
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224345.83923192776!2d77.06889754723145!3d28.52728034389636!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sDelhi!5e0!3m2!1sen!2sin!4v1707000000000!5m2!1sen!2sin",
        schema: {
            streetAddress: "Connaught Place",
            addressLocality: "New Delhi",
            addressRegion: "Delhi",
            postalCode: "110001",
            telephone: "+91-7297016879"
        }
    },
    Bangalore: {
        city: "Bangalore",
        slug: "bangalore",
        meta: {
            title: "Growth Hacking Agency Bangalore | SaaS & Startup Marketing",
            description: "Fueling Bangalore's startups with aggressive growth marketing. SaaS SEO, App Store Optimization, and B2B Lead Gen experts in Indiranagar & Koramangala."
        },
        hero: {
            heading: "Scale Your Startup in Silicon Valley of India",
            subheading: "Data-driven growth hacking for Bangalore's most ambitious SaaS and Tech companies."
        },
        intro: {
            heading: "Marketing for the Tech Capital",
            content: [
                "In Bangalore, 'good enough' doesn't cut it. You are competing with the smartest minds and the fastest-growing companies in the world. To survive and thrive in Indiranagar, Koramangala, and Whitefield, you need marketing that moves as fast as your code.",
                "Orbyza is the growth partner for Bangalore's tech ecosystem. We don't do traditional engagement; we do acquisition, activation, and retention. Our strategies are heavily focused on SaaS SEO, App Store Optimization (ASO), and product-led growth.",
                "We speak your language—CAC, LTV, Churn, and ARR. Our campaigns are designed to not just bring traffic, but to optimize your entire funnel, ensuring that every rupee spent contributes to your MRR growth."
            ]
        },
        features: [
            { title: "SaaS SEO & Content", description: "Technical content strategies to rank for high-intent B2B software keywords." },
            { title: "App Store Optimization", description: "Scaling app installs for fintech and consumer tech startups." },
            { title: "B2B LinkedIn Outreach", description: "Account-Based Marketing (ABM) to close enterprise deals." }
        ],
        localCaseStudy: {
            title: "Series A to Series B Growth",
            clientType: "Fintech SaaS",
            result: "400% ARR Growth in 12 Months",
            description: "A Bangalore-based fintech startup needed to lower their CAC before their next funding round. We shifted their focus from paid ads to organic content clusters, dominating the search for financial tools.",
            stats: [
                { label: "Organic Traffic", value: "200k/mo" },
                { label: "CAC Reduction", value: "65%" },
                { label: "Signups", value: "15k+" }
            ]
        },
        testimonials: [
            { name: "Arjun Reddy", role: "Co-founder", company: "CloudScale", content: "Orbyza operates like a product team. They test, iterate, and scale. Exactly what a startup needs.", rating: 5 },
            { name: "Meera K", role: "CMO", company: "HealthTech.io", content: "Their technical SEO audit uncovered issues our dev team missed. Traffic doubled after the fix.", rating: 5 }
        ],
        mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248756.1167538965!2d77.40191142502737!3d12.95384772557775!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf11c8a70901b7418!2sBengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1707000000000!5m2!1sen!2sin",
        schema: {
            streetAddress: "Indiranagar, 100ft Road",
            addressLocality: "Bangalore",
            addressRegion: "Karnataka",
            postalCode: "560038",
            telephone: "+91-7297016879"
        }
    }
};
