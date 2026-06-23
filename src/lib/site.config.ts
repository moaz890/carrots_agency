/** Navigation item — may have nested children for dropdown */
export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const siteConfig = {
  name: "Carrots Agency",
  tagline: "For Software Solutions",
  description:
    "We build modern, fast, SEO-friendly websites for doctors, law firms, real estate companies, and local businesses.",
  /** Replace with real domain before deployment */
  url: "https://carrotsagency.com",

  /** Asset paths */
  assets: {
    logo: "/images/logo.png",
    favicon: "/images/logo.png",
  },

  contact: {
    whatsapp: "+201208379172",
    whatsappUrl: "https://wa.me/201208379172",
    email: "mozagazzer@gmail.com",
  },

  social: {
    facebook: "https://www.facebook.com/profile.php?id=61591025669692",
  },

  /** Navigation links — Services has a dropdown (children) */
  nav: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case Studies", href: "/case-studies" },
    {
      label: "Services",
      href: "#",
      children: [
        { label: "Doctor Websites", href: "/doctor-websites" },
        { label: "Lawyer Websites", href: "/lawyer-websites" },
        { label: "Real Estate Websites", href: "/real-estate-websites" },
        { label: "SEO For Doctors", href: "/seo-for-doctors" },
      ],
    },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],

  /** Footer column links */
  footerLinks: {
    services: [
      { label: "Doctor Websites", href: "/doctor-websites" },
      { label: "Lawyer Websites", href: "/lawyer-websites" },
      { label: "Real Estate Websites", href: "/real-estate-websites" },
      { label: "SEO For Doctors", href: "/seo-for-doctors" },
    ],
    company: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
    ],
  },

  /** Default SEO metadata — overridden per-page */
  defaultMeta: {
    title: "Carrots Agency — Websites That Get You More Customers",
    description:
      "We build modern, fast, SEO-friendly websites for doctors, law firms, real estate companies, and local businesses in Egypt.",
    ogImage: "/og/default.png",
  },
} as const;

export type SiteConfig = typeof siteConfig;

