import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "SEO For Doctors & Clinics in Egypt",
  description: "Affordable medical SEO services for Egyptian doctors. Stop paying for expensive Facebook Ads. Rank on Google Maps and get free patient bookings.",
  path: "/seo-for-doctors",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function SeoForDoctorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Specialized SEO"
        title="Stop paying for Facebook Ads. Rank organically on Google."
        description="A specialized Search Engine Optimization (SEO) strategy built for Egyptian doctors and clinics. Secure Page 1 rankings and receive a continuous flow of patients for 0 EGP in ad spend."
      />

      {/* ── Section: Economic Reality / ROI ── */}
      <section className="py-24 bg-white" aria-labelledby="roi-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col gap-6 text-center">
            <Badge variant="orange" className="w-fit mx-auto">Cost Efficiency</Badge>
            <h2 id="roi-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              Why paid ads are unsustainable in Egypt today
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              With the rising cost of Facebook and Google ads—which are directly tied to foreign exchange calculations—maintaining a daily ad budget has become a massive financial burden for medical practices. When you pause your budget, your patient flow stops instantly. SEO is the solution.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 text-left mt-8">
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">1. 0 EGP Ad Spend</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Once your clinic website ranks on page 1 of Google, every patient click is 100% free. You don't pay anything per booking.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">2. Local Map Search Dominance</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Egyptian patients use Google Maps to search for nearby clinics. We align your Google My Business profile with your site database to rank in the local Map Pack.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Section: SEO Steps ── */}
      <section className="py-24 bg-neutral-50" aria-labelledby="features-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
          <SectionHeading
            eyebrow="The SEO Strategy"
            heading="How we put your clinic on the map"
            subheading="We focus on search terms that patients actually search for when they are ready to book an appointment immediately."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🔍",
                title: "Local Search Research",
                desc: "We analyze surgical search queries and local medical intent (e.g. 'دكتور زراعة أسنان في التجمع الخامس') to target patient pools with high booking intent.",
              },
              {
                icon: "⚡",
                title: "Core Web Vitals Boost",
                desc: "Google ranks fast, mobile-friendly websites. We optimize your page loading speeds to under 1.5 seconds, giving you an advantage over older, bloated clinic portals.",
              },
              {
                icon: "🗺️",
                title: "Google Map Syncing",
                desc: "We integrate structured clinic data (address, phone numbers, reviews) to ensure Google coordinates your clinic website and Google Map pins for maximum neighborhood rankings.",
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

      {/* ── Section: Pricing Reassurance ── */}
      <section className="py-24 bg-white" aria-labelledby="pricing-heading">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex flex-col gap-6 items-center">
            <Badge variant="orange">Transparent local pricing</Badge>
            <h2 id="pricing-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
              One-time optimization. Long-term results in EGP.
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl">
              Unlike agencies that demand expensive USD retainer fees or continuous monthly payments, we offer a flat-rate EGP clinical SEO service. We audit your keywords, optimize your coding, configure Google Search Console, and write optimized pages to get you ranking without breaking the bank.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Organic Patient Intake</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Ready to secure your local medical ranking?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Schedule a free 30-minute medical SEO audit. We will analyze your clinic's current online rank, review local competitor gaps, and design a custom organic keyword mapping.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/doctor-websites" variant="ghost-white" size="lg">
              Doctor Websites
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
