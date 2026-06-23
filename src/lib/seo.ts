import type { Metadata } from "next";
import { siteConfig } from "./site.config";

interface PageMetadataOptions {
  title: string;
  description: string;
  /** Relative path, e.g. "/portfolio" */
  path?: string;
  /** Relative path to OG image, e.g. "/og/portfolio.png" */
  ogImage?: string;
  /** Defaults to "website" */
  ogType?: "website" | "article";
  /** Additional keywords */
  keywords?: string[];
}

/**
 * Generate Next.js Metadata for a standard page.
 */
export function generatePageMetadata({
  title,
  description,
  path = "/",
  ogImage,
  ogType = "website",
  keywords = [],
}: PageMetadataOptions): Metadata {
  const url = `${siteConfig.url}${path}`;
  const image = ogImage ?? siteConfig.defaultMeta.ogImage;

  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    keywords: keywords.join(", "),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      images: [
        {
          url: `${siteConfig.url}${image}`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      type: ogType,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [`${siteConfig.url}${image}`],
    },
  };
}

interface ArticleMetadataOptions extends PageMetadataOptions {
  publishedAt: string;
  author?: string;
}

/**
 * Generate Next.js Metadata for blog posts and case studies.
 */
export function generateArticleMetadata({
  publishedAt,
  author = siteConfig.name,
  ...rest
}: ArticleMetadataOptions): Metadata {
  const base = generatePageMetadata({ ...rest, ogType: "article" });

  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: publishedAt,
      authors: [author],
    },
  };
}

/**
 * Build JSON-LD structured data objects.
 * Insert these into a <script type="application/ld+json"> tag via the StructuredData component.
 */
export const structuredData = {
  localBusiness: () => ({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description: siteConfig.defaultMeta.description,
    url: siteConfig.url,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.whatsapp,
    sameAs: [siteConfig.social.facebook],
  }),

  website: () => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
  }),

  breadcrumb: (items: { name: string; url: string }[]) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  }),

  article: (data: {
    title: string;
    description: string;
    url: string;
    image: string;
    publishedAt: string;
    author?: string;
  }) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.title,
    description: data.description,
    url: `${siteConfig.url}${data.url}`,
    image: `${siteConfig.url}${data.image}`,
    datePublished: data.publishedAt,
    author: {
      "@type": "Organization",
      name: data.author ?? siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/images/logo.png`,
      },
    },
  }),
};
