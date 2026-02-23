export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  tags: string[];
}

export const blogCategories = [
  "Accounting Services",
  "Auditing Services",
  "Bookkeeping Services",
  "Business Services",
  "Tax Advisory Services",
];

export const blogPosts: BlogPost[] = [
  {
    slug: "importance-of-bookkeeping-for-small-businesses-in-kenya",
    title: "The Importance of Bookkeeping for Small Businesses in Kenya",
    category: "Bookkeeping Services",
    author: "Gichuri & Partners",
    date: "2025-01-15",
    readTime: "5 min",
    excerpt: "Discover why proper bookkeeping is the foundation of every successful small business in Kenya and how it can save you from KRA penalties.",
    content: "Bookkeeping is the backbone of any successful business. For small businesses in Kenya, maintaining accurate financial records isn't just good practice — it's a legal requirement. The Kenya Revenue Authority (KRA) requires all registered businesses to maintain proper books of accounts.\n\n## Why Bookkeeping Matters\n\nAccurate bookkeeping helps you track income and expenses, prepare for tax season, make informed business decisions, and secure financing from banks and investors.\n\n## Common Bookkeeping Mistakes\n\nMany Kenyan SMEs make critical errors: mixing personal and business finances, failing to keep receipts, not reconciling bank statements, and delaying record entry.\n\n## Getting Started\n\nWhether you use a spreadsheet, accounting software like QuickBooks, or hire a professional bookkeeper, the key is consistency. Start today and your future self will thank you.",
    tags: ["bookkeeping", "small business", "KRA", "compliance"],
  },
  {
    slug: "understanding-kra-tax-compliance-certificate",
    title: "Understanding KRA Tax Compliance Certificate: A Complete Guide",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2025-01-10",
    readTime: "7 min",
    excerpt: "Everything you need to know about obtaining, renewing, and maintaining your KRA Tax Compliance Certificate in Kenya.",
    content: "A KRA Tax Compliance Certificate (TCC) is one of the most important documents for doing business in Kenya. Whether you're bidding for government tenders, applying for licenses, or seeking employment, a TCC proves your tax affairs are in order.\n\n## What is a TCC?\n\nA Tax Compliance Certificate is an official document issued by KRA confirming that a taxpayer has met all their tax obligations.\n\n## Who Needs a TCC?\n\nGovernment contractors, licensed professionals, importers/exporters, and anyone applying for various government services.\n\n## How to Apply\n\nApplications are made through the iTax portal. You must have filed all returns and cleared any outstanding liabilities.",
    tags: ["TCC", "KRA", "tax compliance", "government tenders"],
  },
  {
    slug: "guide-to-paye-tax-in-kenya",
    title: "Complete Guide to PAYE Tax in Kenya 2024/2025",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2025-01-05",
    readTime: "10 min",
    excerpt: "A comprehensive guide to understanding PAYE tax in Kenya, including current tax bands, deductions, and employer obligations.",
    content: "Pay As You Earn (PAYE) is the tax collected from employment income in Kenya. Every employer is required to deduct PAYE from their employees' salaries and remit it to KRA by the 9th of the following month.\n\n## Current PAYE Tax Bands\n\nThe 2024/2025 tax bands are: 0-24,000 at 10%, 24,001-32,333 at 25%, and above 32,333 at 30%.\n\n## Allowable Deductions\n\nBefore calculating PAYE, employers must deduct NSSF contributions (both Tier I and Tier II) from the gross salary to arrive at taxable income.\n\n## Personal Relief\n\nEvery resident individual is entitled to a personal relief of KES 2,400 per month.",
    tags: ["PAYE", "tax bands", "employer", "KRA"],
  },
  {
    slug: "how-to-register-a-company-in-kenya",
    title: "How to Register a Company in Kenya: Step-by-Step Guide",
    category: "Business Services",
    author: "Gichuri & Partners",
    date: "2024-12-20",
    readTime: "8 min",
    excerpt: "A complete walkthrough of the company registration process in Kenya, from name reservation to KRA PIN registration.",
    content: "Starting a business in Kenya begins with proper registration. This guide walks you through every step of registering a limited company in Kenya.\n\n## Step 1: Choose a Business Name\n\nSearch for name availability on the eCitizen portal. Reserve your preferred name for a fee of KES 150.\n\n## Step 2: Prepare Documents\n\nYou'll need memorandum and articles of association, KRA PINs and IDs of all directors, and a registered office address.\n\n## Step 3: File with the Registrar\n\nSubmit your incorporation documents through the eCitizen BRS portal.\n\n## Step 4: Register with KRA\n\nOnce incorporated, register for a company KRA PIN and relevant tax obligations.",
    tags: ["company registration", "eCitizen", "business", "Kenya"],
  },
  {
    slug: "vat-registration-requirements-kenya",
    title: "VAT Registration Requirements in Kenya: What You Need to Know",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2024-12-15",
    readTime: "6 min",
    excerpt: "Learn when and how to register for VAT in Kenya, including turnover thresholds, exemptions, and filing requirements.",
    content: "Value Added Tax (VAT) in Kenya is a consumption tax charged on the supply of taxable goods and services. Understanding when to register and how to comply is crucial for business owners.\n\n## When to Register\n\nYou must register for VAT if your annual taxable turnover exceeds KES 5 million. Voluntary registration is also possible.\n\n## VAT Rates\n\nThe standard rate is 16%, with some goods and services zero-rated or exempt.\n\n## Filing Requirements\n\nVAT returns must be filed monthly through iTax by the 20th of the following month.",
    tags: ["VAT", "registration", "iTax", "filing"],
  },
  {
    slug: "benefits-of-outsourcing-payroll-kenya",
    title: "Benefits of Outsourcing Payroll Services in Kenya",
    category: "Accounting Services",
    author: "Gichuri & Partners",
    date: "2024-12-10",
    readTime: "5 min",
    excerpt: "Why more Kenyan businesses are outsourcing their payroll processing and how it saves time, money, and compliance headaches.",
    content: "Managing payroll in-house can be time-consuming and error-prone. Here's why outsourcing your payroll to professionals makes sense.\n\n## Cost Savings\n\nHiring a full-time payroll officer costs more than outsourcing to a professional firm.\n\n## Compliance Assurance\n\nPayroll regulations change frequently. Professional firms stay updated on PAYE rates, NSSF tiers, NHIF bands, and Housing Levy requirements.\n\n## Accuracy\n\nPayroll errors lead to employee dissatisfaction and KRA penalties. Professional processing ensures accuracy every time.",
    tags: ["payroll", "outsourcing", "PAYE", "NSSF"],
  },
  {
    slug: "kra-tax-audit-what-to-expect",
    title: "KRA Tax Audit: What to Expect and How to Prepare",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2024-12-05",
    readTime: "8 min",
    excerpt: "A KRA tax audit doesn't have to be scary. Learn what triggers audits, what to expect, and how to prepare for a smooth process.",
    content: "Receiving a KRA tax audit notice can be daunting, but preparation is key to a successful outcome.\n\n## Common Audit Triggers\n\nLarge VAT refund claims, inconsistencies between returns and third-party data, industry-wide audits, and random selection.\n\n## How to Prepare\n\nOrganize your records, review past returns for accuracy, and engage a tax professional immediately.\n\n## Your Rights\n\nYou have the right to be informed of the audit scope, to be represented by a tax agent, and to object to unfavorable findings.",
    tags: ["tax audit", "KRA", "preparation", "rights"],
  },
  {
    slug: "choosing-right-business-structure-kenya",
    title: "Choosing the Right Business Structure in Kenya",
    category: "Business Services",
    author: "Gichuri & Partners",
    date: "2024-11-28",
    readTime: "6 min",
    excerpt: "Sole proprietorship, partnership, or limited company? Guide to choosing the best business structure for your venture in Kenya.",
    content: "The business structure you choose affects everything from taxes to personal liability. Let's compare the options available in Kenya.\n\n## Sole Proprietorship\n\nSimplest structure, full control, but unlimited personal liability.\n\n## Partnership\n\nShared ownership and responsibility. Requires a partnership agreement.\n\n## Limited Company\n\nSeparate legal entity with limited liability for shareholders. Most suitable for growth and investment.",
    tags: ["business structure", "sole proprietorship", "partnership", "limited company"],
  },
  {
    slug: "digital-tax-obligations-kenya",
    title: "Understanding Digital Tax Obligations in Kenya",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2024-11-20",
    readTime: "7 min",
    excerpt: "Kenya's digital service tax and its implications for online businesses, e-commerce platforms, and digital content creators.",
    content: "Kenya has introduced taxes targeting the digital economy. If you earn income through digital platforms, you need to understand your obligations.\n\n## Digital Service Tax\n\nA 1.5% tax on gross transaction value of digital services. Applies to both resident and non-resident providers.\n\n## Who is Affected?\n\nOnline marketplaces, streaming services, digital content creators, online freelancers, and e-commerce platforms.\n\n## Compliance\n\nRegister for the digital service tax on iTax and file monthly returns.",
    tags: ["digital tax", "e-commerce", "online business", "DST"],
  },
  {
    slug: "tax-planning-strategies-kenyan-smes",
    title: "Tax Planning Strategies for Kenyan SMEs",
    category: "Tax Advisory Services",
    author: "Gichuri & Partners",
    date: "2024-11-15",
    readTime: "9 min",
    excerpt: "Legal tax planning strategies that can help Kenyan SMEs reduce their tax burden while maintaining full KRA compliance.",
    content: "Tax planning is not tax evasion. It's the legitimate use of tax laws to minimize your tax liability.\n\n## Key Strategies\n\nMaximize capital allowances, utilize losses brought forward, time your income and expenses, take advantage of SME-specific provisions.\n\n## Common Pitfalls\n\nAggressive tax planning can trigger KRA audits. Always ensure your strategies are legally sound.\n\n## Professional Advice\n\nA qualified tax advisor can identify opportunities specific to your business and industry.",
    tags: ["tax planning", "SME", "strategies", "compliance"],
  },
];

export function getBlogBySlug(slug: string) {
  return blogPosts.find(b => b.slug === slug);
}

export const newsArticles = [
  {
    slug: "kra-announces-new-tax-measures-2025",
    title: "KRA Announces New Tax Measures for 2025",
    category: "KRA Updates",
    date: "2025-02-01",
    excerpt: "Kenya Revenue Authority unveils new tax administration measures aimed at improving compliance and revenue collection in 2025.",
  },
  {
    slug: "kenya-finance-act-2024-key-changes",
    title: "Kenya Finance Act 2024: Key Changes You Need to Know",
    category: "Tax News",
    date: "2025-01-20",
    excerpt: "A summary of the most impactful changes introduced by the Finance Act 2024 and how they affect businesses and individuals.",
  },
  {
    slug: "nhif-to-shif-transition-guide",
    title: "NHIF to SHIF Transition: What Employers Need to Know",
    category: "Business News",
    date: "2025-01-15",
    excerpt: "The transition from NHIF to the Social Health Insurance Fund (SHIF) and its implications for employers and employees.",
  },
  {
    slug: "etims-compliance-deadline-extended",
    title: "eTIMS Compliance Deadline Extended for SMEs",
    category: "KRA Updates",
    date: "2025-01-10",
    excerpt: "KRA extends the eTIMS compliance deadline, giving small businesses more time to integrate their invoicing systems.",
  },
  {
    slug: "housing-levy-court-ruling-impact",
    title: "Housing Levy Court Ruling: Impact on Employers",
    category: "Tax News",
    date: "2025-01-05",
    excerpt: "Recent court rulings on the Housing Levy and what they mean for employer deductions and compliance.",
  },
  {
    slug: "kra-digital-transformation-itax-updates",
    title: "KRA Digital Transformation: iTax Platform Updates",
    category: "KRA Updates",
    date: "2024-12-20",
    excerpt: "KRA rolls out new iTax features aimed at simplifying tax filing and improving the taxpayer experience.",
  },
];
