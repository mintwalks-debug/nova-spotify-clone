import { Suspense, lazy } from "react";
import Hero from "@/components/Hero";
import SEO from "@/components/SEO";

// Lazy load below-the-fold components to improve initial load time (FCP/LCP)
const Stats = lazy(() => import("@/components/Stats"));
const ServicesSidebar = lazy(() => import("@/components/ServicesSidebar")); // Not actually used in JSX?
const AISEO = lazy(() => import("@/components/AISEO"));
const OnPageSEO = lazy(() => import("@/components/OnPageSEO"));
const OffPageSEO = lazy(() => import("@/components/OffPageSEO"));
const SocialMediaMarketing = lazy(() => import("@/components/SocialMediaMarketing"));
const Contact = lazy(() => import("@/components/Contact"));
const AboutUs = lazy(() => import("@/components/AboutUs"));
const Blog = lazy(() => import("@/components/Blog"));
const FAQ = lazy(() => import("@/components/FAQ"));
const TrustCloud = lazy(() => import("@/components/TrustCloud"));
const ProcessSection = lazy(() => import("@/components/ProcessSection"));
const FinalCTA = lazy(() => import("@/components/FinalCTA"));

// Loading fallback for lazy components
const SectionLoader = () => <div className="w-full h-[300px] animate-pulse bg-white/5 rounded-3xl" />;

const Index = () => {
  // Organization Schema for Local SEO
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Orbyza",
    "url": "https://orbyza.com",
    "logo": "https://orbyza.com/orbyza-logo.png",
    "sameAs": [
      "https://www.instagram.com/orbyza",
      "https://www.linkedin.com/company/orbyza",
      "https://www.facebook.com/orbyza"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-7297016879",
      "contactType": "customer service",
      "areaServed": ["IN", "US", "UK", "AE"],
      "availableLanguage": ["en"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Jaipur",
      "addressRegion": "Rajasthan",
      "addressCountry": "IN"
    },
    "description": "Orbyza is a premier digital marketing agency specializing in SEO, Social Media Marketing, and PPC for growth-focused businesses."
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      {/* Enhanced SEO with Organization Schema */}
      <SEO
        title="Digital Marketing Agency | Drive ROI & Growth"
        description="Orbyza is a premier digital marketing agency providing data-driven SEO, PPC, and Social Media strategies to help businesses scale globally with ROI focus."
        canonical="/"
        schema={organizationSchema}
      />

      <main className="max-w-7xl mx-auto pt-20 pb-20">

        {/* Hero + Stats Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Hero />
          </div>
          <div className="lg:col-span-1">
            <Suspense fallback={<SectionLoader />}>
              <Stats />
            </Suspense>
          </div>
        </div>

        {/* Global Trust Marquee */}
        <Suspense fallback={<SectionLoader />}>
          <TrustCloud />
        </Suspense>

        {/* About Us Section */}
        <div id="about">
          <Suspense fallback={<SectionLoader />}>
            <AboutUs />
          </Suspense>
        </div>

        {/* Growth Process Section */}
        <Suspense fallback={<SectionLoader />}>
          <ProcessSection />
        </Suspense>

        {/* Services Row 1: AI SEO & On-Page */}
        <div id="services" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div id="ai-seo">
            <a href="/services/ai-seo" className="block h-full hover:scale-[1.01] transition-transform">
              <Suspense fallback={<SectionLoader />}>
                <AISEO />
              </Suspense>
            </a>
          </div>
          <div id="on-page-seo">
            <a href="/services/on-page-seo" className="block h-full hover:scale-[1.01] transition-transform">
              <Suspense fallback={<SectionLoader />}>
                <OnPageSEO />
              </Suspense>
            </a>
          </div>
        </div>

        {/* Services Row 2: Off-Page & Social Media */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div id="off-page-seo">
            <a href="/services/off-page-seo" className="block h-full hover:scale-[1.01] transition-transform">
              <Suspense fallback={<SectionLoader />}>
                <OffPageSEO />
              </Suspense>
            </a>
          </div>
          <div id="social-media">
            <a href="/services/social-media" className="block h-full hover:scale-[1.01] transition-transform">
              <Suspense fallback={<SectionLoader />}>
                <SocialMediaMarketing />
              </Suspense>
            </a>
          </div>
        </div>

        {/* Contact Section */}
        <div id="contact">
          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </div>

        {/* Blog Section */}
        <div id="blog">
          <Suspense fallback={<SectionLoader />}>
            <Blog />
          </Suspense>
        </div>

        {/* FAQ Section */}
        <div id="faq">
          <Suspense fallback={<SectionLoader />}>
            <FAQ />
          </Suspense>
        </div>

        {/* Final High-Conversion CTA */}
        <Suspense fallback={<SectionLoader />}>
          <FinalCTA />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
