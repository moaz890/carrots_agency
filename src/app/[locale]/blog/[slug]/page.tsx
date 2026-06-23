import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { generatePageMetadata } from "@/lib/seo";
import { blogPosts } from "@/content/blog/posts";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ShareButtons from "@/components/blog/ShareButtons";

/* ─── Types & Static Params ──────────────────────────────────── */
interface Props {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

/* ─── Metadata ───────────────────────────────────────────────── */
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts[slug];
  
  if (!post) {
    return {};
  }

  return generatePageMetadata({
    title: `${post.title} — Blog`,
    description: post.excerpt,
    path: `/blog/${slug}`,
  });
}

/* ─── Page ───────────────────────────────────────────────────── */
export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) {
    notFound();
  }

  return (
    <>
      {/* ── Page Header ── */}
      <section className="bg-neutral-900 text-white py-20 md:py-24" aria-label="Article Info">
        <div className="max-w-4xl mx-auto px-6 flex flex-col gap-6">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-neutral-400">
            <Link href="/blog" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <span>/</span>
            <span className="text-neutral-200">{post.category}</span>
          </nav>

          <div className="flex flex-col gap-4">
            <Badge variant="orange" className="w-fit">{post.category}</Badge>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              {post.title}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs text-neutral-300 pt-2 border-t border-neutral-800">
            <span>By {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          
        </div>
      </section>

      {/* ── Main Body ── */}
      <section className="py-20 bg-white" aria-label="Article Content">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Reading Column */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Cover Image */}
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-neutral-200 shadow-xs mb-4">
                <Image
                  src={post.image}
                  alt={`${post.title} feature image`}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                />
              </div>

              {/* HTML Content Render */}
              <article 
                className="prose max-w-none text-neutral-700 text-sm leading-relaxed flex flex-col gap-6"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Back to Blog */}
              <div className="pt-8 border-t border-neutral-100 mt-6">
                <Link href="/blog" className="text-xs font-bold text-primary hover:text-primary/80 transition-colors flex items-center gap-1.5">
                  ← Back to Articles
                </Link>
              </div>

            </div>

            {/* Sticky Sidebar CTA */}
            <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-6">
              
              <div className="bg-neutral-950 text-white rounded-2xl p-6 border border-neutral-800 flex flex-col gap-4 text-center">
                <span className="text-xl">💡</span>
                <h3 className="font-bold text-base text-white">Need a strategic web asset?</h3>
                <p className="text-neutral-300 text-xs leading-relaxed">
                  We build custom, high-speed websites and local SEO configurations that pay for themselves by driving direct bookings.
                </p>
                <div className="h-px bg-neutral-800 my-1" />
                <p className="text-[10px] text-primary font-bold">Flexible local EGP payment installments available.</p>
                <Button href="/book-consultation" variant="primary" size="sm" className="w-full justify-center text-xs mt-2">
                  Book A Free Consultation
                </Button>
              </div>

              <div className="bg-neutral-50 rounded-2xl p-6 border border-neutral-200 flex flex-col gap-3">
                <h4 className="font-bold text-neutral-900 text-xs uppercase tracking-wider">Share Article</h4>
                <ShareButtons slug={post.slug} />
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  );
}
