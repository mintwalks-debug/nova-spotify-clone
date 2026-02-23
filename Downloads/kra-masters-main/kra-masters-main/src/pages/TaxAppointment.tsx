import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Phone, Video, MessageCircle, MapPin, CheckCircle, Clock, Shield, Zap, Users } from 'lucide-react';

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'];
const consultationTypes = [
  { value: 'in-person', label: 'In-Person', icon: MapPin },
  { value: 'phone', label: 'Phone Call', icon: Phone },
  { value: 'video', label: 'Video Call', icon: Video },
  { value: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
];

const benefits = [
  { icon: Shield, title: 'Expert Advice', desc: 'Consult with ICPAK-certified tax professionals.' },
  { icon: Zap, title: 'Quick Resolution', desc: 'Most issues resolved within 1-3 business days.' },
  { icon: Clock, title: 'Free First Session', desc: 'Your initial consultation is 100% free.' },
  { icon: Users, title: 'Personal Service', desc: 'Direct access to your dedicated consultant.' },
];

function TaxAppointment() {
  const [date, setDate] = useState<Date>();
  const [timeSlot, setTimeSlot] = useState('');
  const [consultType, setConsultType] = useState('phone');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', email: '', company: '', issue: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">Book Appointment</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Book a Tax Consultation</h1>
          <p className="text-primary-foreground/70 text-lg">Schedule a free consultation with our experts. Choose your preferred date, time, and format.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {submitted ? (
            <Card className="max-w-lg mx-auto border-accent/20">
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-16 w-16 text-accent mx-auto mb-4" />
                <h2 className="font-heading text-2xl font-bold text-foreground mb-2">Appointment Confirmed!</h2>
                <p className="text-muted-foreground mb-2">
                  {date && `Date: ${date.toLocaleDateString('en-KE', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}`}
                </p>
                <p className="text-muted-foreground mb-2">Time: {timeSlot}</p>
                <p className="text-muted-foreground mb-4">Type: {consultationTypes.find(c => c.value === consultType)?.label}</p>
                <p className="text-sm text-muted-foreground">We'll send a confirmation to your email and phone. If you need to reschedule, call us at +254 711 827 149.</p>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left - Calendar & Time */}
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3">Select Date</h3>
                    <Card className="border-border inline-block">
                      <CardContent className="p-2">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < new Date() || d.getDay() === 0}
                          className="pointer-events-auto"
                        />
                      </CardContent>
                    </Card>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3">Select Time</h3>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 px-3 rounded-md text-sm font-medium transition-colors border ${timeSlot === slot
                            ? 'bg-accent text-accent-foreground border-accent'
                            : 'bg-background text-foreground border-border hover:bg-secondary'
                            }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-3">Consultation Type</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {consultationTypes.map(type => (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => setConsultType(type.value)}
                          className={`flex items-center gap-2 p-3 rounded-lg text-sm font-medium transition-colors border ${consultType === type.value
                            ? 'bg-accent text-accent-foreground border-accent'
                            : 'bg-background text-foreground border-border hover:bg-secondary'
                            }`}
                        >
                          <type.icon className="h-4 w-4" /> {type.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right - Form */}
                <div>
                  <h3 className="font-heading text-lg font-bold text-foreground mb-3">Your Details</h3>
                  <Card className="border-border">
                    <CardContent className="p-6 space-y-4">
                      <Input placeholder="Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                      <Input placeholder="Phone Number *" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                      <Input placeholder="Email Address *" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                      <Input placeholder="Company Name" value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} />
                      <Textarea placeholder="Briefly describe your tax issue or question *" rows={4} required value={form.issue} onChange={e => setForm({ ...form, issue: e.target.value })} />
                      <Button type="submit" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold" disabled={!date || !timeSlot}>
                        <CheckCircle className="h-4 w-4" /> Confirm Appointment
                      </Button>
                      <p className="text-xs text-muted-foreground text-center">✓ Free consultation · ✓ No obligation · ✓ Confidential</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl font-bold text-foreground text-center mb-12">Why Book a Consultation?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {benefits.map(b => (
              <Card key={b.title} className="border-border">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <b.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-1">{b.title}</h3>
                  <p className="text-muted-foreground text-sm">{b.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default TaxAppointment;
