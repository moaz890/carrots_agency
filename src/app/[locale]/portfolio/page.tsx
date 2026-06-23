import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import projects from "@/content/portfolio/projects.json";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Our Work & Case Studies",
  description: "Explore completed projects and client success stories by Carrots Agency. We design custom high-performance websites for doctors, lawyers, and real estate.",
  path: "/portfolio",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function PortfolioPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our Work"
        title="Custom websites built for growth."
        description="We don't build generic templates. Explore our real-world projects and see how we help businesses win clients and rank locally."
      />

      {/* ── Section: Grid ── */}
      <section className="py-24 bg-neutral-50" aria-label="Projects Showcase">
        <div className="max-w-6xl mx-auto px-6">
          <PortfolioGrid projects={projects} />
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Want similar results?</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s build your custom growth platform.
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Every business needs a unique approach. Schedule your free consultation to outline requirements, design scope, and technical SEO layout.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/about" variant="ghost-white" size="lg">
              Learn About Carrots
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
