export interface GlobePosition {
  top: string;
  left: string;
  scale: number;
}

export interface ServiceSummary {
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  pricingNote: string;
  highlights: string[];
}

export interface WorkWebsiteItem {
  id: string;
  title: string;
  label: string;
  url: string;
  domain: string;
  summary: string;
}

export interface InsightItem {
  id: string;
  title: string;
  summary: string;
  topic: string;
  linkedinUrl: string;
}

export const SITE_INFO = {
  name: "Blanco Advisory",
  founder: "Nathan White",
  email: "oldsavy2@gmail.com",
  phone: "909-204-9404",
  phoneHref: "tel:+19092049404",
  location: "Fontana, California",
  remoteLine: "Working with clients remotely",
  websiteUrl: "https://www.blancoadvisory.com",
  linkedinPersonal: "https://www.linkedin.com/in/nathanielwhiteblanco/",
  linkedinCompany: "https://www.linkedin.com/company/blanco-advisory/",
  fontanaCoords: [34.092, -117.435] as [number, number],
};

export const HEADER_NAV = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const HOME_GLOBE_POSITIONS: GlobePosition[] = [
  { top: "105%", left: "50%", scale: 1.8 }, // 1. Hero
  { top: "50%", left: "78%", scale: 1.2 }, // 2. About
  { top: "50%", left: "16%", scale: 1.1 }, // 3. Services
  { top: "40%", left: "82%", scale: 1.6 }, // 4. AI visibility
  { top: "18%", left: "86%", scale: 0.85 }, // 5. Work
  { top: "55%", left: "14%", scale: 1.0 }, // 6. Insights
  { top: "102%", left: "50%", scale: 2.0 }, // 7. Contact
];

export const ROUTE_GLOBE_POSITIONS: Record<string, GlobePosition> = {
  "/": HOME_GLOBE_POSITIONS[0],
  "/about": { top: "30%", left: "82%", scale: 0.92 },
  "/services": { top: "36%", left: "84%", scale: 0.88 },
  "/services/web-design": { top: "32%", left: "84%", scale: 0.85 },
  "/services/ai-visibility": { top: "28%", left: "85%", scale: 0.92 },
  "/services/technology": { top: "34%", left: "84%", scale: 0.85 },
  "/work": { top: "24%", left: "86%", scale: 0.8 },
  "/blanco-advisory": { top: "34%", left: "82%", scale: 0.95 },
  "/insights": { top: "28%", left: "86%", scale: 0.82 },
  "/pricing": { top: "34%", left: "84%", scale: 0.84 },
  "/contact": { top: "48%", left: "82%", scale: 0.96 },
  "/privacy": { top: "28%", left: "86%", scale: 0.76 },
};

export const SERVICES_LIST: ServiceSummary[] = [
  {
    slug: "web-design",
    href: "/services/web-design",
    title: "Websites",
    shortTitle: "Websites",
    summary:
      "Web design, web development and WordPress design built so visitors immediately understand what you do, navigate comfortably on phones and reach you without friction.",
    detail:
      "Clear structure, mobile-first layout, and direct paths to contact without bloat or agency complexity.",
    pricingNote: "Standard one-page websites from $700, plus $50 a month for hosting and care.",
    highlights: [
      "Web design and responsive layout",
      "Web development and WordPress design",
      "Clear inquiry paths on phones and desktop",
      "Larger sites, redesigns and e-commerce quoted separately",
    ],
  },
  {
    slug: "ai-visibility",
    href: "/services/ai-visibility",
    title: "AI visibility assessments",
    shortTitle: "AI visibility",
    summary:
      "An independent assessment of what ChatGPT and Google AI Mode tell people looking for a business like yours, tested across separate days and documented with dated evidence.",
    detail:
      "15 to 20 real buyer questions tested, compared against three competitors you choose, with practical next steps.",
    pricingNote: "$750 founding-client price (first three paying clients).",
    highlights: [
      "15 to 20 real buyer questions on ChatGPT and Google AI Mode",
      "Comparison with three competitors you choose",
      "Sources shown and path to inquiry documented",
      "Dated evidence log, written findings, prioritized recommendations and walkthrough",
    ],
  },
  {
    slug: "technology",
    href: "/services/technology",
    title: "Technology and automation",
    shortTitle: "Technology",
    summary:
      "Advanced WordPress and WooCommerce, custom software and apps, technical discovery, architecture, API integrations, business process automation and AI-powered solutions.",
    detail:
      "Practical engineering grounded in technical discovery, delivered with independent technical partners where appropriate.",
    pricingNote: "Quoted after discovery.",
    highlights: [
      "Advanced WordPress, WooCommerce and custom software",
      "Technical discovery, planning and software architecture",
      "API integrations and business process automation",
      "You know who is involved before work begins",
    ],
  },
];

export const WORK_WEBSITES: WorkWebsiteItem[] = [
  {
    id: "hoa-dispute-shield",
    title: "HOA Dispute Shield",
    label: "Founder-owned project",
    url: "https://hoadisputeshield.com",
    domain: "hoadisputeshield.com",
    summary:
      "Helps homeowners understand HOA violation notices and prepare a clear, structured response.",
  },
  {
    id: "codeword-guard",
    title: "CodewordGuard",
    label: "Founder-owned project",
    url: "https://codewordguard.com",
    domain: "codewordguard.com",
    summary:
      "Focused on helping protect families from AI voice-cloning scams with practical verification habits.",
  },
  {
    id: "blanco-advisory",
    title: "Blanco Advisory",
    label: "Founder-owned project",
    url: "https://www.blancoadvisory.com",
    domain: "blancoadvisory.com",
    summary:
      "The primary digital home for Nathan White's advisory, web, AI visibility and automation practice.",
  },
];

export const INSIGHTS_LIST: InsightItem[] = [
  {
    id: "one-question-many-searches",
    title: "One question, many searches",
    summary:
      "How AI Mode splits a detailed buyer question into several underlying searches before assembling an answer.",
    topic: "AI search behavior",
    linkedinUrl: SITE_INFO.linkedinPersonal,
  },
  {
    id: "special-ai-upgrade",
    title: "Do you need a special AI upgrade?",
    summary:
      "Ask what concrete problem a new tool or upgrade actually solves for your customers before paying for it.",
    topic: "Practical evaluation",
    linkedinUrl: SITE_INFO.linkedinPersonal,
  },
  {
    id: "visibility-traffic-customers",
    title: "Visibility, traffic, customers",
    summary:
      "Three different measurements that get lumped together too often, and why separating them clarifies decisions.",
    topic: "Measurement",
    linkedinUrl: SITE_INFO.linkedinPersonal,
  },
  {
    id: "ai-mentioned-you-facts",
    title: "AI mentioned you. Did it get the facts right?",
    summary:
      "Showing up in an answer is only half the story when hours, services, service area or contact paths are inaccurate.",
    topic: "Accuracy check",
    linkedinUrl: SITE_INFO.linkedinPersonal,
  },
  {
    id: "site-looks-great-says-what-you-do",
    title: "Your site looks great. Does it say what you do?",
    summary:
      "Why plain-English clarity about who you serve and how to reach you beats vague slogans for both visitors and AI systems.",
    topic: "Website clarity",
    linkedinUrl: SITE_INFO.linkedinPersonal,
  },
];

export const FOOTER_COLUMNS = {
  services: [
    { label: "Websites", href: "/services/web-design", external: false },
    { label: "AI visibility", href: "/services/ai-visibility", external: false },
    { label: "Technology", href: "/services/technology", external: false },
  ],
  company: [
    { label: "About", href: "/about", external: false },
    { label: "Blanco Advisory", href: "/blanco-advisory", external: false },
    { label: "Work", href: "/work", external: false },
    { label: "Contact", href: "/contact", external: false },
  ],
  resources: [
    { label: "Insights", href: "/insights", external: false },
    { label: "Pricing", href: "/pricing", external: false },
    { label: "Privacy", href: "/privacy", external: false },
    {
      label: "blancoadvisory.com",
      href: "https://www.blancoadvisory.com",
      external: true,
    },
  ],
};
