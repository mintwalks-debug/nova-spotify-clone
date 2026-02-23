

# Gichuri & Partners — Full Website Build Plan

## Brand & Design System
- **Colors**: Navy Blue (#1B2A6B), Crimson Red (#C8102E), White, Light Grey (#F5F6FA)
- **Fonts**: Playfair Display (headings), DM Sans (body) via Google Fonts
- **Tailwind CSS** with custom theme extending the brand colors
- **Animations**: Fade-in on page load, count-up stats, scroll-triggered reveals, pulsing WhatsApp FAB

---

## Global Components (Built First)
1. **Sticky Navbar** — Logo, mega-dropdown menus (Services, KRA Services, Resources), About, Contact, "Free Consultation" CTA button. Transparent → solid navy on scroll. Mobile hamburger menu.
2. **Footer** — 5-column layout: branding, Services links, KRA Services links, Resources, Contact info + office hours. Newsletter signup bar. Copyright with ICPAK/KRA badges.
3. **WhatsApp FAB** — Floating green button, bottom-right, pulsing animation, links to WhatsApp.
4. **Back-to-Top Button** — Appears on scroll.
5. **ScrollToTop** — Resets scroll on route changes.
6. **Breadcrumbs** — On all inner pages.

---

## Pages

### Home Page (/)
- Hero slider (3 slides with CTAs and animated headlines)
- Floating consultation form card
- Scrolling marquee ticker bar (credentials)
- Count-up statistics section (12+ years, 500+ clients, etc.)
- "Why Gichuri vs Big Firms vs DIY" comparison table
- Services grid (6 cards)
- KRA Specialist section (4 pain-point cards)
- Industries served icon grid
- Testimonials carousel
- PAYE Calculator teaser
- Latest blog posts (3 cards)
- CTA banner
- Trust/partner logos bar

### PAYE Calculator (/paye-calculator)
- Full Kenya 2024/2025 PAYE calculator with gross salary input
- Auto-computed NSSF Tier I & II, NHIF (official bands), KRA tax bands, personal relief
- Color-coded results breakdown table with animated number reveals
- Monthly/annual toggle, copy & reset buttons
- Explainer sections: What is PAYE, tax band tables, NHIF table, NSSF table
- FAQ accordion (10 questions)
- Sidebar CTA for PAYE filing help
- Additional routes: /best-paye-calculator-for-kenya, /best-paye-tax-calculator-for-kenya

### About Us (/about-us)
- Hero with tagline
- Timeline (2013–2025 milestones)
- Mission & Vision cards
- Values (6 icon cards)
- Team grid (photo placeholders, names, titles)
- Comparison vs big firms
- Certifications section

### Contact (/contact-us)
- Split layout: Map placeholder + contact info + quick-action cards (Call, WhatsApp, Email) on left
- Full contact form on right (Name, Phone, Email, Company, Service, Source, Message)
- **Backend**: Form submissions saved to database
- Success message on submit
- FAQ section

### Tax Appointment (/tax-appointment)
- Calendar date picker, time slot grid
- Consultation type selector (In-person, Phone, Video, WhatsApp)
- Booking form (Name, Phone, Email, Company, Issue)
- **Backend**: Appointments saved to database
- Confirmation card on submit
- Benefits section

### 7 Main Service Pages
Pages for: Auditing, Accounting, Bookkeeping, Tax Advisory, Business Registration, Payroll, International Tax
- Each page follows a shared template: breadcrumb, hero banner, "What is" section, offerings list, "Who needs this" tags, process stepper, benefits cards, industries, related services, FAQ accordion, bottom CTA form

### 13 KRA Specialist Service Pages
Pages for: KRA Tax Agent, Tax Audit, Tax Appeals Tribunal, Compliance Certificate, Waiver Letters, Tax Assessment, Manual Waiver, Foreigner PIN Registration, PIN for Foreigners, Company PIN, Self-Help Group PIN, Foreign Company Registration, Business Advisory
- Same template as service pages with added urgency banner ("Act Fast — KRA Penalties Grow Daily") and KRA deadline info

### News & Media (/news-media)
- Filter bar (All, Tax News, KRA Updates, Business News)
- News card grid with thumbnails, dates, categories
- Pagination
- Individual article template with share buttons and related articles

### Blog (/blogs)
- Search bar, sidebar (categories, recent posts, tags, CTA)
- Blog card grid with pagination
- Category filter pages
- **Backend**: Blog posts managed via database (admin CMS)

### 24 Blog Article Pages
- Reading progress bar, breadcrumb, article header, featured image
- Article body with callout boxes, internal CTAs, data tables
- Sticky table of contents sidebar
- Related articles, expert help CTA box
- **Backend**: Content pulled from database

### 404 Page
- Navy background, "Page not found", helpful navigation links

---

## Backend (Lovable Cloud / Supabase)

### Database Tables
1. **contact_submissions** — Name, phone, email, company, service, source, message, created_at
2. **appointments** — Name, phone, email, company, date, time_slot, consultation_type, issue, status, created_at
3. **blog_posts** — Title, slug, category, author, content, excerpt, featured_image_url, read_time, published, created_at, updated_at
4. **news_articles** — Title, slug, category, content, excerpt, thumbnail_url, published, created_at

### Admin Functionality
- Simple admin page to create/edit/delete blog posts and news articles

---

## Performance & UX
- Intersection Observer for scroll animations
- Lazy loading for images and non-critical sections
- Mobile-first responsive design
- Accessible: aria-labels, semantic HTML, keyboard navigation
- Page transition fade-in animations
- React Router v6 with all 50+ routes

