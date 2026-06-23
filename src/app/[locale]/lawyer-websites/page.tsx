import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Premium Websites for Lawyers & Law Firms",
  description: "Affordable premium website design for Egyptian lawyers. Establish corporate trust, attract high-value business retainers, and build digital authority.",
  path: "/lawyer-websites",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function LawyerWebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal Niche"
        title="Attract high-value corporate retainers with elite branding."
        description="A specialized website designed for Egyptian lawyers and law firms. Establish executive authority, attract corporate clients, and scale your firm's revenue in EGP."
      />

      {/* ── Section: Economic Reality / ROI ── */}
      <section className="py-24 bg-white" aria-labelledby="roi-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col gap-6 text-center">
            <Badge variant="orange" className="w-fit mx-auto">Market Strategy</Badge>
            <h2 id="roi-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Position your firm to win premium retainers
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              In a tight economic climate, average litigation cases may slow down, but corporations, foreign investors, and Egyptian startups are actively seeking legal counsel for restructuring, taxation, and company registration. Traditional word-of-mouth is no longer enough to reach these decision-makers.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 text-left mt-8">
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">1. Corporate Trust signals</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Decision-makers check websites before booking consultations. A modern, bilingual corporate platform establishes instant credibility, allowing you to charge higher retainer fees.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">2. Local & International Reach</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Target search traffic for high-margin fields (e.g. "تأسيس شركات في مصر" or "corporate tax lawyer Cairo"), converting organic searches into premium clients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section: Features ── */}
      <section className="py-24 bg-neutral-50" aria-labelledby="features-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
          <SectionHeading
            eyebrow="Core Features"
            heading="Engineered for institutional trust"
            subheading="Every component is crafted to look highly prestigious, encouraging premium corporate managers to book consultation sessions."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚖️",
                title: "Practice Area Indexing",
                desc: "Dedicated landing areas for different specializations (Tax, Corporate, Labor, IP, Litigation) helping clients find their exact need immediately.",
              },
              {
                icon: "👔",
                title: "Professional Attorney Bios",
                desc: "Showcase credentials, degrees, and past successful corporate mandates to display expertise and justify elite fee rates.",
              },
              {
                icon: "💼",
                title: "Consultation Request Form",
                desc: "Streamlined consultation intake forms that capture company sizes, industry verticals, and legal descriptions, reducing follow-up times.",
              },
            ].map((f) => (
              <div key={f.title} className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm flex flex-col gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl shrink-0">
                  {f.icon}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-bold text-neutral-900 text-lg leading-snug">{f.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section: Value Guarantee ── */}
      <section className="py-24 bg-white" aria-labelledby="guarantee-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex flex-col gap-6 items-center">
            <Badge variant="orange">EGP Pricing Guarantee</Badge>
            <h2 id="guarantee-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
              High-end value that matches your local budget constraints
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl">
              We design elite legal portals at EGP prices structured to fit local cash flow limits. We don't charge recurring monthly development fees. Once your site goes live, you own it 100%. We provide a full training session for your staff so you can update bios and news entries independently.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Elevate your practice</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to secure your firm&apos;s digital authority?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Schedule a free 30-minute strategic legal positioning session. Let's map your target corporate keywords and build a system that wins premium retainers.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              See Our Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
