import { Link } from 'react-router-dom';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowRight, Shield, Zap, Eye, Users, Award, Lightbulb, CheckCircle, X, Phone } from 'lucide-react';

const timeline = [
  { year: '2013', title: 'Founded', desc: 'Gichuri & Partners established in Nairobi with a vision to democratize tax services.' },
  { year: '2015', title: 'First 100 Clients', desc: 'Reached our first 100 happy clients, building a reputation for excellence.' },
  { year: '2018', title: 'Expanded KRA Services', desc: 'Launched specialized KRA dispute resolution and tax audit defence services.' },
  { year: '2020', title: 'Digital Transformation', desc: 'Embraced digital bookkeeping and remote consulting during COVID-19.' },
  { year: '2023', title: '500+ Clients', desc: 'Surpassed 500 clients milestone with growing team of certified professionals.' },
  { year: '2025', title: 'Market Leader', desc: 'Recognized as Kenya\'s leading KRA tax specialist firm for SMEs.' },
];

const values = [
  { icon: Shield, title: 'Integrity', desc: 'We maintain the highest ethical standards in all our dealings.' },
  { icon: Award, title: 'Expertise', desc: 'ICPAK-certified professionals with deep Kenya tax knowledge.' },
  { icon: Zap, title: 'Speed', desc: 'Fast turnaround times — we respect your deadlines.' },
  { icon: Eye, title: 'Transparency', desc: 'Clear pricing, honest advice, no hidden surprises.' },
  { icon: Users, title: 'Client-First', desc: 'Your success is our success. We treat every client like a partner.' },
  { icon: Lightbulb, title: 'Innovation', desc: 'Modern tools and digital-first approach to financial services.' },
];

const team = [
  { name: 'CPA Gichuri', title: 'Managing Partner', initials: 'CG' },
  { name: 'Jane Njeri', title: 'Senior Tax Consultant', initials: 'JN' },
  { name: 'Peter Oduor', title: 'Audit Manager', initials: 'PO' },
  { name: 'Mary Wambui', title: 'Accounting Lead', initials: 'MW' },
  { name: 'John Kamau', title: 'KRA Specialist', initials: 'JK' },
  { name: 'Grace Adhiambo', title: 'Payroll Manager', initials: 'GA' },
];

function AboutUs() {
  const heroAnim = useScrollAnimation();
  const timelineAnim = useScrollAnimation();
  const valuesAnim = useScrollAnimation();
  const teamAnim = useScrollAnimation();

  return (
    <div className="pt-16 lg:pt-20">
      {/* Hero */}
      <section className="bg-primary py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">About Us</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Nairobi's Most Trusted Tax Specialists Since 2013</h1>
          <p className="text-primary-foreground/70 text-lg max-w-3xl">We started with a simple mission: make expert tax services accessible to every Kenyan business, not just the corporates who can afford big firms.</p>
        </div>
      </section>

      {/* Timeline */}
      <section ref={timelineAnim.ref} className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Our Journey</h2>
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2" />
            {timeline.map((item, i) => (
              <div key={item.year} className={`relative flex items-start gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="flex-1 hidden md:block" />
                <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-accent rounded-full flex items-center justify-center -translate-x-1/2 z-10 shrink-0">
                  <span className="text-accent-foreground text-xs font-bold">{item.year.slice(-2)}</span>
                </div>
                <div className="flex-1 ml-12 md:ml-0">
                  <Card className="border-border">
                    <CardContent className="p-4">
                      <span className="text-accent font-bold text-sm">{item.year}</span>
                      <h3 className="font-heading font-bold text-foreground">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-accent/20">
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                <p className="text-muted-foreground">To provide accessible, expert financial and tax services that empower Kenyan businesses to thrive and comply with confidence.</p>
              </CardContent>
            </Card>
            <Card className="border-accent/20">
              <CardContent className="p-8">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                <p className="text-muted-foreground">To be Kenya's most trusted and accessible tax consultancy firm, setting the standard for SME-focused financial services.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values */}
      <section ref={valuesAnim.ref} className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {values.map(v => (
              <Card key={v.title} className="border-border hover:shadow-md transition-shadow">
                <CardContent className="p-6 flex gap-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                    <v.icon className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-foreground">{v.title}</h3>
                    <p className="text-muted-foreground text-sm">{v.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section ref={teamAnim.ref} className="py-16 lg:py-24 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto">
            {team.map(member => (
              <div key={member.name} className="text-center">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary-foreground font-heading font-bold text-lg">{member.initials}</span>
                </div>
                <h3 className="font-heading font-bold text-foreground text-sm">{member.name}</h3>
                <p className="text-muted-foreground text-xs">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-accent">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl font-bold text-accent-foreground mb-4">Work with a Team That Knows Kenya's Tax System Inside Out</h2>
          <p className="text-accent-foreground/80 mb-8 max-w-2xl mx-auto">Join 500+ businesses who trust us with their tax compliance and financial growth.</p>
          <Link to="/tax-appointment">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
              <Phone className="h-5 w-5" /> Book Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
