import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Fair Pricing & Web Development Packages",
  description: "Transparent, cost-effective custom website design pricing. Choose from Starter, Growth, and Authority packages with flexible EGP payment plans.",
  path: "/pricing",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Transparent Investment"
        title="Predictable costs. High-converting results."
        description="All packages are billed at flat-rate contracts in EGP with flexible payment milestones. No foreign currency exchange surprises or hidden fees."
      />

      {/* ── Section: Pricing Grid ── */}
      <section className="py-24 bg-neutral-50" aria-labelledby="packages-heading">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-16">
          
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            
            {/* Starter */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-8 flex flex-col gap-8 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <Badge variant="orange" className="w-fit">Starter</Badge>
                <h3 className="text-xl font-bold text-neutral-900">Ideal for Individuals</h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Establish your initial digital footprint with a high-performance landing page.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-neutral-400">Price</span>
                <span className="text-2xl font-black text-neutral-900 tracking-tight">Contact for Quote</span>
                <span className="text-[10px] text-neutral-400">Flat-rate EGP contract</span>
              </div>

              <div className="h-px bg-neutral-100" />

              <ul className="flex flex-col gap-4 flex-grow">
                {[
                  "High-Speed Landing Page",
                  "100% Mobile Responsive",
                  "Standard Contact Form",
                  "WhatsApp Quick-Chat Integration",
                  "Basic SEO Optimization",
                  "High-Contrast Modern Aesthetic",
                ].map((f) => (
                  <li key={f} className="text-xs text-neutral-600 flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>

              <Button href="/book-consultation?package=starter" variant="ghost" className="w-full justify-center text-xs">
                Inquire Starter Package
              </Button>
            </div>

            {/* Growth (Most Popular) */}
            <div className="bg-neutral-900 text-white rounded-3xl border-2 border-primary p-8 flex flex-col gap-8 shadow-lg relative transform lg:-translate-y-2">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <span className="bg-primary text-white text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-sm animate-pulse">
                  Most Popular
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <Badge variant="orange" className="w-fit">Growth</Badge>
                <h3 className="text-xl font-bold text-white">Ideal for Businesses</h3>
                <p className="text-neutral-400 text-xs leading-relaxed">
                  Perfect for clinics, law offices, and local services aiming to scale lead volume.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-neutral-400">Price</span>
                <span className="text-2xl font-black text-white tracking-tight">Contact for Quote</span>
                <span className="text-[10px] text-neutral-400">Flat-rate EGP contract</span>
              </div>

              <div className="h-px bg-neutral-800" />

              <ul className="flex flex-col gap-4 flex-grow">
                {[
                  "Complete Multi-Page Website",
                  "Advanced Local SEO Setup",
                  "Fully Integrated Blog System",
                  "Google Maps / GMB Configuration",
                  "Client/Patient Request Engine",
                  "Bilingual Language Support",
                  "Speed Optimization under 1.5s",
                ].map((f) => (
                  <li key={f} className="text-xs text-neutral-300 flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>

              <Button href="/book-consultation?package=growth" variant="primary" className="w-full justify-center text-xs">
                Inquire Growth Package
              </Button>
            </div>

            {/* Authority */}
            <div className="bg-white rounded-3xl border border-neutral-200 p-8 flex flex-col gap-8 shadow-xs hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2">
                <Badge variant="orange" className="w-fit">Authority</Badge>
                <h3 className="text-xl font-bold text-neutral-900">Total Dominance</h3>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  For organizations aiming to secure top rankings and drive high-volume leads.
                </p>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-sm font-bold text-neutral-400">Price</span>
                <span className="text-2xl font-black text-neutral-900 tracking-tight">Contact for Quote</span>
                <span className="text-[10px] text-neutral-400">Flat-rate EGP contract</span>
              </div>

              <div className="h-px bg-neutral-100" />

              <ul className="flex flex-col gap-4 flex-grow">
                {[
                  "Enterprise Next.js Custom App",
                  "Custom CMS Database Panel",
                  "Advanced Search Schema Markup",
                  "Full Technical & Content SEO Audits",
                  "Conversion Rate Optimization (CRO)",
                  "Analytics & User-Heatmap Tracking",
                  "Premium Layout Animation Systems",
                  "Dedicated Priority Launch Support",
                ].map((f) => (
                  <li key={f} className="text-xs text-neutral-600 flex items-center gap-2">
                    <span className="text-primary font-bold">✓</span> {f}
                  </li>
                ))}
              </ul>

              <Button href="/book-consultation?package=authority" variant="ghost" className="w-full justify-center text-xs">
                Inquire Authority Package
              </Button>
            </div>

          </div>

        </div>
      </section>

      {/* ── Section: Reassurance FAQs ── */}
      <section className="py-24 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-16">
          <div className="text-center flex flex-col gap-4">
            <Badge variant="orange" className="w-fit mx-auto">Common Queries</Badge>
            <h2 id="faq-heading" className="text-3xl font-bold text-neutral-900 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-neutral-500 text-sm max-w-xl mx-auto">
              Clear, transparent answers about budgets, payment stages, and hosting variables.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                q: "Why is it 'Contact for Quote' instead of static prices?",
                a: "Every project has distinct scope requirements (such as layout sizes, custom databases, or bilingual needs). Offering individual quotes ensures you only pay for the exact features your business requires, keeping the budget optimized.",
              },
              {
                q: "Are there any hidden monthly fees?",
                a: "No. Once your website is launched, you own it 100%. The only recurring costs are standard domain name and hosting renewals, which you pay directly to the registrar (with zero carrot markup).",
              },
              {
                q: "Can we pay in local installments?",
                a: "Yes. To help manage cash flow in the current economic situation, we offer flexible payment stages (e.g. 50% booking deposit, 50% upon final delivery) rather than full upfront demands.",
              },
              {
                q: "What happens if we need updates after launch?",
                a: "We provide 30 days of free support and layout changes after the site goes live. We also configure easy-to-use editor systems so your reception staff can add posts or manage patient data without coding.",
              },
              {
                q: "Do you configure Google Maps and local profiles?",
                a: "Yes. For our Growth and Authority packages, local SEO is fully included. We align your Google My Business and Map profiles to match your site metadata, boosting your local ranking.",
              },
              {
                q: "How long does a website project take?",
                a: "A Starter landing page is typically completed in 7-10 business days. Growth websites require 15-20 days, and enterprise Authority solutions take 25+ days depending on database scopes.",
              },
            ].map((item) => (
              <div key={item.q} className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col gap-2">
                <h3 className="font-bold text-neutral-900 text-sm leading-snug">{item.q}</h3>
                <p className="text-neutral-600 text-xs leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Section: Final CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">No obligation query</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Need a custom proposal?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            Get a free 30-minute consultation call. We will discuss your business constraints, analyze competitor gaps, and map out a custom budget estimate.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button href="/book-consultation" variant="primary" size="lg">
              Book A Free Consultation
            </Button>
            <Button href="/portfolio" variant="ghost-white" size="lg">
              View Our Work
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
