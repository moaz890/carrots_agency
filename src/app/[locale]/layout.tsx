import type { Metadata } from "next";
import { Inter, Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site.config";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "../globals.css";

/* ─── Fonts ─────────────────────────────────────────────────── */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

/* ─── Default Metadata ──────────────────────────────────────── */
export const metadata: Metadata = {
  /**
   * applicationName is what Google uses as the source label in search results.
   * Setting this to "Carrots Agency" prevents Vercel's name from appearing.
   */
  applicationName: siteConfig.name,

  title: {
    default: siteConfig.defaultMeta.title,
    /** Every page: "Page Title | Carrots Agency" */
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.defaultMeta.description,

  /**
   * metadataBase resolves all relative OG/icon paths.
   * Replace siteConfig.url with the real production domain before deploying.
   */
  metadataBase: new URL(siteConfig.url),

  /** Favicon — logo displayed in the browser tab */
  icons: {
    icon: [
      { url: siteConfig.assets.favicon, type: "image/png" },
    ],
    apple: [
      { url: siteConfig.assets.favicon, type: "image/png" },
    ],
    shortcut: siteConfig.assets.favicon,
  },

  /** Prevents Vercel / hosting provider from being credited */
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "nhhQIouJ78TwnFBgw5WSY3yiXIjVaqAnFrFPd1tg5d4",
  },
};

/* ─── Layout ─────────────────────────────────────────────────── */
type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  // Validate locale
  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  const messages = await getMessages();
  const isRTL = locale === "ar";

  return (
    <html
      lang={locale}
      dir={isRTL ? "rtl" : "ltr"}
      className={`${inter.variable} ${cairo.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          <Navbar />

          {/* pt-16 offsets the fixed navbar height */}
          <main className="flex-1 pt-16">
            {children}
          </main>

          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
