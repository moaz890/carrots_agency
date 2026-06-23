import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/site.config";
import { generatePageMetadata } from "@/lib/seo";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
import projects from "@/content/portfolio/projects.json";
import testimonials from "@/content/testimonials.json";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Websites That Get You More Customers",
  description: siteConfig.defaultMeta.description,
  path: "/",
});

/* ─── Types ──────────────────────────────────────────────────── */
type Project = (typeof projects)[number];
type Testimonial = (typeof testimonials)[number];

/* ─── Data ───────────────────────────────────────────────────── */
const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);

const industries = [
  {
    id: "healthcare",
    icon: "🏥",
    title: "Healthcare",
    description: "Websites for doctors, clinics, specialists, and hospitals that help patients find and book appointments.",
    href: "/doctor-websites",
    examples: ["Doctors", "Clinics", "Hospitals"],
  },
  {
    id: "legal",
    icon: "⚖️",
    title: "Legal",
    description: "Professional websites for lawyers and law firms that build trust and attract serious clients.",
    href: "/lawyer-websites",
    examples: ["Lawyers", "Law Firms"],
  },
  {
    id: "real-estate",
    icon: "🏢",
    title: "Real Estate",
    description: "Lead-generating platforms for property companies that showcase projects and convert visitors into buyers.",
    href: "/real-estate-websites",
    examples: ["Property Companies", "Real Estate Agencies"],
  },
  {
    id: "local",
    icon: "🏪",
    title: "Local Business",
    description: "Modern websites for training centers, contractors, and service companies to grow locally.",
    href: "/doctor-websites",
    examples: ["Training Centers", "Contractors", "Service Companies"],
  },
];

const services = [
  {
    icon: "💻",
    title: "Website Development",
    description: "Modern, fast websites built with Next.js and TypeScript. Responsive, SEO-ready, and conversion-focused.",
    features: ["Business Websites", "Medical Websites", "Corporate Websites", "Landing Pages"],
  },
  {
    icon: "🔍",
    title: "SEO Optimization",
    description: "Get found on Google. We implement technical SEO, local SEO, and content strategy tailored to your industry.",
    features: ["Technical SEO", "Local SEO", "Content Strategy", "Google Maps Visibility"],
  },
  {
    icon: "🔧",
    title: "Website Maintenance",
    description: "Keep your website fast, secure, and up to date. We handle updates so you focus on your business.",
    features: ["Security Updates", "Performance Monitoring", "Content Updates", "Uptime Guarantee"],
  },
];

const problemPoints = [
  {
    icon: "👨‍⚕️",
    text: "Patients search Google for doctors before booking an appointment.",
  },
  {
    icon: "⚖️",
    text: "Clients research lawyers online before making contact.",
  },
  {
    icon: "🏠",
    text: "Real estate buyers compare companies online before deciding.",
  },
];

/* ─── Components ─────────────────────────────────────────────── */

function PortfolioCard({ project }: { project: Project }) {
  const industryColor: Record<string, string> = {
    "real-estate": "orange",
    healthcare: "dark",
    legal: "dark",
  };

  return (
    <article className="group relative bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      {/* Screenshot */}
      <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
        <Image
          src={project.image}
          alt={`${project.name} website`}
          fill
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-neutral-900 text-sm leading-tight">{project.name}</h3>
          <Badge variant={(industryColor[project.industryTag] as "orange" | "dark") ?? "light"}>
            {project.industry}
          </Badge>
        </div>

        <p className="text-neutral-500 text-xs leading-relaxed line-clamp-2">{project.description}</p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
          {project.tech.map((t) => (
            <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 font-medium">
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-2 border-t border-neutral-100">
          <Link
            href={project.caseStudyUrl}
            className="text-xs font-semibold text-primary hover:underline underline-offset-2 transition-colors"
          >
            View Case Study →
          </Link>
        </div>
      </div>
    </article>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <blockquote className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4">
      {/* Quote marks */}
      <span className="text-4xl text-primary font-serif leading-none select-none">"</span>

      <p className="text-neutral-700 text-sm leading-relaxed flex-1">{testimonial.quote}</p>

      <footer className="flex items-center gap-3 pt-3 border-t border-neutral-100">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs shrink-0">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="text-neutral-900 text-xs font-semibold leading-tight">{testimonial.author}</p>
          <p className="text-neutral-400 text-xs">{testimonial.role}</p>
        </div>
      </footer>
    </blockquote>
  );
}

/* ─── Page ───────────────────────────────────────────────────── */
export default function HomePage() {
  return (
    <>
      {/* ══════════════════════════════════════════
          SECTION 1: HERO
      ══════════════════════════════════════════ */}
      <section
        id="hero"
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-neutral-950"
        aria-label="Hero section"
      >
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-abstract.png"
            alt="Abstract web development visualization"
            fill
            className="object-cover opacity-40"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/40 to-neutral-950" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-8">
          <Badge variant="orange">Web Development & SEO Agency</Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
            We Build Websites That Help{" "}
            <span className="text-primary drop-shadow-[0_0_20px_rgba(249,115,22,0.5)]">Businesses</span>{" "}
            Get More Customers.
          </h1>

          <p className="text-white text-base sm:text-xl max-w-2xl leading-relaxed">
            Modern, fast, SEO-friendly websites for doctors, law firms, real estate companies, and local businesses.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/portfolio" variant="ghost-white" size="lg">
              View Our Work
            </Button>
            <Button href="/book-consultation" variant="primary" size="lg">
              Book Free Consultation
            </Button>
          </div>

          {/* Social proof stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-4 pt-8 border-t border-white/10 w-full">
            {[
              { value: "5+", label: "Projects Delivered" },
              { value: "3", label: "Industries Served" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold text-primary drop-shadow-[0_0_12px_rgba(249,115,22,0.6)]">{stat.value}</p>
                <p className="text-white text-xs mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-0.5 h-8 bg-gradient-to-b from-neutral-600 to-transparent animate-pulse" />
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2: PROBLEM AWARENESS
      ══════════════════════════════════════════ */}
      <section id="problem-awareness" className="py-24 bg-neutral-50" aria-labelledby="problem-heading">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="flex flex-col gap-6">
              <Badge variant="orange">The Problem</Badge>
              <h2 id="problem-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight leading-tight">
                Your competitors are getting{" "}
                <span className="text-primary">customers you&apos;re missing.</span>
              </h2>
              <p className="text-neutral-600 text-lg leading-relaxed">
                If your business doesn&apos;t have a strong online presence, potential clients are choosing your competitors — every single day.
              </p>
              <Button href="/book-consultation" variant="primary">
                Get Your Free Website Audit
              </Button>
            </div>

            <div className="flex flex-col gap-4">
              {problemPoints.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-5 bg-white rounded-xl border border-neutral-200 shadow-sm"
                >
                  <span className="text-2xl shrink-0">{point.icon}</span>
                  <p className="text-neutral-700 text-sm leading-relaxed">{point.text}</p>
                </div>
              ))}
              <div className="p-5 bg-neutral-900 rounded-xl text-white">
                <p className="text-sm leading-relaxed">
                  <span className="text-primary font-semibold">The result:</span>{" "}
                  Businesses without a professional website lose clients silently — without ever knowing it happened.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3: INDUSTRIES WE SERVE
      ══════════════════════════════════════════ */}
      <section id="industries" className="py-24 bg-white" aria-labelledby="industries-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-14">
          <SectionHeading
            eyebrow="Who We Serve"
            heading="Built for your industry."
            subheading="We don't build generic websites. Every project is crafted around the specific needs, audience, and goals of your industry."
            align="center"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                href={ind.href}
                className="group flex flex-col gap-4 p-6 rounded-2xl border border-neutral-200 hover:border-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl group-hover:bg-primary group-hover:scale-110 transition-all duration-200">
                  {ind.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-neutral-900 text-base group-hover:text-primary transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{ind.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {ind.examples.map((ex) => (
                    <span key={ex} className="text-xs px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-500">
                      {ex}
                    </span>
                  ))}
                </div>
                <span className="text-primary text-xs font-semibold group-hover:gap-2 flex items-center gap-1 transition-all">
                  See our work <span>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4: SERVICES OVERVIEW
      ══════════════════════════════════════════ */}
      <section id="services" className="py-24 bg-neutral-950" aria-labelledby="services-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-14">
          <SectionHeading
            eyebrow="What We Do"
            heading="Everything you need to grow online."
            subheading="From building your website to getting you found on Google — we handle the technical side so you can focus on your business."
            align="center"
            theme="dark"
          />

          <div className="grid sm:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col gap-5 p-7 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-primary/30 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                  {service.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-white text-base">{service.title}</h3>
                  <p className="text-neutral-200 text-sm leading-relaxed">{service.description}</p>
                </div>
                <ul className="flex flex-col gap-2 mt-auto">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-neutral-200 text-xs">
                      <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 5: FEATURED PROJECTS
      ══════════════════════════════════════════ */}
      <section id="portfolio" className="py-24 bg-white" aria-labelledby="portfolio-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Our Work"
              heading="Projects that speak for themselves."
              subheading="Real websites built for real businesses."
              align="left"
            />
            <Button href="/portfolio" variant="ghost" className="shrink-0">
              View All Projects →
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProjects.map((project) => (
              <PortfolioCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 6: TESTIMONIALS
      ══════════════════════════════════════════ */}
      <section id="testimonials" className="py-24 bg-neutral-50" aria-labelledby="testimonials-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-14">
          <SectionHeading
            eyebrow="Client Results"
            heading="What our clients say."
            subheading="Don't take our word for it. Here's what the businesses we've built for have to say."
            align="center"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 7: FINAL CTA
      ══════════════════════════════════════════ */}
      <section
        id="final-cta"
        className="py-24 bg-neutral-950"
        aria-labelledby="cta-heading"
      >
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-8">
          <Badge variant="orange">Let&apos;s Work Together</Badge>

          <h2
            id="cta-heading"
            className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            Ready to grow your{" "}
            <span className="text-primary">online presence?</span>
          </h2>

          <p className="text-white/75 text-lg max-w-xl leading-relaxed">
            Book a free 30-minute consultation. We&apos;ll analyze your situation and show you exactly how we can help.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Schedule Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              View Our Work First
            </Button>
          </div>

          <p className="text-white/40 text-xs">
            Free consultation · No commitment · Response within 24 hours
          </p>

          {/* WhatsApp CTA */}
          <div className="mt-2 flex items-center gap-2">
            <span className="text-white/60 text-sm">Or reach us directly on</span>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#25D366] hover:underline underline-offset-2"
            >
              <span>💬</span> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
