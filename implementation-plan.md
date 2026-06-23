# Carrots Agency — Implementation Plan

---

## 1. Project Overview

### Business Goals
Carrots Agency is a web development and SEO studio targeting local professional businesses. The website is not a portfolio brochure — it is a **lead generation machine** designed to attract, qualify, and convert business owners into paying clients.

### Target Audience
- Doctors, clinics, and medical centers
- Lawyers and law firms
- Real estate companies and property agencies
- Local businesses (training centers, contractors, service companies)

### Main Conversion Goals
1. Book a free consultation (primary CTA throughout the site)
2. View portfolio / case studies (trust-building path)
3. Explore service-specific landing pages (intent matching)

### Website Objectives
- Establish authority and trust with proof (case studies, testimonials)
- Answer the four visitor questions: Who are you? Why trust you? Can you help me? How do I contact you?
- Rank on Google for niche keywords (doctor websites, lawyer websites, SEO for doctors, etc.)
- Generate inbound leads without paid advertising dependency

---

## 2. Information Architecture

```
/                          → Homepage
/portfolio                 → Portfolio (all projects)
/case-studies              → Case Studies index
  /case-studies/[slug]     → Individual case study
/services                  → Services overview (optional hub)
  /doctor-websites         → Service landing page
  /lawyer-websites         → Service landing page
  /real-estate-websites    → Service landing page
  /seo-for-doctors         → Service landing page
/pricing                   → Pricing packages
/blog                      → Blog index
  /blog/[slug]             → Individual blog post
/about                     → About the agency
/book-consultation         → Consultation booking (Contact)
```

---

## 3. Page Breakdown

---

### Homepage (`/`)

#### Purpose
First impression and trust anchor. Qualifies visitors by industry, communicates the value proposition, and routes them toward portfolio or consultation booking.

#### Main Sections
1. Hero — headline, supporting text, two CTAs
2. Problem Awareness — why businesses lose clients without a website
3. Industries We Serve — Healthcare, Legal, Real Estate, Local Business (each linking to a service page)
4. Services Overview — Website Dev, SEO, Maintenance
5. Featured Projects — 3–4 selected portfolio cards
6. Testimonials — social proof carousel or grid
7. Final CTA — "Ready to Grow Your Online Presence?"

#### Conversion Goal
Get the visitor to either browse the portfolio (trust path) or book a free consultation (direct path).

#### SEO Goal
Target broad agency-level intent: "web design agency for doctors," "professional website for small business," "SEO agency."

---

### Portfolio (`/portfolio`)

#### Purpose
Demonstrate real-world results. Show the breadth and quality of past work. Each project provides enough context to let potential clients self-identify.

#### Main Sections
1. Page header — short positioning statement
2. Filter bar — filter by industry (Healthcare, Legal, Real Estate, General)
3. Project grid — cards with cover image, name, industry, tech stack, links
4. CTA strip — "Want a website like this? Book a consultation."

#### Conversion Goal
Move visitors to individual case studies for deeper trust, or directly to the consultation form.

#### SEO Goal
"Portfolio" + agency keywords; secondary benefit of internal linking to case studies.

---

### Case Studies Index (`/case-studies`)

#### Purpose
Aggregate page for all case studies. Supports SEO and acts as a credibility hub.

#### Main Sections
1. Page header with brief description
2. Case study cards — project name, industry, one-line outcome, thumbnail, link

#### Conversion Goal
Drive visitors into individual case study pages and ultimately to consultation booking.

#### SEO Goal
"Web design case studies," "agency results," niche project keywords.

---

### Individual Case Study (`/case-studies/[slug]`)

#### Purpose
Deep-dive proof document. This is the most persuasive page on the site.

#### Main Sections
1. Project overview (client industry, scope)
2. Challenge — the problem that existed before
3. Solution — how the website solved it
4. Features delivered (SEO, booking, blog, responsive, forms)
5. Technologies used
6. Outcome — business value created (rankings, bookings, traffic)
7. CTA — "Want similar results? Book a free consultation."

#### Conversion Goal
Book a free consultation after reading the proof.

#### SEO Goal
Long-tail keywords: "doctor website case study," "clinic website Next.js," client name / specialty searches.

---

### Service Landing Pages

Each service page shares the same structural template:

#### Shared Section Template
1. Hero — headline targeting the specific audience
2. Why this industry needs a website — pain points
3. What we deliver — feature list relevant to the industry
4. Proof — relevant portfolio items / case study links
5. Testimonial(s) from same industry
6. FAQ — common objections
7. CTA — "Book a free consultation"

#### `/doctor-websites`
**Purpose:** Convert doctors searching for a web developer who understands healthcare.
**SEO Goal:** "doctor website design," "clinic website," "medical website developer."

#### `/lawyer-websites`
**Purpose:** Convert lawyers and law firms looking for credibility online.
**SEO Goal:** "lawyer website design," "law firm website."

#### `/real-estate-websites`
**Purpose:** Attract real estate agencies needing lead-gen sites with property showcases.
**SEO Goal:** "real estate website design," "property website."

#### `/seo-for-doctors`
**Purpose:** Capture medical professionals searching for local/medical SEO services.
**SEO Goal:** "SEO for doctors," "medical SEO," "Google ranking for clinics."

---

### Pricing (`/pricing`)

#### Purpose
Reduce friction by setting clear price anchors. Helps self-qualification.

#### Main Sections
1. Pricing header — short framing statement
2. Three pricing cards — Starter, Growth, Authority
3. Package comparison table (optional)
4. FAQ — "What if I need something custom?"
5. CTA — "Not sure which plan? Book a free call."

#### Conversion Goal
Move undecided visitors to the consultation form rather than leaving.

#### SEO Goal
"Web design pricing," "website packages small business."

---

### Blog (`/blog`)

#### Purpose
Organic traffic engine. Each article targets a specific keyword and routes readers toward service pages or the consultation form.

#### Main Sections
1. Blog index header
2. Featured / latest article
3. Category filters — Healthcare, Legal, Real Estate, General Business
4. Article card grid — title, category, date, read time, excerpt, thumbnail
5. Sidebar (optional) — popular posts, CTA widget

#### Conversion Goal
Capture organic search traffic and convert via in-article CTAs and sidebar.

#### SEO Goal
Long-tail keyword capture for all target industries.

---

### Individual Blog Post (`/blog/[slug]`)

#### Main Sections
1. Article header — title, category, date, author
2. Featured image
3. Article body — H2/H3 structure, internal links
4. Author bio
5. Related articles
6. CTA block — relevant service or consultation booking

#### Conversion Goal
Route informed readers to a matching service page or consultation form.

#### SEO Goal
Target one primary keyword per article; support with related long-tail variants.

---

### About (`/about`)

#### Purpose
Build human trust. Tell the story of why the agency exists and who it serves.

#### Main Sections
1. Origin story — why the agency was created
2. Mission — who it helps and what it stands for
3. What makes Carrots different
4. Team (if applicable)
5. Values — authenticity, results, communication
6. CTA — "Let's work together."

#### Conversion Goal
Convert visitors who need a human connection before they reach out.

#### SEO Goal
Brand searches; light "web agency" keywords.

---

### Book Consultation (`/book-consultation`)

#### Purpose
Lowest friction possible. The visitor has already decided — just make it easy to reach out.

#### Main Sections
1. Headline — "Book A Free Consultation"
2. Short form — Name, Business Type, Phone/Email, Brief message
3. WhatsApp quick-link button
4. Email address
5. Short reassurance copy — "We'll respond within 24 hours."

#### Conversion Goal
Submit the form or open WhatsApp.

#### SEO Goal
"Free consultation web design," branded search.

---

## 4. Component Architecture

### Layout Components
| Component | Description |
|---|---|
| `Navbar` | Sticky top nav with logo, links, CTA button |
| `Footer` | Links, contact info, social links, copyright |
| `PageHeader` | Reusable hero banner for inner pages |

### UI / Shared Components
| Component | Description |
|---|---|
| `Button` | Primary, secondary, ghost variants |
| `SectionHeading` | Consistent heading + subtext block |
| `Badge` | Industry or tech tag label |
| `Divider` | Decorative section separator |

### Content Components
| Component | Description |
|---|---|
| `PortfolioCard` | Cover image, name, industry, tech, links |
| `CaseStudyCard` | Thumbnail, project name, one-line outcome |
| `CaseStudyBlock` | Full case study page layout sections |
| `ServiceCard` | Icon, title, short description |
| `IndustryCard` | Icon, industry name, short copy, link |
| `PricingCard` | Package name, price, features list, CTA |
| `BlogCard` | Thumbnail, category, title, excerpt, date |
| `TestimonialCard` | Quote, client name, business type |
| `FAQItem` | Accordion-style question and answer |

### Conversion Components
| Component | Description |
|---|---|
| `CTASection` | Full-width CTA strip with headline and buttons |
| `ConsultationForm` | Name, business type, contact, message fields |
| `WhatsAppButton` | Floating or inline WhatsApp CTA |

### SEO Components
| Component | Description |
|---|---|
| `SEOHead` | Wrapper for page metadata (title, description, OG) |
| `StructuredData` | JSON-LD schema injection per page type |
| `BreadcrumbNav` | Breadcrumb for case studies and blog posts |

---

## 5. Content Requirements

### Homepage
- **Headline:** "We Build Websites That Help Businesses Get More Customers."
- **Supporting text:** "Modern, fast, SEO-friendly websites for doctors, law firms, real estate companies, and local businesses."
- **Images:** Hero visual (agency mockup or device frames), industry icons, project screenshots
- **Testimonials:** Minimum 3 — one per major industry (doctor, lawyer, real estate)
- **Featured projects:** 3–4 portfolio items with screenshots, industry tags, and case study links
- **CTAs:** "View Our Work" → `/portfolio`, "Book Free Consultation" → `/book-consultation`

### Portfolio
- Every project: cover image, name, industry tag, tech stack badges, live link, case study link
- Minimum 4–6 projects at launch

### Case Studies
- Each case study: 1 hero image, challenge narrative, solution narrative, feature list, tech list, outcome metrics
- Target: minimum 2 detailed case studies at launch

### Service Pages
- Each page: 1 hero image relevant to the industry, feature icons, 1 related testimonial, 1 relevant case study block

### Pricing
- Clear feature lists per package; one "Most Popular" badge on Growth tier
- Optional: short comparison table

### Blog
- Minimum 3 seed articles at launch — one per category (Healthcare, Legal, General Business)
- Each article: featured image, H2/H3 structure, meta description, internal links, CTA block

### About
- Agency origin story (2–3 paragraphs)
- Differentiators (3–4 bullet points or cards)
- Optional: team photo or founder photo

### Book Consultation
- Form fields: Full Name, Business Type (dropdown), Email or Phone, Message (optional)
- WhatsApp number and Email address
- Reassurance copy

---

## 6. SEO Strategy

### Metadata Requirements
Every page must define:
- `<title>` — unique, keyword-rich, under 60 characters
- `<meta name="description">` — compelling, under 160 characters
- `<link rel="canonical">` — self-referencing canonical on all pages

### Open Graph Strategy
- Every page gets `og:title`, `og:description`, `og:image`, `og:url`, `og:type`
- Blog posts and case studies use `og:type = article`
- OG image dimensions: 1200×630px

### Canonical Strategy
- Self-referencing canonicals on all pages
- Blog pagination uses `rel="next"` / `rel="prev"`
- No duplicate content between service pages — each must have unique copy

### Internal Linking Strategy
- Homepage → Portfolio, Case Studies, all Service pages, Blog
- Service pages → relevant Case Studies, related Blog articles
- Blog posts → matching Service pages, Consultation page
- Case Studies → Portfolio, related Service pages, Consultation page
- Footer → all main pages

### Blog SEO Structure
- URL: `/blog/[slug]` — slug is keyword-based (e.g., `/blog/why-doctors-need-websites`)
- Each post targets one primary keyword
- Structured data: `Article` JSON-LD schema
- Author and publish date visible in markup

### Case Study SEO Structure
- URL: `/case-studies/[slug]` — slug uses client name or specialty
- Structured data: `WebPage` or `Article` JSON-LD
- Breadcrumb: Home → Case Studies → [Project Name]

### Service Page SEO Structure
- Dedicated URL per service (not nested under `/services/`)
- Each page targets 1–2 primary industry+service keywords
- Structured data: `Service` or `LocalBusiness` JSON-LD where applicable

---

## 7. Technical Architecture

### Stack
- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** TailwindCSS v3
- **i18n:** next-intl (for future Arabic localization)
- **Content:** Local MDX files or JSON for blog and case studies at launch

### Route Structure
```
app/
  [locale]/
    page.tsx                        → Homepage
    layout.tsx                      → Root layout with Navbar + Footer
    portfolio/page.tsx
    case-studies/
      page.tsx
      [slug]/page.tsx
    doctor-websites/page.tsx
    lawyer-websites/page.tsx
    real-estate-websites/page.tsx
    seo-for-doctors/page.tsx
    pricing/page.tsx
    blog/
      page.tsx
      [slug]/page.tsx
    about/page.tsx
    book-consultation/page.tsx
```

### Folder Structure
```
/
├── app/
│   └── [locale]/
├── components/
│   ├── layout/         → Navbar, Footer, PageHeader
│   ├── ui/             → Button, Badge, SectionHeading, Divider
│   ├── content/        → PortfolioCard, CaseStudyCard, BlogCard, etc.
│   ├── conversion/     → CTASection, ConsultationForm, WhatsAppButton
│   └── seo/            → SEOHead, StructuredData, BreadcrumbNav
├── content/
│   ├── blog/           → MDX files for blog posts
│   ├── case-studies/   → MDX files for case studies
│   └── portfolio/      → JSON data for portfolio items
├── lib/
│   ├── seo.ts          → Metadata generation utilities
│   ├── mdx.ts          → MDX parsing helpers
│   └── utils.ts        → General helpers
├── public/
│   ├── images/
│   └── og/             → OG images
├── styles/
│   └── globals.css
├── messages/
│   ├── en.json
│   └── ar.json         → Prepared for Arabic (next-intl)
└── next.config.ts
```

### Shared Libraries
- `lib/seo.ts` — `generateMetadata()` helper, OG defaults, JSON-LD generators
- `lib/mdx.ts` — parse and render blog/case study MDX files
- `lib/utils.ts` — `cn()` classnames helper, date formatting, slug utilities
- `content/` — flat-file data layer; swap for CMS later without component refactoring

### SEO Utilities (`lib/seo.ts`)
Functions to define:
- `generatePageMetadata(title, description, path, ogImage?)`
- `generateArticleMetadata(post)`
- `generateServiceMetadata(service)`
- `getStructuredData(type, data)`

### Data Organization
- **Portfolio items:** `content/portfolio/projects.json`
- **Case studies:** `content/case-studies/[slug].mdx`
- **Blog posts:** `content/blog/[slug].mdx`
- **Pricing data:** `content/pricing.json`
- **Testimonials:** `content/testimonials.json`

---

## 8. Design System

### Typography Hierarchy
| Role | Font | Weight | Size (desktop) |
|---|---|---|---|
| Display / Hero | Inter or Outfit | 700–800 | 56–72px |
| H1 | Inter | 700 | 40–48px |
| H2 | Inter | 600 | 28–36px |
| H3 | Inter | 600 | 20–24px |
| Body | Inter | 400 | 16–18px |
| Caption / Label | Inter | 500 | 12–14px |

### Color System
| Token | Value | Usage |
|---|---|---|
| Primary | `#F97316` | CTAs, highlights, brand accent |
| Primary Dark | `#C2510F` | Hover states |
| Neutral 900 | `#0F0F0F` | Body text |
| Neutral 700 | `#3A3A3A` | Secondary text |
| Neutral 300 | `#D1D5DB` | Borders |
| Neutral 100 | `#F5F5F5` | Light backgrounds |
| White | `#FFFFFF` | Cards, sections |

> Orange is used sparingly. The majority of the UI stays neutral and clean to feel modern and premium.

### Spacing System
Follow TailwindCSS default spacing scale (4px base unit).
- Sections: `py-24` (96px) on desktop, `py-16` on mobile
- Card grids: `gap-8` between cards
- Internal card padding: `p-6` or `p-8`

### Component Consistency Rules
- All cards: `rounded-2xl`, `border border-neutral-200`, `shadow-sm` hover lift
- All primary buttons: orange fill, white text, `rounded-full`, `px-6 py-3`
- All ghost buttons: transparent, orange border and text
- Mobile-first: 1 col → 2 col → 3 col grid breakpoints
- Smooth `transition-all duration-200` on all interactive elements
- No overuse of animations — subtle hover transforms only
- One H1 per page — no exceptions

---

## 9. Development Phases

---

### Phase 1 — Foundation
**Objective:** Establish project scaffold, design system, and base configuration.

**Deliverables:**
- Next.js 15 project initialized with App Router and TypeScript
- TailwindCSS configured with custom design tokens
- next-intl configured (English default, Arabic prepared)
- Root layout with placeholder Navbar and Footer
- `globals.css` with base styles and typography reset
- Folder structure created per architecture spec
- `lib/utils.ts`, `lib/seo.ts` stubs

**Dependencies:** None

---

### Phase 2 — Layout Components
**Objective:** Build all shared layout components every page depends on.

**Deliverables:**
- `Navbar` — logo, nav links, "Book Consultation" CTA, mobile hamburger
- `Footer` — sitemap links, contact info, WhatsApp, copyright
- `PageHeader` — reusable inner-page hero banner
- `Button` — primary, secondary, ghost variants
- `SectionHeading` — heading + subtitle pattern
- `Badge`, `Divider`

**Dependencies:** Phase 1

---

### Phase 3 — Homepage
**Objective:** Build and polish the highest-priority page.

**Deliverables:**
- Hero section
- Problem Awareness section
- Industries We Serve (`IndustryCard`)
- Services Overview (`ServiceCard`)
- Featured Projects (`PortfolioCard`, placeholder data)
- Testimonials (`TestimonialCard`)
- Final CTA (`CTASection`)
- Homepage metadata and OG image

**Dependencies:** Phase 2

---

### Phase 4 — About & Book Consultation
**Objective:** Complete the trust and conversion pages.

**Deliverables:**
- `/about` — story, values, differentiators, team
- `/book-consultation` — form, WhatsApp, email, reassurance
- `ConsultationForm` with client-side validation
- `WhatsAppButton` (floating + inline variants)
- Metadata for both pages

**Dependencies:** Phase 3

---

### Phase 5 — Portfolio & Case Studies
**Objective:** Build the proof engine — most persuasive section of the site.

**Deliverables:**
- `/portfolio` — filter grid, `PortfolioCard`, CTA strip
- `/case-studies` — index with `CaseStudyCard` grid
- `/case-studies/[slug]` — MDX-driven case study template
- `BreadcrumbNav`, `CaseStudyBlock`, `StructuredData`
- Minimum 2 seed case studies in MDX
- Portfolio data in JSON

**Dependencies:** Phase 4; content for 2+ projects available

---

### Phase 6 — Service Pages & Pricing
**Objective:** Capture industry-specific search traffic and convert it.

**Deliverables:**
- `/doctor-websites`, `/lawyer-websites`, `/real-estate-websites`, `/seo-for-doctors`
- Reusable `ServiceFeatureBlock` section
- `FAQItem` accordion component
- `/pricing` with `PricingCard` and optional comparison table
- JSON-LD `Service` schema per service page
- Unique metadata per page

**Dependencies:** Phase 5

---

### Phase 7 — Blog
**Objective:** Launch the organic traffic engine with seed content.

**Deliverables:**
- `/blog` index with category filters and `BlogCard` grid
- `/blog/[slug]` MDX-driven post template
- `lib/mdx.ts` (frontmatter, reading time)
- Author bio block, related articles block, in-article CTA
- `Article` JSON-LD structured data
- 3 seed blog posts (one per major category)
- RSS feed at `/feed.xml`
- Auto-generated `sitemap.xml`

**Dependencies:** Phase 6

---

### Phase 8 — SEO Implementation
**Objective:** Wire all metadata, structured data, and indexing signals site-wide.

**Deliverables:**
- `generateMetadata()` on all pages via `lib/seo.ts`
- `robots.txt` configured
- `sitemap.xml` auto-generated from all routes + slugs
- OG images defined per page type
- Canonical tags on all pages
- Internal linking audit — all pages reachable from ≥2 other pages
- `LocalBusiness` JSON-LD on Homepage
- `WebSite` JSON-LD with sitelinks searchbox on Homepage
- `BreadcrumbList` JSON-LD on case studies and blog posts

**Dependencies:** Phase 7

---

### Phase 9 — Optimization & Launch
**Objective:** Polish, test, and deploy.

**Deliverables:**
- Core Web Vitals audit (LCP, CLS, INP)
- Image optimization via `next/image` (WebP, sizing)
- Font optimization via `next/font`
- Lazy loading for off-screen sections
- Accessibility audit (WCAG 2.1 AA)
- Cross-browser and mobile QA
- Google Analytics 4 / Plausible integration
- Deployment to Vercel with custom domain
- 301 redirects if domain has prior history
- Google Search Console submission

**Dependencies:** Phase 8

---

## 10. Launch Checklist

### SEO Checklist
- [ ] Every page has a unique `<title>` under 60 characters
- [ ] Every page has a unique `<meta name="description">` under 160 characters
- [ ] Self-referencing canonical tags on all pages
- [ ] OG image defined for all pages (1200×630px)
- [ ] `robots.txt` is correct and not blocking indexable pages
- [ ] `sitemap.xml` submitted to Google Search Console
- [ ] JSON-LD validates in Google's Rich Results Test
- [ ] Internal links confirmed across all pages
- [ ] No broken links (404s) on any page
- [ ] Blog slugs are keyword-based
- [ ] No duplicate content between service pages
- [ ] RSS feed accessible at `/feed.xml`

### Performance Checklist
- [ ] Lighthouse Performance score ≥ 90 on mobile
- [ ] LCP < 2.5 seconds
- [ ] CLS < 0.1
- [ ] All images use `next/image` with `width`, `height`, and `alt`
- [ ] Fonts loaded via `next/font` (no layout shift)
- [ ] No render-blocking scripts
- [ ] JS bundle size reviewed; no unnecessary dependencies

### Accessibility Checklist
- [ ] Color contrast ratio ≥ 4.5:1 for all text
- [ ] All interactive elements keyboard-accessible
- [ ] All images have descriptive `alt` text
- [ ] Form inputs have associated `<label>` elements
- [ ] Skip-to-content link present
- [ ] Focus ring visible on all interactive elements
- [ ] One H1 per page — logical heading hierarchy
- [ ] ARIA labels on icon-only buttons

### Conversion Checklist
- [ ] "Book a Free Consultation" CTA appears on every page
- [ ] WhatsApp button visible on mobile without scrolling
- [ ] Consultation form has minimal fields (max 4–5)
- [ ] Form includes success and error states
- [ ] At least 1 testimonial on every service page
- [ ] Portfolio and case study links reachable from homepage
- [ ] All CTA buttons have clear, action-oriented labels
- [ ] Pricing page includes a "Not sure? Book a call" fallback
