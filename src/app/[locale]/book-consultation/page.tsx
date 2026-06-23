import { generatePageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site.config";
import PageHeader from "@/components/layout/PageHeader";
import ConsultationForm from "@/components/forms/ConsultationForm";
import Badge from "@/components/ui/Badge";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Book A Free Consultation",
  description: "Schedule a free 30-minute consultation with Carrots Agency. Get a technical analysis, custom website plan, and local SEO roadmap for your business.",
  path: "/book-consultation",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function BookConsultationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get Started"
        title="Book A Free Consultation"
        description="Let's discuss your project, analyze your industry requirements, and design a custom roadmap to grow your business online."
      />

      <section className="py-24 bg-neutral-50" aria-label="Booking Details and Form">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left: What to Expect & Contacts */}
            <div className="lg:col-span-5 flex flex-col gap-10">
              
              {/* Card 1: What to Expect */}
              <div className="flex flex-col gap-6">
                <Badge variant="orange" className="w-fit">What to expect</Badge>
                <h2 className="text-2xl font-bold text-neutral-900 tracking-tight leading-tight">
                  No sales pressure. Just a technical roadmap for your project.
                </h2>
                
                <ul className="flex flex-col gap-5" role="list">
                  {[
                    {
                      icon: "⏰",
                      title: "30-Minute Analysis",
                      desc: "We will jump on a brief call to analyze your current online presence, competitor standings, and business goals.",
                    },
                    {
                      icon: "🛠️",
                      title: "Direct Engineering Feedback",
                      desc: "You talk directly with the developer building your site. No pushy sales pitch — just solid engineering feedback.",
                    },
                    {
                      icon: "📋",
                      title: "Custom Project Proposal",
                      desc: "Following our call, you will receive a clean, structured project proposal detailing requirements, timeline, and exact pricing.",
                    },
                  ].map((item, idx) => (
                    <li key={idx} className="flex gap-4 items-start">
                      <span className="text-xl bg-white p-2.5 rounded-xl border border-neutral-200 shadow-sm shrink-0">
                        {item.icon}
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-bold text-neutral-900 text-sm leading-tight">{item.title}</h3>
                        <p className="text-neutral-500 text-xs leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="w-full h-px bg-neutral-200" />

              {/* Card 2: Direct Contact */}
              <div className="flex flex-col gap-5">
                <h3 className="font-bold text-neutral-900 text-base">Prefer direct communication?</h3>
                <p className="text-neutral-500 text-xs leading-relaxed max-w-sm">
                  Skip the form and reach out directly. I respond within 24 hours on both channels.
                </p>

                <div className="flex flex-col gap-3 mt-2">
                  <a
                    href={siteConfig.contact.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-neutral-200 hover:border-[#25D366] hover:shadow-sm transition-all text-neutral-700 hover:text-neutral-900 font-semibold text-sm"
                  >
                    <span className="text-xl">💬</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-neutral-400 font-normal leading-tight">Chat on WhatsApp</span>
                      <span className="leading-snug">{siteConfig.contact.whatsapp}</span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-neutral-200 hover:border-primary hover:shadow-sm transition-all text-neutral-700 hover:text-neutral-900 font-semibold text-sm"
                  >
                    <span className="text-xl">✉️</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-neutral-400 font-normal leading-tight">Email directly</span>
                      <span className="leading-snug">{siteConfig.contact.email}</span>
                    </div>
                  </a>
                </div>
              </div>

            </div>

            {/* Right: Interactive Form */}
            <div className="lg:col-span-7">
              <ConsultationForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
