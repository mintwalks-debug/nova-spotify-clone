import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import TaxAppointment from "./pages/TaxAppointment";
import PAYECalculator from "./pages/PAYECalculator";
import ServicePage from "./pages/ServicePage";
import NewsMedia from "./pages/NewsMedia";
import Blogs from "./pages/Blogs";
import BlogArticle from "./pages/BlogArticle";
import NotFound from "./pages/NotFound";
import { services } from "./data/services";
import { kraServices } from "./data/kraServices";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/tax-appointment" element={<TaxAppointment />} />
              <Route path="/paye-calculator" element={<PAYECalculator />} />
              <Route path="/best-paye-calculator-for-kenya" element={<PAYECalculator />} />
              <Route path="/best-paye-tax-calculator-for-kenya" element={<PAYECalculator />} />
              <Route path="/news-media" element={<NewsMedia />} />
              <Route path="/blogs" element={<Blogs />} />
              <Route path="/blogs/:slug" element={<BlogArticle />} />

              {/* Main Service Pages */}
              {services.map(service => (
                <Route key={service.slug} path={`/${service.slug}`} element={<ServicePage slug={service.slug} />} />
              ))}

              {/* KRA Service Pages */}
              {kraServices.map(service => (
                <Route key={service.slug} path={`/${service.slug}`} element={<ServicePage slug={service.slug} isKRA />} />
              ))}

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
export default App;
