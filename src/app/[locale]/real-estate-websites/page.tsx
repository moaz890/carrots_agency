import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Bilingual Real Estate Websites",
  description: "Affordable custom real estate directory websites for Egyptian developers and agencies. Showcase listings, capture direct buyers, and target expat sales in EGP.",
  path: "/real-estate-websites",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function RealEstateWebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Real Estate Niche"
        title="Showcase listings directly. Stop losing margins to broker fees."
        description="A specialized website designed for Egyptian real estate agencies and developers. Display listings, attract direct inquiries, and capture expat USD/AED capital."
      />

      {/* ── Section: Economic Reality / ROI ── */}
      <section className="py-24 bg-white" aria-labelledby="roi-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col gap-6 text-center">
            <Badge variant="orange" className="w-fit mx-auto">Market Strategy</Badge>
            <h2 id="roi-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Capture Expat buyers and direct sales
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              With the current currency devaluations, Egyptian expats living in the Gulf (KSA, UAE, Qatar) and Europe are aggressively investing in local real estate due to their purchasing power. A slow, outdated website or disorganized social media posts will turn off these high-value buyers.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 text-left mt-8">
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">1. Attract Direct Buyers</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Instead of losing 2.5% to 5% of property value to broker fees or commission cuts, drive direct buyers to your in-house sales team via WhatsApp.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">2. International Credibility</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  A high-speed, bilingual (Arabic & English) portal built on Next.js instills trust in overseas investors looking for luxury and mid-tier developments.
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
            heading="Engineered for high property conversions"
            subheading="Speed-optimized databases and layouts built to present properties, locations, and pricing clearly."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🏢",
                title: "Property Listing Database",
                desc: "Filter systems by location (e.g. New Cairo, Oct 6th, North Coast), price range, area sizes, and property types to guide users to their dream home.",
              },
              {
                icon: "📱",
                title: "WhatsApp Listing Integration",
                desc: "Every property card includes a WhatsApp trigger pre-filled with listing metadata (e.g. 'I want to ask about Skyfall Apt 3B'), connecting buyers instantly.",
              },
              {
                icon: "⚡",
                title: "Expat Lead Capture",
                desc: "Integrated contact forms optimized for local and international phone routing, helping you build a pipeline of international Egyptian expat investors.",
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

      {/* ── Section: Value Reassurance ── */}
      <section className="py-24 bg-white" aria-labelledby="pricing-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex flex-col gap-6 items-center">
            <Badge variant="orange">High Return on Investment</Badge>
            <h2 id="pricing-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
              Pay in EGP, scale your international marketing
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl">
              We know marketing budgets are heavily optimized right now. We build real estate listings at flat EGP contract rates, avoiding dollar billing volatility. We deliver complete Next.js directories equipped with search engines and map listings, ensuring you avoid expensive, slow template platforms.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Bypass the middlemen</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to list your developments directly?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Schedule a free 30-minute property digital marketing audit. Let's design a roadmap to capture direct organic leads and save thousands in agency commissions.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              View Properties Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
