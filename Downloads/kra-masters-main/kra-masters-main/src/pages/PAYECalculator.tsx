import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Calculator, Copy, RotateCcw, Phone, ArrowRight } from 'lucide-react';

const nhifBands = [
  { min: 0, max: 5999, amount: 150 },
  { min: 6000, max: 7999, amount: 300 },
  { min: 8000, max: 11999, amount: 400 },
  { min: 12000, max: 14999, amount: 500 },
  { min: 15000, max: 19999, amount: 600 },
  { min: 20000, max: 24999, amount: 750 },
  { min: 25000, max: 29999, amount: 850 },
  { min: 30000, max: 34999, amount: 900 },
  { min: 35000, max: 39999, amount: 950 },
  { min: 40000, max: 44999, amount: 1000 },
  { min: 45000, max: 49999, amount: 1100 },
  { min: 50000, max: 59999, amount: 1200 },
  { min: 60000, max: 69999, amount: 1300 },
  { min: 70000, max: 79999, amount: 1400 },
  { min: 80000, max: 89999, amount: 1500 },
  { min: 90000, max: 99999, amount: 1600 },
  { min: 100000, max: Infinity, amount: 1700 },
];

function getNHIF(salary: number) {
  const band = nhifBands.find(b => salary >= b.min && salary <= b.max);
  return band?.amount || 0;
}

function calculatePAYE(gross: number) {
  const nssfTier1 = Math.min(gross * 0.06, 360);
  const nssfTier2 = Math.min(Math.max(gross - 6000, 0) * 0.06, 720);
  const totalNSSF = nssfTier1 + nssfTier2;
  const taxableIncome = gross - totalNSSF;

  let grossTax = 0;
  if (taxableIncome <= 24000) {
    grossTax = taxableIncome * 0.1;
  } else if (taxableIncome <= 32333) {
    grossTax = 24000 * 0.1 + (taxableIncome - 24000) * 0.25;
  } else {
    grossTax = 24000 * 0.1 + 8333 * 0.25 + (taxableIncome - 32333) * 0.3;
  }

  const personalRelief = 2400;
  const netPAYE = Math.max(grossTax - personalRelief, 0);
  const nhif = getNHIF(gross);
  const housingLevy = gross * 0.015;
  const totalDeductions = netPAYE + totalNSSF + nhif + housingLevy;
  const netPay = gross - totalDeductions;

  return { gross, nssfTier1, nssfTier2, totalNSSF, taxableIncome, grossTax, personalRelief, netPAYE, nhif, housingLevy, totalDeductions, netPay };
}

function fmt(n: number) {
  return `KES ${n.toLocaleString('en-KE', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export default function PAYECalculator() {
  const [salary, setSalary] = useState('');
  const [isAnnual, setIsAnnual] = useState(false);

  const result = useMemo(() => {
    const num = parseFloat(salary.replace(/,/g, ''));
    if (!num || num <= 0) return null;
    return calculatePAYE(num);
  }, [salary]);

  const multiplier = isAnnual ? 12 : 1;

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">PAYE Calculator</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Kenya PAYE Calculator 2024/2025</h1>
          <p className="text-primary-foreground/70 text-lg">Calculate your PAYE, NSSF, NHIF, Housing Levy, and take-home pay instantly.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calculator */}
            <div className="lg:col-span-2">
              <Card className="border-border mb-8">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Calculator className="h-6 w-6 text-accent" />
                    <h2 className="font-heading text-xl font-bold text-foreground">Enter Your Gross Monthly Salary</h2>
                  </div>
                  <div className="flex gap-4 items-end mb-6">
                    <div className="flex-1">
                      <label className="text-sm text-muted-foreground mb-1 block">Gross Salary (KES)</label>
                      <Input
                        type="text"
                        placeholder="e.g. 100,000"
                        value={salary}
                        onChange={e => setSalary(e.target.value.replace(/[^0-9,]/g, ''))}
                        className="text-lg h-12"
                      />
                    </div>
                    <div className="flex rounded-lg overflow-hidden border border-border">
                      <button onClick={() => setIsAnnual(false)} className={`px-4 py-2 text-sm font-medium ${!isAnnual ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground'}`}>Monthly</button>
                      <button onClick={() => setIsAnnual(true)} className={`px-4 py-2 text-sm font-medium ${isAnnual ? 'bg-primary text-primary-foreground' : 'bg-background text-foreground'}`}>Annual</button>
                    </div>
                  </div>

                  {result && (
                    <div className="space-y-2">
                      <div className="bg-secondary rounded-lg p-4">
                        <table className="w-full text-sm">
                          <tbody>
                            <tr className="border-b border-border"><td className="py-2 text-foreground font-medium">Gross Salary</td><td className="py-2 text-right font-mono font-bold text-foreground">{fmt(result.gross * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">NSSF Tier I</td><td className="py-2 text-right font-mono text-accent">- {fmt(result.nssfTier1 * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">NSSF Tier II</td><td className="py-2 text-right font-mono text-accent">- {fmt(result.nssfTier2 * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">Taxable Income</td><td className="py-2 text-right font-mono text-foreground">{fmt(result.taxableIncome * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">Gross PAYE Tax</td><td className="py-2 text-right font-mono text-foreground">{fmt(result.grossTax * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">Personal Relief</td><td className="py-2 text-right font-mono text-[hsl(142,70%,45%)]">+ {fmt(result.personalRelief * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-foreground font-medium">Net PAYE</td><td className="py-2 text-right font-mono font-bold text-accent">- {fmt(result.netPAYE * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">NHIF</td><td className="py-2 text-right font-mono text-accent">- {fmt(result.nhif * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-muted-foreground">Housing Levy (1.5%)</td><td className="py-2 text-right font-mono text-accent">- {fmt(result.housingLevy * multiplier)}</td></tr>
                            <tr className="border-b border-border"><td className="py-2 text-foreground font-medium">Total Deductions</td><td className="py-2 text-right font-mono font-bold text-accent">- {fmt(result.totalDeductions * multiplier)}</td></tr>
                            <tr className="bg-primary/5"><td className="py-3 text-foreground font-heading font-bold text-lg">Net Take-Home Pay</td><td className="py-3 text-right font-mono font-bold text-foreground text-lg">{fmt(result.netPay * multiplier)}</td></tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="flex gap-2 justify-end">
                        <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(`Gross: ${fmt(result.gross)}\nNet Pay: ${fmt(result.netPay)}\nPAYE: ${fmt(result.netPAYE)}`)}><Copy className="h-3 w-3" /> Copy</Button>
                        <Button variant="outline" size="sm" onClick={() => setSalary('')}><RotateCcw className="h-3 w-3" /> Reset</Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Explainers */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-heading text-2xl font-bold text-foreground mb-4">What is PAYE?</h2>
                  <p className="text-muted-foreground">Pay As You Earn (PAYE) is the income tax collected from employment income in Kenya. Employers are required to deduct PAYE from employees' salaries and remit it to KRA by the 9th of the following month.</p>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">KRA Tax Bands 2024/2025</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border rounded-lg overflow-hidden">
                      <thead className="bg-primary text-primary-foreground">
                        <tr><th className="py-2 px-4 text-left">Monthly Income (KES)</th><th className="py-2 px-4 text-left">Tax Rate</th></tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="py-2 px-4">0 – 24,000</td><td className="py-2 px-4">10%</td></tr>
                        <tr className="border-b"><td className="py-2 px-4">24,001 – 32,333</td><td className="py-2 px-4">25%</td></tr>
                        <tr><td className="py-2 px-4">Above 32,333</td><td className="py-2 px-4">30%</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">NSSF Contributions</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border rounded-lg overflow-hidden">
                      <thead className="bg-primary text-primary-foreground">
                        <tr><th className="py-2 px-4 text-left">Tier</th><th className="py-2 px-4 text-left">Rate</th><th className="py-2 px-4 text-left">Max Contribution</th></tr>
                      </thead>
                      <tbody>
                        <tr className="border-b"><td className="py-2 px-4">Tier I (first KES 6,000)</td><td className="py-2 px-4">6%</td><td className="py-2 px-4">KES 360</td></tr>
                        <tr><td className="py-2 px-4">Tier II (KES 6,000 – 18,000)</td><td className="py-2 px-4">6%</td><td className="py-2 px-4">KES 720</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* FAQ */}
                <div>
                  <h3 className="font-heading text-xl font-bold text-foreground mb-3">Frequently Asked Questions</h3>
                  <Accordion type="single" collapsible className="space-y-2">
                    {[
                      { q: 'What is PAYE in Kenya?', a: 'PAYE (Pay As You Earn) is the income tax deducted from employment income by employers and remitted to KRA.' },
                      { q: 'When is PAYE due?', a: 'PAYE must be remitted to KRA by the 9th of the month following the payroll month.' },
                      { q: 'What is personal relief?', a: 'Personal relief is a monthly tax credit of KES 2,400 that reduces your PAYE liability. All resident individuals qualify.' },
                      { q: 'How is NSSF calculated?', a: 'NSSF has two tiers: Tier I is 6% of the first KES 6,000 (max KES 360), Tier II is 6% of salary between KES 6,000-18,000 (max KES 720).' },
                      { q: 'What are the NHIF rates?', a: 'NHIF contributions are based on salary bands, ranging from KES 150 (below KES 6,000) to KES 1,700 (above KES 100,000).' },
                      { q: 'Is Housing Levy mandatory?', a: 'Yes, the Housing Levy is 1.5% of gross salary, matched by the employer at 1.5%.' },
                      { q: 'Can I reduce my PAYE?', a: 'Yes, through allowable deductions like mortgage interest, pension contributions, and insurance premiums. Consult our tax advisors for optimization.' },
                      { q: 'What happens if PAYE is not remitted?', a: 'Late PAYE remittance attracts penalties of 25% of the unpaid tax plus interest at 1% per month.' },
                      { q: 'Do I need to file individual tax returns?', a: 'Yes, all individuals with a KRA PIN must file annual income tax returns by June 30th each year.' },
                      { q: 'Is this calculator accurate?', a: 'This calculator uses the official 2024/2025 KRA tax bands, NSSF, and NHIF rates. For complex situations, consult our tax professionals.' },
                    ].map((faq, i) => (
                      <AccordionItem key={i} value={`faq-${i}`} className="bg-secondary rounded-lg px-4 border">
                        <AccordionTrigger className="text-foreground font-medium text-sm">{faq.q}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground text-sm">{faq.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-2">Need Help with PAYE Filing?</h3>
                  <p className="text-muted-foreground text-sm mb-4">Let our experts handle your payroll and PAYE compliance. Accurate filing, zero penalties.</p>
                  <Link to="/payroll-services-in-kenya">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mb-2">
                      PAYE Filing Services <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full">
                      <Phone className="h-4 w-4" /> Talk to an Expert
                    </Button>
                  </a>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading text-lg font-bold text-foreground mb-3">Related Services</h3>
                  <ul className="space-y-2">
                    {[
                      { label: 'Payroll Services', path: '/payroll-services-in-kenya' },
                      { label: 'Tax Advisory', path: '/tax-advisory-services-in-kenya' },
                      { label: 'KRA Compliance', path: '/kra-tax-compliance-certificate' },
                      { label: 'Accounting Services', path: '/accounting-services-in-kenya' },
                    ].map(link => (
                      <li key={link.path}>
                        <Link to={link.path} className="text-sm text-accent hover:underline flex items-center gap-1">
                          <ArrowRight className="h-3 w-3" /> {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
