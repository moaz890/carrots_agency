export interface CaseStudyDetail {
  slug: string;
  name: string;
  industry: string;
  clientOverview: string;
  challenge: string;
  solution: string;
  features: string[];
  tech: string[];
  outcome: {
    metrics: string[];
    summary: string;
  };
  liveUrl: string;
  image: string;
}

export const caseStudiesDetails: Record<string, CaseStudyDetail> = {
  "skyfall": {
    slug: "skyfall",
    name: "Sky Construction Real Estate",
    industry: "Real Estate",
    clientOverview: "Sky Construction is a growing real estate and development firm in Cairo, managing a premium portfolio of residential and commercial properties.",
    challenge: "The client relied on manual Facebook group postings and individual WhatsApp threads to list properties. This led to disorganized listings, low-quality leads, slow page loads, and zero ranking on search engines.",
    solution: "We engineered a custom, high-speed real estate listing directory using Next.js. The platform features multilingual search capability, structured database filtering by location/price/type, responsive listing cards, and optimized image compression to showcase properties beautifully without page speed degradation.",
    features: [
      "Dynamic search and multi-criteria filters",
      "Instant WhatsApp property inquiry triggers",
      "Lead generation forms for sellers and buyers",
      "Optimized media asset compression engine",
      "Bilingual interface layout (English & Arabic)"
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "PostgreSQL", "SEO"],
    outcome: {
      metrics: [
        "+45% increase in lead conversions",
        "Under 1.2s average page load speed",
        "Page 1 ranking for targeted local property keywords"
      ],
      summary: "The platform transformed Sky Construction from a social-media reliant seller into a premium digital brand, streamlining property inquiries and driving a surge in qualified buyers."
    },
    liveUrl: "#",
    image: "/images/portfolio/skyfall.png"
  },
  "dr-khairy": {
    slug: "dr-khairy",
    name: "Prof. Mohamed Rabea Khairy",
    industry: "Healthcare",
    clientOverview: "Prof. Mohamed Rabea Khairy is a senior Professor of ENT (Ear, Nose & Throat) at Cairo University with private clinics in Cairo.",
    challenge: "The doctor wanted to build a direct brand presence online to educate patients and schedule appointments, reducing his reliance on expensive third-party booking aggregators that dilute patient trust and eat margins.",
    solution: "We designed and developed a comprehensive bilingual medical platform. It includes a medical video library showcasing clinical cases, an ENT education hub with search-engine-optimized articles, and a streamlined, low-friction booking workflow.",
    features: [
      "Patient education library for ENT topics",
      "Direct clinic booking form with email alerts",
      "Surgical video carousel integration",
      "High-precision local medical SEO configuration"
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Local SEO"],
    outcome: {
      metrics: [
        "+60% increase in direct clinic bookings",
        "Ranked #1 on Google Maps for ENT specialization keywords",
        "Zero aggregator booking commission fees"
      ],
      summary: "By establishing his own platform, Prof. Khairy created a direct line of communication with patients, dramatically growing his private practice and securing a prominent rank on search engine results."
    },
    liveUrl: "#",
    image: "/images/portfolio/dr-khairy.png"
  },
  "kalmoush": {
    slug: "kalmoush",
    name: "Prof. Kalmoush — General Surgery",
    industry: "Healthcare",
    clientOverview: "Prof. Kalmoush is a leading Professor of General Surgery at Al-Azhar University, operating three active surgical clinics across different regions.",
    challenge: "Managing schedules manually across three physical clinics created scheduling conflicts, double bookings, long wait times, and high receptionist administrative overhead.",
    solution: "We engineered a multi-branch clinic booking system that syncs schedules across all locations. We also implemented a clinical portfolio showcasing case histories, surgeon credentials, and a schedule of upcoming international surgical conferences.",
    features: [
      "Synchronized multi-location booking scheduler",
      "Clinical case studies gallery demonstrating surgery results",
      "Surgical conference listings and lecture schedules",
      "Bilingual patient intake dashboard"
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Calendar Integration", "SEO"],
    outcome: {
      metrics: [
        "100% elimination of schedule double-bookings",
        "-50% reduction in clinic admin coordination time",
        "+35% growth in monthly patient check-ins"
      ],
      summary: "The platform completely solved the client's multi-clinic scheduling bottleneck, while positioning the surgeon as an academic authority in general surgery."
    },
    liveUrl: "#",
    image: "/images/portfolio/kalmoush.png"
  },
  "salah-salem": {
    slug: "salah-salem",
    name: "Salah Salem Specialist Hospital",
    industry: "Healthcare",
    clientOverview: "Salah Salem Specialist Hospital is a medium-sized private hospital offering specialized medical procedures and inpatient care in Cairo.",
    challenge: "The hospital had an outdated website that couldn't showcase its medical staff or specialized departments, leading to heavy call volumes on hotlines for basic schedule inquiries.",
    solution: "We designed a full institutional portal featuring clean department directories, doctor profile databases with clinical focus, and a direct emergency hotline quick-connect.",
    features: [
      "Comprehensive medical department index",
      "Searchable database of staff doctors and schedules",
      "One-click emergency call and WhatsApp integrations",
      "Interactive Google Maps location sync"
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "Institutional SEO"],
    outcome: {
      metrics: [
        "-30% reduction in directory helpline call volume",
        "+40% increase in outpatient appointment requests",
        "Ranked on Page 1 for localized private hospital searches"
      ],
      summary: "The hospital's web presence successfully diverted administrative friction, while highlighting its specialized departments to attract high-value medical procedures."
    },
    liveUrl: "#",
    image: "/images/portfolio/salah-salem.png"
  },
  "lawyer-office": {
    slug: "lawyer-office",
    name: "Law Office",
    industry: "Legal",
    clientOverview: "An elite Egyptian law firm providing corporate legal services, taxation consulting, and litigation representation to domestic and international clients.",
    challenge: "High-value corporate clients in Cairo require a high level of institutional trust. The firm's lack of digital presence made them look smaller than competitors, causing them to miss corporate retainers.",
    solution: "We built a premium, dark-themed corporate law website. The design emphasizes professional prestige, displaying practice area summaries, attorney credentials, client testimonials, and a booking request portal for corporate consultations.",
    features: [
      "Practice area directory (Corporate, Tax, Labor Law)",
      "Attorney profile pages highlighting experience and degrees",
      "Secure consultation request engine",
      "Dynamic client trust and validation showcases"
    ],
    tech: ["Next.js", "TypeScript", "TailwindCSS", "SEO"],
    outcome: {
      metrics: [
        "12 new corporate retainers within 90 days of launch",
        "Ranked #1 for specialized corporate law search queries in Cairo",
        "99.9% uptime and enterprise-grade page speed rating"
      ],
      summary: "The firm's new premium website instantly built executive trust, giving them the authority to secure larger corporate clients and outshine competing local practices."
    },
    liveUrl: "#",
    image: "/images/portfolio/lawyer-office.png"
  }
};
