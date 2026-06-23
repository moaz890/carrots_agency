import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import projects from "@/content/portfolio/projects.json";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "In-Depth Case Studies",
  description: "Read detailed case studies from Carrots Agency. Discover how we built custom platforms and configured advanced local SEO to drive real business growth.",
  path: "/case-studies",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function CaseStudiesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Case Studies"
        title="Real stories. Measurable business outcomes."
        description="We don't just design interfaces. We analyze business constraints, engineer custom solutions, and map SEO strategies that drive conversions."
      />

      {/* ── Section: Grid ── */}
      <section className="py-24 bg-neutral-50" aria-label="Case Studies Grid">
        <div className="max-w-6xl mx-auto px-6">
          <PortfolioGrid projects={projects} />
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Ready to scale?</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s write your business success story.
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            From specialized clinic bookings to custom real estate listings — we build platforms that solve your specific bottleneck. Book your consultation today.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              View Showcase
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
