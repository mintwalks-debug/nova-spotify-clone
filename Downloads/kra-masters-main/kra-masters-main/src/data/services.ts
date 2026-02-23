export interface ServiceData {
  slug: string;
  title: string;
  heroTitle: string;
  subtitle: string;
  description: string;
  offerings: string[];
  whoNeeds: string[];
  process: { step: number; title: string; desc: string }[];
  benefits: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  relatedSlugs: string[];
}

export const services: ServiceData[] = [
  {
    slug: "auditing-services-in-kenya",
    title: "Auditing Services",
    heroTitle: "Professional Auditing Services in Kenya",
    subtitle: "Comprehensive audit solutions that ensure compliance and build stakeholder confidence",
    description: "Our auditing services provide independent, objective assessments of your financial statements. We help businesses in Kenya meet statutory requirements, identify risks, and improve internal controls through thorough audit procedures.",
    offerings: ["Statutory Audits", "Internal Audits", "Forensic Audits", "Compliance Audits", "Special Purpose Audits", "Due Diligence Audits", "Systems & Process Audits"],
    whoNeeds: ["Limited Companies", "NGOs", "SACCOs", "Government Bodies", "Multinationals", "SMEs"],
    process: [
      { step: 1, title: "Planning", desc: "We understand your business, assess risks, and develop an audit strategy." },
      { step: 2, title: "Fieldwork", desc: "Our team examines records, tests controls, and gathers evidence." },
      { step: 3, title: "Review", desc: "Senior partners review findings and discuss with management." },
      { step: 4, title: "Reporting", desc: "We deliver a clear audit report with actionable recommendations." },
    ],
    benefits: [
      { title: "Regulatory Compliance", desc: "Meet all Kenya Companies Act and regulatory requirements." },
      { title: "Fraud Detection", desc: "Identify irregularities and strengthen internal controls." },
      { title: "Stakeholder Confidence", desc: "Build trust with investors, banks, and partners." },
    ],
    faqs: [
      { q: "Who needs an audit in Kenya?", a: "All limited companies in Kenya are required by the Companies Act 2015 to have their financial statements audited annually by a registered auditor." },
      { q: "How long does an audit take?", a: "Depending on the size and complexity of your organization, a typical audit takes 2-6 weeks from planning to final report." },
      { q: "What documents do we need to prepare?", a: "We'll provide a comprehensive checklist including financial statements, bank statements, contracts, tax records, and supporting schedules." },
      { q: "How much do auditing services cost?", a: "Our fees depend on the scope, size, and complexity of your organization. Contact us for a customized quote." },
      { q: "Can you audit NGOs and SACCOs?", a: "Yes, we have extensive experience auditing NGOs, SACCOs, and other not-for-profit organizations in Kenya." },
    ],
    relatedSlugs: ["accounting-services-in-kenya", "bookkeeping-services-in-kenya", "tax-advisory-services-in-kenya"],
  },
  {
    slug: "accounting-services-in-kenya",
    title: "Accounting Services",
    heroTitle: "Expert Accounting Services in Kenya",
    subtitle: "Accurate, timely financial reporting to drive your business forward",
    description: "Our accounting services ensure your financial records are accurate, up-to-date, and compliant with Kenya's accounting standards. From financial statement preparation to management reporting, we help you make informed business decisions.",
    offerings: ["Financial Statement Preparation", "Management Accounts", "Cash Flow Management", "Financial Analysis & Reporting", "Accounts Reconciliation", "Year-End Accounts", "IFRS Compliance"],
    whoNeeds: ["SMEs", "Startups", "Corporates", "Freelancers", "Real Estate Firms", "Retailers"],
    process: [
      { step: 1, title: "Assessment", desc: "We review your current accounting systems and identify gaps." },
      { step: 2, title: "Setup", desc: "We establish or improve your chart of accounts and reporting framework." },
      { step: 3, title: "Processing", desc: "Our team processes transactions and prepares financial reports." },
      { step: 4, title: "Reporting", desc: "You receive clear, actionable financial statements on schedule." },
    ],
    benefits: [
      { title: "Informed Decisions", desc: "Accurate financials give you clarity for strategic business decisions." },
      { title: "Tax Savings", desc: "Proper accounting identifies legitimate tax-saving opportunities." },
      { title: "Compliance", desc: "Stay compliant with Kenya Revenue Authority and regulatory requirements." },
    ],
    faqs: [
      { q: "What accounting standards do you follow?", a: "We follow International Financial Reporting Standards (IFRS) and IFRS for SMEs as applicable in Kenya." },
      { q: "Can you handle both small and large businesses?", a: "Absolutely. We serve everyone from sole proprietors to large corporations." },
      { q: "Do you provide monthly reports?", a: "Yes, we offer monthly, quarterly, and annual reporting packages tailored to your needs." },
      { q: "What software do you use?", a: "We're proficient in QuickBooks, Xero, Sage, and other popular accounting platforms." },
      { q: "How quickly can you start?", a: "We can typically onboard new clients within 1-2 weeks after an initial consultation." },
    ],
    relatedSlugs: ["bookkeeping-services-in-kenya", "auditing-services-in-kenya", "payroll-services-in-kenya"],
  },
  {
    slug: "bookkeeping-services-in-kenya",
    title: "Bookkeeping Services",
    heroTitle: "Reliable Bookkeeping Services in Kenya",
    subtitle: "Keep your books organized, accurate, and always audit-ready",
    description: "Our bookkeeping services take the burden of daily financial record-keeping off your shoulders. We maintain accurate, organized books so you can focus on growing your business.",
    offerings: ["Daily Transaction Recording", "Bank Reconciliation", "Accounts Payable & Receivable", "Expense Tracking & Categorization", "VAT Record Keeping", "Petty Cash Management", "Digital Bookkeeping Setup"],
    whoNeeds: ["Small Businesses", "Startups", "Freelancers", "Online Sellers", "Restaurants", "Retail Shops"],
    process: [
      { step: 1, title: "Collection", desc: "We collect your receipts, invoices, and bank statements." },
      { step: 2, title: "Recording", desc: "Every transaction is accurately categorized and recorded." },
      { step: 3, title: "Reconciliation", desc: "We reconcile all accounts to ensure accuracy." },
      { step: 4, title: "Reporting", desc: "Monthly summary reports keep you informed of your financial position." },
    ],
    benefits: [
      { title: "Save Time", desc: "Free up hours spent on manual bookkeeping every week." },
      { title: "Audit Ready", desc: "Your books are always organized and ready for auditors or KRA." },
      { title: "Financial Clarity", desc: "Know exactly where your money is going at all times." },
    ],
    faqs: [
      { q: "What's the difference between bookkeeping and accounting?", a: "Bookkeeping involves recording daily transactions, while accounting involves interpreting, analyzing, and reporting on those records." },
      { q: "Do I need bookkeeping if I'm a small business?", a: "Yes! Good bookkeeping is essential regardless of business size. It helps with tax compliance, cash flow management, and business growth." },
      { q: "Can you work with my existing system?", a: "Yes, we can integrate with your current tools or set up new digital bookkeeping systems." },
      { q: "How often should books be updated?", a: "We recommend at minimum weekly updates, though daily recording is ideal for busy businesses." },
      { q: "Is my data secure?", a: "Absolutely. We use encrypted cloud-based systems and follow strict data protection protocols." },
    ],
    relatedSlugs: ["accounting-services-in-kenya", "payroll-services-in-kenya", "tax-advisory-services-in-kenya"],
  },
  {
    slug: "tax-advisory-services-in-kenya",
    title: "Tax Advisory Services",
    heroTitle: "Expert Tax Advisory Services in Kenya",
    subtitle: "Strategic tax planning that minimizes your liability and maximizes compliance",
    description: "Our tax advisory services help individuals and businesses navigate Kenya's complex tax landscape. We provide strategic tax planning, compliance support, and representation before KRA to optimize your tax position.",
    offerings: ["Corporate Tax Planning", "Individual Tax Advisory", "VAT Advisory", "Withholding Tax Management", "Tax Compliance Reviews", "Transfer Pricing Advisory", "Tax Health Checks"],
    whoNeeds: ["Corporates", "High Net Worth Individuals", "Investors", "Foreign Companies", "SMEs", "NGOs"],
    process: [
      { step: 1, title: "Tax Review", desc: "We conduct a comprehensive review of your current tax position." },
      { step: 2, title: "Strategy", desc: "We develop a tailored tax strategy to optimize your position." },
      { step: 3, title: "Implementation", desc: "We help implement tax-efficient structures and processes." },
      { step: 4, title: "Monitoring", desc: "Ongoing monitoring ensures continued compliance and optimization." },
    ],
    benefits: [
      { title: "Tax Savings", desc: "Legal strategies to reduce your overall tax burden significantly." },
      { title: "KRA Compliance", desc: "Avoid penalties with proactive tax compliance management." },
      { title: "Peace of Mind", desc: "Expert guidance through Kenya's ever-changing tax laws." },
    ],
    faqs: [
      { q: "How can I legally reduce my taxes in Kenya?", a: "Through proper tax planning including utilizing allowable deductions, capital allowances, tax incentives, and structuring transactions efficiently." },
      { q: "What is a tax health check?", a: "A comprehensive review of your tax compliance status to identify risks, errors, and opportunities before KRA does." },
      { q: "Do you handle individual tax returns?", a: "Yes, we assist both individuals and companies with tax return preparation and filing." },
      { q: "Can you represent me before KRA?", a: "Yes, as authorized tax agents, we can represent you in all KRA matters including audits, assessments, and disputes." },
      { q: "What taxes apply to businesses in Kenya?", a: "Main taxes include Corporation Tax, VAT, PAYE, Withholding Tax, Excise Duty, and various levies depending on your industry." },
    ],
    relatedSlugs: ["kra-tax-agent-services-in-kenya", "auditing-services-in-kenya", "accounting-services-in-kenya"],
  },
  {
    slug: "business-registration-services-in-kenya",
    title: "Business Registration Services",
    heroTitle: "Business Registration Services in Kenya",
    subtitle: "Get your business legally registered and operational in record time",
    description: "We handle the entire business registration process in Kenya — from company name reservation to KRA PIN registration, NHIF, NSSF, and county permits. Start your business right with proper legal foundations.",
    offerings: ["Company Registration (Limited)", "Business Name Registration", "KRA PIN Registration", "NHIF & NSSF Registration", "County Business Permits", "NGO/Society Registration", "Foreign Company Registration"],
    whoNeeds: ["Entrepreneurs", "Startups", "Foreign Investors", "NGOs", "Partnerships", "Self-Help Groups"],
    process: [
      { step: 1, title: "Consultation", desc: "We advise on the best business structure for your needs." },
      { step: 2, title: "Name Search", desc: "We reserve your preferred business name with the Registrar." },
      { step: 3, title: "Registration", desc: "We prepare and file all necessary incorporation documents." },
      { step: 4, title: "Compliance", desc: "KRA PIN, NHIF, NSSF, and permits are secured." },
      { step: 5, title: "Handover", desc: "You receive all certificates and registration documents." },
    ],
    benefits: [
      { title: "Speed", desc: "Get registered in as little as 3-5 business days." },
      { title: "Full Compliance", desc: "All registrations and permits handled in one package." },
      { title: "Expert Guidance", desc: "Choose the right business structure from the start." },
    ],
    faqs: [
      { q: "How long does company registration take in Kenya?", a: "Typically 3-7 business days for a limited company, depending on name availability and document readiness." },
      { q: "What documents do I need?", a: "ID copies of directors, passport photos, KRA PINs, proposed company name, and registered office address." },
      { q: "How much does it cost to register a company?", a: "Our fees are competitive and include all government filing fees. Contact us for a detailed quote based on your business type." },
      { q: "Can foreigners register a company in Kenya?", a: "Yes! We specialize in helping foreign nationals and companies register businesses in Kenya." },
      { q: "Do I need a physical office?", a: "Yes, a registered office address is required. We can help you find virtual or physical office solutions." },
    ],
    relatedSlugs: ["kra-tax-agent-services-in-kenya", "accounting-services-in-kenya", "bookkeeping-services-in-kenya"],
  },
  {
    slug: "payroll-services-in-kenya",
    title: "Payroll Services",
    heroTitle: "Professional Payroll Services in Kenya",
    subtitle: "Accurate, compliant payroll processing that your employees can count on",
    description: "We manage your entire payroll process — from salary computation and PAYE calculation to NSSF, NHIF, and HELB deductions. Ensure your employees are paid correctly and all statutory obligations are met on time.",
    offerings: ["Monthly Payroll Processing", "PAYE Computation & Filing", "NSSF & NHIF Remittance", "HELB Deductions", "Payslip Generation", "Annual P9 Forms", "Payroll Setup & Advisory"],
    whoNeeds: ["SMEs", "Growing Companies", "Startups", "NGOs", "Hotels & Restaurants", "Manufacturing Firms"],
    process: [
      { step: 1, title: "Setup", desc: "We configure your payroll structure with all statutory requirements." },
      { step: 2, title: "Processing", desc: "Monthly computation of salaries, deductions, and net pay." },
      { step: 3, title: "Filing", desc: "We file all statutory returns — PAYE, NSSF, NHIF — on time." },
      { step: 4, title: "Reporting", desc: "Payslips, reports, and P9 forms delivered to you." },
    ],
    benefits: [
      { title: "Zero Penalties", desc: "All statutory filings submitted accurately and on time." },
      { title: "Employee Satisfaction", desc: "Accurate, timely payments build trust with your team." },
      { title: "Cost Effective", desc: "Outsourcing payroll costs less than hiring a dedicated payroll officer." },
    ],
    faqs: [
      { q: "What statutory deductions are required in Kenya?", a: "PAYE (income tax), NSSF (pension), NHIF (health insurance), Housing Levy, and HELB (if applicable) are the main statutory deductions." },
      { q: "When are payroll taxes due?", a: "PAYE, NSSF, NHIF, and Housing Levy must be remitted by the 9th of the following month." },
      { q: "Do you handle year-end tax returns?", a: "Yes, we prepare P9 forms for all employees and assist with individual tax return filing." },
      { q: "Can you handle multiple pay periods?", a: "Yes, we can process weekly, bi-weekly, or monthly payrolls." },
      { q: "Is there a minimum number of employees?", a: "No, we serve businesses with as few as 1 employee to hundreds of staff." },
    ],
    relatedSlugs: ["accounting-services-in-kenya", "bookkeeping-services-in-kenya", "tax-advisory-services-in-kenya"],
  },
  {
    slug: "international-tax-services-in-kenya",
    title: "International Tax Services",
    heroTitle: "International Tax Services in Kenya",
    subtitle: "Navigate cross-border tax complexities with confidence",
    description: "Our international tax services help businesses operating across borders navigate Kenya's international tax obligations. From double taxation agreements to transfer pricing, we ensure global tax efficiency.",
    offerings: ["Double Taxation Agreement Advisory", "Transfer Pricing Documentation", "Expatriate Tax Services", "Cross-Border Transaction Advisory", "Withholding Tax on Foreign Payments", "Permanent Establishment Advisory", "Tax Treaty Benefits Optimization"],
    whoNeeds: ["Multinational Corporations", "Foreign Investors", "Expatriates", "Import/Export Companies", "Tech Companies", "International NGOs"],
    process: [
      { step: 1, title: "Analysis", desc: "We analyze your international tax exposure and obligations." },
      { step: 2, title: "Planning", desc: "We develop cross-border tax strategies using applicable treaties." },
      { step: 3, title: "Compliance", desc: "We handle all international tax filings and documentation." },
      { step: 4, title: "Optimization", desc: "Ongoing review ensures you benefit from all available treaty provisions." },
    ],
    benefits: [
      { title: "Tax Efficiency", desc: "Minimize double taxation through proper treaty application." },
      { title: "Global Compliance", desc: "Meet Kenya's international reporting requirements." },
      { title: "Risk Mitigation", desc: "Avoid costly transfer pricing disputes and penalties." },
    ],
    faqs: [
      { q: "Does Kenya have double taxation agreements?", a: "Yes, Kenya has DTAs with several countries including the UK, Germany, India, France, and others. We help you leverage these treaties." },
      { q: "What is transfer pricing?", a: "Transfer pricing refers to the pricing of transactions between related companies in different countries. Kenya requires arm's length pricing and proper documentation." },
      { q: "Do expatriates pay tax in Kenya?", a: "Residents are taxed on worldwide income. Non-residents are taxed only on Kenya-sourced income. Residency is determined by presence in Kenya." },
      { q: "What withholding taxes apply to foreign payments?", a: "Payments to non-residents may attract withholding tax on management fees, royalties, dividends, and interest. Rates vary by payment type and treaty provisions." },
      { q: "Can you help with tax clearance for foreign companies?", a: "Yes, we assist foreign companies with tax registration, compliance, and clearance certificates in Kenya." },
    ],
    relatedSlugs: ["tax-advisory-services-in-kenya", "kra-tax-agent-services-in-kenya", "business-registration-services-in-kenya"],
  },
];

export function getServiceBySlug(slug: string) {
  return services.find(s => s.slug === slug);
}
