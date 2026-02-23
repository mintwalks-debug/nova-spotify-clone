import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';

function ContactUs() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', service: '', source: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">Contact Us</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Get in Touch</h1>
          <p className="text-primary-foreground/70 text-lg">We're here to help. Reach out and we'll respond within 1 hour.</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left - Contact Info */}
            <div>
              {/* Map Placeholder */}
              <div className="w-full h-64 bg-secondary rounded-xl flex items-center justify-center mb-8">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm">Google Maps — Nairobi, Kenya</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-heading font-bold text-foreground">Office Address</p>
                    <p className="text-muted-foreground text-sm">Nairobi, Kenya</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-heading font-bold text-foreground">Phone</p>
                    <p className="text-muted-foreground text-sm">+254 711 827 149</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-heading font-bold text-foreground">Email</p>
                    <p className="text-muted-foreground text-sm">info@gichuripartners.co.ke</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-heading font-bold text-foreground">Office Hours</p>
                    <p className="text-muted-foreground text-sm">Mon–Fri 8am–6pm · Sat 9am–1pm</p>
                  </div>
                </div>
              </div>

              {/* Quick Action Cards */}
              <div className="grid grid-cols-3 gap-3">
                <a href="tel:+254711827149">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer border-border">
                    <CardContent className="p-4 text-center">
                      <Phone className="h-6 w-6 text-accent mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Call Now</p>
                    </CardContent>
                  </Card>
                </a>
                <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer border-border">
                    <CardContent className="p-4 text-center">
                      <MessageCircle className="h-6 w-6 text-[hsl(142,70%,45%)] mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">WhatsApp</p>
                    </CardContent>
                  </Card>
                </a>
                <a href="mailto:info@gichuripartners.co.ke">
                  <Card className="hover:shadow-md transition-shadow cursor-pointer border-border">
                    <CardContent className="p-4 text-center">
                      <Mail className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-sm font-medium text-foreground">Email</p>
                    </CardContent>
                  </Card>
                </a>
              </div>
            </div>

            {/* Right - Form */}
            <div>
              <Card className="border-border">
                <CardContent className="p-6 lg:p-8">
                  {submitted ? (
                    <div className="text-center py-12">
                      <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
                      <h3 className="font-heading text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                      <p className="text-muted-foreground">We'll contact you within 1 hour during office hours.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <h3 className="font-heading text-xl font-bold text-foreground mb-2">Send Us a Message</h3>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                        <Input placeholder="Phone Number *" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <Input placeholder="Email Address *" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                        <Input placeholder="Company Name" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                      </div>
                      <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                        <option value="">Select Service Needed</option>
                        <option>Tax Advisory</option><option>KRA Compliance</option><option>Accounting</option><option>Auditing</option><option>Bookkeeping</option><option>Business Registration</option><option>Payroll</option><option>Other</option>
                      </select>
                      <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm" value={form.source} onChange={e => setForm({ ...form, source: e.target.value })}>
                        <option value="">How did you hear about us?</option>
                        <option>Google Search</option><option>Social Media</option><option>Referral</option><option>Blog</option><option>Other</option>
                      </select>
                      <Textarea placeholder="Your Message *" rows={4} required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                        <Send className="h-4 w-4" /> Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-8">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {[
              { q: 'How quickly will you respond?', a: 'We respond to all inquiries within 1 hour during business hours (Mon-Fri 8am-6pm, Sat 9am-1pm).' },
              { q: 'Is the first consultation really free?', a: 'Yes! Your initial consultation is completely free with no obligation. We want to understand your needs before recommending solutions.' },
              { q: 'Can I reach you on WhatsApp?', a: 'Absolutely! WhatsApp is one of our most popular communication channels. Message us at +254 711 827 149.' },
              { q: 'Do you serve clients outside Nairobi?', a: 'Yes, we serve clients across Kenya. Most of our services can be delivered remotely through digital tools.' },
              { q: 'What should I prepare before contacting you?', a: 'Just a brief description of your needs. We\'ll guide you on any documents or information needed after our initial conversation.' },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="bg-background rounded-lg px-4 border">
                <AccordionTrigger className="text-foreground font-medium">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}

export default ContactUs;
