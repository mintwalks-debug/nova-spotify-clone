import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Layout from "./components/Layout";

// Lazy Load Pages
const Index = lazy(() => import("./pages/Index"));
const NotFound = lazy(() => import("./pages/NotFound"));
const OnPageSEOPage = lazy(() => import("./pages/OnPageSEOPage"));
const OffPageSEOPage = lazy(() => import("./pages/OffPageSEOPage"));
const AISEOPage = lazy(() => import("./pages/AISEOPage"));
const SocialMediaPage = lazy(() => import("./pages/SocialMediaPage"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ContentMarketingPage = lazy(() => import("./pages/ContentMarketingPage"));
const PPCAdvertisingPage = lazy(() => import("./pages/PPCAdvertisingPage"));
const CaseStudiesPage = lazy(() => import("./pages/CaseStudiesPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const CityDigitalMarketingPage = lazy(() => import("./pages/CityDigitalMarketingPage"));
const CitySEOPage = lazy(() => import("./pages/CitySEOPage"));
const CityServiceTemplate = lazy(() => import("./pages/CityServiceTemplate"));

const queryClient = new QueryClient();

const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-background">
    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/on-page-seo" element={<OnPageSEOPage />} />
              <Route path="/services/off-page-seo" element={<OffPageSEOPage />} />
              <Route path="/services/ai-seo" element={<AISEOPage />} />
              <Route path="/services/social-media" element={<SocialMediaPage />} />
              <Route path="/services/content-marketing" element={<ContentMarketingPage />} />
              <Route path="/services/ppc-advertising" element={<PPCAdvertisingPage />} />
              <Route path="/case-studies" element={<CaseStudiesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Location Specific Routing */}
              <Route path="/digital-marketing-services-jaipur" element={<CityDigitalMarketingPage city="Jaipur" />} />
              <Route path="/digital-marketing-services-delhi" element={<CityDigitalMarketingPage city="Delhi" />} />
              <Route path="/digital-marketing-services-bangalore" element={<CityDigitalMarketingPage city="Bangalore" />} />

              <Route path="/seo-services-jaipur" element={<CitySEOPage city="Jaipur" />} />
              <Route path="/seo-services-delhi" element={<CitySEOPage city="Delhi" />} />
              <Route path="/seo-services-bangalore" element={<CitySEOPage city="Bangalore" />} />

              {/* Detailed City Service Routes - Jaipur */}
              <Route path="/on-page-seo-services-jaipur" element={<CityServiceTemplate serviceId="on-page-seo" city="Jaipur" />} />
              <Route path="/off-page-seo-services-jaipur" element={<CityServiceTemplate serviceId="off-page-seo" city="Jaipur" />} />
              <Route path="/social-media-marketing-jaipur" element={<CityServiceTemplate serviceId="social-media" city="Jaipur" />} />
              <Route path="/ppc-advertising-jaipur" element={<CityServiceTemplate serviceId="ppc-advertising" city="Jaipur" />} />
              <Route path="/content-marketing-jaipur" element={<CityServiceTemplate serviceId="content-marketing" city="Jaipur" />} />

              {/* Detailed City Service Routes - Delhi */}
              <Route path="/on-page-seo-services-delhi" element={<CityServiceTemplate serviceId="on-page-seo" city="Delhi" />} />
              <Route path="/off-page-seo-services-delhi" element={<CityServiceTemplate serviceId="off-page-seo" city="Delhi" />} />
              <Route path="/social-media-marketing-delhi" element={<CityServiceTemplate serviceId="social-media" city="Delhi" />} />

              {/* Detailed City Service Routes - Bangalore */}
              <Route path="/on-page-seo-services-bangalore" element={<CityServiceTemplate serviceId="on-page-seo" city="Bangalore" />} />

              {/* Catch-all Route inside Layout for Header/Footer */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

