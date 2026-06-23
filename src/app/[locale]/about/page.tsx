import { generatePageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site.config";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "About Us",
  description: "Learn about the mission, values, and story of Carrots Agency. We build high-performance websites that help local businesses get more customers.",
  path: "/about",
});

/* ─── Data ───────────────────────────────────────────────────── */
const differentiators = [
  {
    icon: "⚡",
    title: "Custom, Zero-Template Code",
    description: "Every website is built from scratch using Next.js for maximum speed and security. We don't use bloated WordPress templates or drag-and-drop builders that slow your site down.",
  },
  {
    icon: "📈",
    title: "Technical & Local SEO Focus",
    description: "A website is useless if nobody can find it. We design with search engines in mind, configuring Google Search Console, high-performance meta tags, and local SEO to put your business on the map.",
  },
  {
    icon: "👤",
    title: "Direct Founder Communication",
    description: "No project managers, no middlemen, no miscommunication. You work directly with the developer building your site. This means faster delivery, absolute precision, and direct alignment on your goals.",
  },
];

/* ─── Page ───────────────────────────────────────────────────── */
export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Story"
        title="We build websites that get you more customers."
        description="Carrots Agency was founded with a single mission: to help local businesses succeed online by building high-performance, conversion-focused websites."
      />

      {/* ── Section: Our Mission ── */}
      <section className="py-24 bg-white" aria-labelledby="mission-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col gap-6 text-center">
            <Badge variant="orange" className="w-fit mx-auto">The Mission</Badge>
            <h2 id="mission-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Why Carrots Agency Exists
            </h2>
            <p className="text-neutral-700 text-lg leading-relaxed max-w-3xl mx-auto">
              "I founded Carrots Agency because I saw local business owners struggling to gain visibility in their communities and the wider digital world. Using my technical knowledge and experience, I build websites that solve this exact problem."
            </p>
            <div className="w-12 h-0.5 bg-primary/30 mx-auto mt-4" />
          </div>
        </div>
      </section>

      {/* ── Section: What Makes Us Different ── */}
      <section className="py-24 bg-neutral-50" aria-labelledby="diff-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
          <SectionHeading
            eyebrow="What Makes Us Different"
            heading="Why choose Carrots Agency?"
            subheading="We reject corporate buzzwords and focus entirely on measurable results that help your business grow."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {differentiators.map((diff) => (
              <div
                key={diff.title}
                className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">
                  {diff.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-neutral-900 text-lg leading-snug">{diff.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{diff.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section: About the Founder ── */}
      <section className="py-24 bg-white" aria-labelledby="founder-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Left/Top Content */}
            <div className="md:col-span-2 flex flex-col gap-6">
              <Badge variant="orange" className="w-fit">Founder & Developer</Badge>
              <h2 id="founder-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
                One-on-One Partner for Your Business
              </h2>
              <p className="text-neutral-600 text-sm leading-relaxed">
                Carrots Agency is not a bloated agency with layers of project managers and account executives. It is a dedicated, independent web development and SEO practice run directly by me.
              </p>
              <p className="text-neutral-600 text-sm leading-relaxed">
                When you partner with Carrots Agency, you work directly with the person writing the code, optimization configurations, and SEO mappings. This ensures absolute precision, clear communication, and a website that perfectly aligns with your strategic business goals.
              </p>
            </div>

            {/* Right/Bottom Card */}
            <div className="bg-neutral-950 rounded-2xl p-6 border border-neutral-800 text-white flex flex-col justify-between aspect-square">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xl">
                👨‍💻
              </div>
              <div className="flex flex-col gap-2">
                <p className="font-bold text-lg text-white">Direct & Focused</p>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  No middlemen. No overhead. Just direct, transparent execution focused 100% on your business outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Ready to Start?</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s build a website that grows your business.
          </h2>

          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Schedule a free 30-minute consultation. We&apos;ll discuss your project, analyze your industry requirements, and design a custom roadmap.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              See Our Portfolio
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
