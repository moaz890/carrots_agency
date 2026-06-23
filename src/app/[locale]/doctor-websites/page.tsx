import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Professional Doctor & Clinic Websites",
  description: "Affordable, high-performance website design for Egyptian doctors and clinics. Own your bookings, rank on Google Maps, and stop paying aggregator commission fees.",
  path: "/doctor-websites",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function DoctorWebsitesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Healthcare Niche"
        title="Stop relying on aggregators. Own your patient database."
        description="A specialized website designed for Egyptian doctors and clinics. Eliminate heavy aggregator fees, manage bookings directly, and double your local clinic patient volume."
      />

      {/* ── Section: Economic Reality / ROI ── */}
      <section className="py-24 bg-white" aria-labelledby="roi-heading">
        <div className="max-w-4xl mx-auto px-6">
          <div className="flex flex-col gap-6 text-center">
            <Badge variant="orange" className="w-fit mx-auto">Investment Value</Badge>
            <h2 id="roi-heading" className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight">
              An investment that cuts monthly expenses
            </h2>
            <p className="text-neutral-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto">
              In today's challenging economy, spending money on marketing must yield immediate returns. Instead of paying continuous monthly subscription fees and booking commissions to platforms like Vezeeta, a custom website is a <strong>one-time asset</strong> that you own forever.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 text-left mt-8">
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">1. Zero Commissions</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Patients book directly with your receptionist through WhatsApp or email. You pay 0 EGP in commissions for every booking.
                </p>
              </div>
              <div className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col gap-3">
                <span className="text-xl text-primary font-bold">2. Local Google Maps SEO</span>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Appear on Google's search results when patients search in your neighborhood (e.g. "دكتور جلدية في المهندسين"). Local SEO brings organic bookings for free.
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
            heading="Everything your clinic needs to succeed"
            subheading="Features built specifically for the Egyptian healthcare environment to optimize patient trust and receptionist efficiency."
            align="center"
          />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📅",
                title: "Flexible Appointment Requests",
                desc: "Low-friction request forms that integrate with WhatsApp, allowing your receptionist to easily coordinate with patients using their preferred communication method.",
              },
              {
                icon: "🧠",
                title: "Patient Education Hub",
                desc: "Publish articles and surgical case descriptions in Arabic and English, showing your expertise and reassuring patients before their check-ups.",
              },
              {
                icon: "📍",
                title: "Multi-branch Map Routing",
                desc: "Detailed location pins and click-to-call buttons for all your clinic branches, helping patients navigate via Google Maps easily.",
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
            <Badge variant="orange">Transparent Costs</Badge>
            <h2 id="pricing-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
              Fair EGP pricing with flexible payment structures
            </h2>
            <p className="text-neutral-600 text-sm leading-relaxed max-w-2xl">
              We know cash flow is critical right now. We build custom clinical platforms using flexible installment options and clear EGP pricing contracts, with zero hidden platform charges. You receive a premium, bilingual, high-security medical site with full setup support.
            </p>
          </div>
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Stop wasting money</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white animate-pulse">
            Ready to build a direct clinical pipeline?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Book a free 30-minute clinic strategy call. We will calculate your potential savings from aggregator fees and show you how direct SEO will scale your practice.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              See Case Studies
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
