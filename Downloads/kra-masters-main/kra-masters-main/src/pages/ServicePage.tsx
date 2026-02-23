import { useParams, Link, Navigate } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowRight, CheckCircle, Phone, MessageCircle, AlertTriangle } from 'lucide-react';
import { services, getServiceBySlug } from '@/data/services';
import { kraServices, getKRAServiceBySlug } from '@/data/kraServices';

interface ServicePageProps {
  slug: string;
  isKRA?: boolean;
}

function ServicePage({ slug, isKRA = false }: ServicePageProps) {
  const service = isKRA ? getKRAServiceBySlug(slug) : getServiceBySlug(slug);
  const kraService = isKRA ? getKRAServiceBySlug(slug) : null;

  if (!service) return <Navigate to="/404" replace />;

  const allServices = [...services, ...kraServices];
  const relatedServices = service.relatedSlugs
    .map(rs => allServices.find(s => s.slug === rs))
    .filter(Boolean);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Urgency Banner */}
      {isKRA && kraService?.urgencyText && (
        <div className="bg-accent py-3">
          <div className="container mx-auto px-4 flex items-center justify-center gap-2 text-accent-foreground text-sm font-medium">
            <AlertTriangle className="h-4 w-4" />
            {kraService.urgencyText}
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">{service.title}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">{service.heroTitle}</h1>
          <p className="text-primary-foreground/70 text-lg mb-8 max-w-3xl">{service.subtitle}</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/contact-us"><Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"><Phone className="h-4 w-4" /> Get a Quote</Button></Link>
            <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"><MessageCircle className="h-4 w-4" /> WhatsApp Us</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-4">What is {service.title}?</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">{service.description}</p>
        </div>
      </section>

      {/* Offerings */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8">What We Offer</h2>
          <div className="grid md:grid-cols-2 gap-3">
            {service.offerings.map(offering => (
              <div key={offering} className="flex items-center gap-3 bg-background p-4 rounded-lg border border-border">
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                <span className="text-foreground font-medium">{offering}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Needs This */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-6">Who Needs This?</h2>
          <div className="flex flex-wrap gap-2">
            {service.whoNeeds.map(tag => (
              <span key={tag} className="px-4 py-2 bg-primary/5 text-primary rounded-full text-sm font-medium border border-primary/10">{tag}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8">Our Process</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.process.map(step => (
              <div key={step.step} className="text-center">
                <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-lg">{step.step}</div>
                <h3 className="font-heading font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8">Key Benefits</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {service.benefits.map(b => (
              <Card key={b.title} className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-foreground mb-2">{b.title}</h3>
                  <p className="text-muted-foreground text-sm">{b.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 bg-secondary">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-heading text-3xl font-bold text-foreground mb-8">Related Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map(rs => rs && (
                <Card key={rs.slug} className="hover:shadow-md transition-shadow border-border">
                  <CardContent className="p-6">
                    <h3 className="font-heading font-bold text-foreground mb-2">{rs.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{rs.subtitle}</p>
                    <Link to={`/${rs.slug}`} className="text-accent text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                      Learn More <ArrowRight className="h-3 w-3" />
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {service.faqs.map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-secondary rounded-lg px-4 border">
                <AccordionTrigger className="text-foreground font-medium">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-accent-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-accent-foreground/80 mb-8 max-w-2xl mx-auto">Get expert help with {service.title.toLowerCase()}. Your first consultation is free.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/tax-appointment"><Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"><Phone className="h-5 w-5" /> Book Free Consultation</Button></Link>
            <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-accent-foreground/30 text-accent-foreground hover:bg-accent-foreground/10"><MessageCircle className="h-5 w-5" /> WhatsApp Us</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ServicePage;
