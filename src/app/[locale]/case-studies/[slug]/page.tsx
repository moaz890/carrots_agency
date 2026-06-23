import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/seo";
import { caseStudiesDetails } from "@/content/portfolio/caseStudiesDetails";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

/* ─── Types & Static Params ──────────────────────────────────── */
interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(caseStudiesDetails).map((slug) => ({ slug }));
}

/* ─── Metadata ───────────────────────────────────────────────── */
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = caseStudiesDetails[slug];
  
  if (!project) {
    return {};
  }

  return generatePageMetadata({
    title: `${project.name} — Case Study`,
    description: `Case Study: Discover the challenge, custom Next.js engineering solution, and measurable business outcomes for ${project.name}.`,
    path: `/case-studies/${slug}`,
  });
}

/* ─── Page ───────────────────────────────────────────────────── */
export default async function CaseStudyDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = caseStudiesDetails[slug];

  if (!project) {
    notFound();
  }

  return (
    <>
      {/* ── Page Header ── */}
      <section className="bg-neutral-900 text-white py-20 md:py-28" aria-label="Case Study Header">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
            <Link href="/case-studies" className="hover:text-primary transition-colors">
              Case Studies
            </Link>
            <span>/</span>
            <span className="text-neutral-200">{project.name}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-3xl">
              <Badge variant="orange" className="w-fit">{project.industry}</Badge>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
                {project.name}
              </h1>
            </div>
            {project.liveUrl !== "#" && (
              <Button href={project.liveUrl} variant="primary" size="md" target="_blank" rel="noopener noreferrer">
                Visit Website Live
              </Button>
            )}
          </div>
          
        </div>
      </section>

      {/* ── Main Body ── */}
      <section className="py-24 bg-white" aria-label="Case Study Breakdown">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: Story (Challenge, Solution, Features) */}
            <div className="lg:col-span-7 flex flex-col gap-12">
              
              {/* Image Section */}
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-neutral-200 shadow-sm">
                <Image
                  src={project.image}
                  alt={`${project.name} project showcase`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 65vw"
                />
              </div>

              {/* Client Overview */}
              <div className="flex flex-col gap-3">
                <h2 className="text-xl font-bold text-neutral-900">Client Overview</h2>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {project.clientOverview}
                </p>
              </div>

              {/* Challenge */}
              <div className="flex flex-col gap-4 p-7 bg-neutral-50 rounded-2xl border border-neutral-200">
                <div className="flex items-center gap-3 text-red-600 font-bold text-base">
                  <span className="text-xl">⚠️</span>
                  <h3>The Challenge</h3>
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="flex flex-col gap-4 p-7 bg-orange-50/50 rounded-2xl border border-primary/20">
                <div className="flex items-center gap-3 text-primary font-bold text-base">
                  <span className="text-xl">⚡</span>
                  <h3>The Solution</h3>
                </div>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {project.solution}
                </p>
              </div>

              {/* Features List */}
              <div className="flex flex-col gap-5">
                <h3 className="text-lg font-bold text-neutral-900">Key Features Implemented</h3>
                <ul className="grid sm:grid-cols-2 gap-3" role="list">
                  {project.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-neutral-600 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Right Column: Outcomes, Tech, CTA */}
            <div className="lg:col-span-5 flex flex-col gap-8 lg:sticky lg:top-24">
              
              {/* Outcomes Card */}
              <div className="bg-neutral-950 text-white rounded-2xl p-8 border border-neutral-800 flex flex-col gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-wider text-primary font-extrabold">Results</span>
                  <h3 className="text-lg font-bold text-white">Business Outcomes</h3>
                </div>

                <div className="flex flex-col gap-4">
                  {project.outcome.metrics.map((metric, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-primary text-xl">✓</span>
                      <p className="text-neutral-100 font-bold text-sm">{metric}</p>
                    </div>
                  ))}
                </div>

                <div className="h-px bg-neutral-800" />

                <p className="text-neutral-400 text-xs leading-relaxed">
                  {project.outcome.summary}
                </p>
              </div>

              {/* Technology Stack */}
              <div className="bg-white rounded-2xl p-6 border border-neutral-200 flex flex-col gap-4">
                <h4 className="font-bold text-neutral-950 text-sm">Technology Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 text-neutral-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Context CTA */}
              <div className="bg-white rounded-2xl p-6 border border-primary/20 bg-orange-50/10 flex flex-col gap-4 text-center">
                <h4 className="font-bold text-neutral-900 text-sm">Need a similar solution?</h4>
                <p className="text-neutral-500 text-xs leading-relaxed">
                  Let&apos;s build a custom platform that resolves your operational bottlenecks and gets more customers.
                </p>
                <Button href="/book-consultation" variant="primary" size="md" className="w-full justify-center">
                  Book Consultation
                </Button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ── Final Section: Navigation ── */}
      <section className="py-16 bg-neutral-50 border-t border-neutral-200">
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center gap-6">
          <Link href="/case-studies" className="text-neutral-600 hover:text-primary font-bold text-sm flex items-center gap-2">
            ← Back to Case Studies
          </Link>
          <Link href="/portfolio" className="text-neutral-600 hover:text-primary font-bold text-sm flex items-center gap-2">
            View Showcase Grid →
          </Link>
        </div>
      </section>
    </>
  );
}
