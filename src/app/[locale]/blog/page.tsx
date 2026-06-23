import { generatePageMetadata } from "@/lib/seo";
import PageHeader from "@/components/layout/PageHeader";
import BlogGrid from "@/components/blog/BlogGrid";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import { blogPosts } from "@/content/blog/posts";

/* ─── Metadata ───────────────────────────────────────────────── */
export const metadata = generatePageMetadata({
  title: "Insights & Guides on Web Development & SEO",
  description: "Read practical insights and strategic guides on local SEO, custom Next.js development, and cost-effective digital marketing for Egyptian businesses.",
  path: "/blog",
});

/* ─── Page ───────────────────────────────────────────────────── */
export default function BlogPage() {
  const postsList = Object.values(blogPosts);

  return (
    <>
      <PageHeader
        eyebrow="Insights & Guides"
        title="Tactical advice to grow your business online."
        description="We share guides on how to build fast websites, dominate local Google searches, and reduce paid advertisement costs in Egypt."
      />

      {/* ── Section: Articles Grid ── */}
      <section className="py-24 bg-neutral-50" aria-label="Articles Grid">
        <div className="max-w-6xl mx-auto px-6">
          <BlogGrid posts={postsList} />
        </div>
      </section>

      {/* ── Section: CTA ── */}
      <section className="py-24 bg-neutral-950 text-white text-center">
        <div className="max-w-3xl mx-auto px-6 flex flex-col items-center gap-8">
          <Badge variant="orange">Grow your traffic</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Want to start ranking organically?
          </h2>
          <p className="text-neutral-200 text-base sm:text-lg max-w-xl leading-relaxed">
            We don't just write blogs; we build complete, search-optimized websites that attract search engine traffic automatically. Schedule your free analysis call.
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
