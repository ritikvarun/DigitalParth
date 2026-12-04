export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
}

export interface EducationItem {
  institution: string;
  degreeTag: string;
  scoreOrSub: string;
  period: string;
  bullets: string[];
  badgeText: string;
  badgeBg: string;
}

export interface ToolCategory {
  title: string;
  items: { name: string; short: string; color: string }[];
}

export interface CertificationItem {
  title: string;
  period: string;
  badgeText: string;
  badgeBg: string;
}

export interface StrategyPillar {
  title: string;
  description: string;
  iconKey: "social" | "awareness" | "brand" | "seo" | "cwv" | "crm";
}

export interface CaseStudy {
  id: string;
  client: string;
  industry: string;
  category: "Social Media" | "Website SEO" | "Paid Ads";
  headline: string;
  summary: string;
  primaryMetric: string;
  primaryLabel: string;
  secondaryMetric: string;
  secondaryLabel: string;
  duration: string;
  channels: string[];
  highlights: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_PROFILE = {
  greeting: "Bonjour",
  firstName: "Aarav",
  fullName: "Aarav Studio",
  headlineRole: "A Brand, Social Media & Website SEO Specialist",
  yearsExperience: "3+ Years",
  experienceSub: "in Brand, Social Media & Website SEO",
  heroQuote:
    "Working with Aarav transformed our organic traffic and Reels reach — an exceptional marketer, SEO architect, and brand strategist.",
  email: "hello@aaravdigital.io",
  phone: "+91 98765 43210",
  location: "Mumbai • Bengaluru • Remote Worldwide",
  linkedinUrl: "https://linkedin.com",
  heroStats: [
    { value: 15, suffix: "+", label: "Brands Recommended" },
    { value: 50, suffix: "M+", label: "Achieving in Reach & Sales" },
    { value: 3, suffix: "+", label: "Years Experience" },
    { value: 42, suffix: "+", label: "SEO & Social Projects" },
    { value: 12, suffix: "+", label: "Helped Brands Scale" },
  ],
  marqueeItems: [
    "Website SEO",
    "Brand Strategy",
    "Social Media",
    "Performance Ads",
    "Analytics",
    "Content & Reels",
    "Technical SEO",
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "kahf-brand",
    company: "Veloura Skin & D2C Lab",
    role: "Digital Transformation & Social Lead",
    period: "July 2025 – Present",
    description:
      "Managed end-to-end Instagram Reels, TikTok & YouTube Shorts strategy alongside brand activations, driving 18M+ organic reach and +3.9x social-attributed sales.",
    badgeText: "VL",
    badgeBg: "#3d4637",
    badgeColor: "#ffffff",
  },
  {
    id: "finpulse-seo",
    company: "FinPulse Cloud",
    role: "Technical Website SEO & Growth Lead",
    period: "Jan 2024 – June 2025",
    description:
      "Led Next.js SSR crawl architecture, Core Web Vitals optimization (0.8s LCP), and 80+ programmatic SEO pages — scaling non-branded organic traffic by +520%.",
    badgeText: "FP",
    badgeBg: "#facc15",
    badgeColor: "#141416",
  },
  {
    id: "bluebird-product",
    company: "UrbanNest Digital",
    role: "Product Growth & Local SEO Strategist",
    period: "Sep 2023 – Dec 2023",
    description:
      "Streamlined landing page CRO, deployed structured JSON-LD schema, and ranked 110+ high-intent local search terms in the Google #1 Map Pack.",
    badgeText: "UN",
    badgeBg: "#0284c7",
    badgeColor: "#ffffff",
  },
  {
    id: "lazada-growth",
    company: "Kinetix Commerce",
    role: "Performance Ads & User Growth Specialist",
    period: "May 2023 – Aug 2023",
    description:
      "Scaled Meta Ads & Google PMax campaigns to 4.8x blended ROAS while optimizing affiliate onboarding and conversion funnels.",
    badgeText: "KX",
    badgeBg: "#4f46e5",
    badgeColor: "#ffffff",
  },
  {
    id: "kompas-email",
    company: "Apex Media Hub",
    role: "Growth Marketing & CRM Analyst",
    period: "Jan 2023 – Apr 2023",
    description:
      "Executed lifecycle email automation, Meta A/B hook testing, and GA4 attribution reporting to lift customer retention by +34%.",
    badgeText: "AM",
    badgeBg: "#eab308",
    badgeColor: "#141416",
  },
];

export const EDUCATIONS: EducationItem[] = [
  {
    institution: "University of Digital Commerce",
    degreeTag: "Bachelor's of Marketing & Management",
    scoreOrSub: "GPA 3.82 / 4.00",
    period: "2020 – 2024",
    bullets: ["Head of Digital Growth & Brand Communications Club"],
    badgeText: "🎓",
    badgeBg: "#eef2ff",
  },
  {
    institution: "Growth & Technical SEO Academy",
    degreeTag: "Full-Stack Marketing & SEO Fellowship",
    scoreOrSub: "Top 1% Cohort Graduate",
    period: "2023",
    bullets: [
      "Completed 7-month intensive covering Technical Website SEO, Social Media Reels & Paid Ads.",
      "Led capstone campaign achieving +972.7% organic growth, +620% engagement & 1.9M+ organic reach.",
    ],
    badgeText: "</>",
    badgeBg: "#0f766e",
  },
];

export const SKILLS_LIST = [
  "Technical Website SEO",
  "Content & Branding",
  "Growth Marketing",
  "Social Media & Strategy",
  "Analytics & GA4",
  "Marketing Strategy",
  "Brand Management",
  "Creative Campaign",
  "Performance Ads",
];

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: "Website SEO & Strategy",
    items: [
      { name: "Google Analytics (GA4)", short: "GA", color: "#f97316" },
      { name: "Google Search Console", short: "GSC", color: "#2563eb" },
      { name: "Ahrefs / Google Trends", short: "SEO", color: "#0ea5e9" },
    ],
  },
  {
    title: "Branding & Social Media",
    items: [
      { name: "Adobe Creative Suite", short: "Ae", color: "#e11d48" },
      { name: "CapCut Pro", short: "CC", color: "#18181b" },
      { name: "Figma", short: "Fg", color: "#8b5cf6" },
    ],
  },
  {
    title: "Analytics & Insights",
    items: [
      { name: "Looker Studio", short: "LK", color: "#3b82f6" },
      { name: "Power BI", short: "BI", color: "#eab308" },
      { name: "Screaming Frog", short: "SF", color: "#10b981" },
    ],
  },
  {
    title: "Ads & Growth",
    items: [
      { name: "Meta Ads Manager", short: "M", color: "#0284c7" },
      { name: "Google Ads & PMax", short: "G", color: "#16a34a" },
      { name: "MoEngage / HubSpot", short: "CRM", color: "#1e3a8a" },
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Technical SEO & Next.js Performance Mastery",
    period: "Jan 2025 – Mar 2025",
    badgeText: "</>",
    badgeBg: "#0f766e",
  },
  {
    title: "Advanced Social Media & Viral Reels Strategy",
    period: "Aug 2024 – Oct 2024",
    badgeText: "SM",
    badgeBg: "#f97316",
  },
  {
    title: "Coursera — Google Project Management Professional",
    period: "Sep 2023 – Dec 2023",
    badgeText: "C",
    badgeBg: "#2563eb",
  },
  {
    title: "Coursera — Google Data Analytics Professional",
    period: "Mar 2023 – Jul 2023",
    badgeText: "C",
    badgeBg: "#2563eb",
  },
  {
    title: "Semrush & HubSpot Content SEO Certification",
    period: "Jan 2023 – Feb 2023",
    badgeText: "HS",
    badgeBg: "#18181b",
  },
];

export const SOCIAL_STRATEGY_PILLARS: StrategyPillar[] = [
  {
    title: "Social Media & Viral Reels Strategy",
    description:
      "Boosted short-form engagement by 8x & grew organic followers by 150K+ using behavioral hook frameworks and retention editing.",
    iconKey: "social",
  },
  {
    title: "Brand Awareness & 360° Campaigns",
    description:
      "Drove 18M+ organic reach & 3.9x social-attributed sales across Instagram, YouTube Shorts, and LinkedIn founder channels.",
    iconKey: "awareness",
  },
  {
    title: "UGC Creator & Community Management",
    description:
      "Managed 15+ UGC creators, launched 350+ SKU content drops, and built comment-to-DM lead capture automations.",
    iconKey: "brand",
  },
];

export const SEO_GROWTH_PILLARS: StrategyPillar[] = [
  {
    title: "Technical & Programmatic Website SEO",
    description:
      "Scaled non-branded organic traffic +520% and ranked 64+ high-intent buyer keywords on Google Page #1 via topic clusters & schema.",
    iconKey: "seo",
  },
  {
    title: "Core Web Vitals & 3D Next.js Speed",
    description:
      "Engineered sub-second mobile LCP (0.8s) and 99/100 Lighthouse SEO scores paired with GSAP & Three.js conversion storytelling.",
    iconKey: "cwv",
  },
  {
    title: "Performance Ads & CRM Retention",
    description:
      "Scaled Meta + Google PMax to 4.8x ROAS while lifting repeat retention to 80%+ with automated email & retargeting funnels.",
    iconKey: "crm",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "veloura-skin",
    client: "Veloura Botanicals",
    industry: "D2C Skincare",
    category: "Social Media",
    headline: "Scaled 12K → 290K followers & 18.4M organic Reels views in 5 months",
    summary:
      "Rebuilt their Instagram & YouTube Shorts content engine around 3-second problem hooks, UGC creator collabs, and DM lead drops.",
    primaryMetric: "18.4M",
    primaryLabel: "Organic Views",
    secondaryMetric: "3.9x",
    secondaryLabel: "Social Revenue Lift",
    duration: "5 Months",
    channels: ["Instagram Reels", "YouTube Shorts", "UGC Creators"],
    highlights: [
      "42 Reels crossed 250K+ organic views with zero ad boost",
      "Comment-to-DM automation captured 24,500+ leads",
      "Cut blended customer acquisition cost by 38%",
    ],
  },
  {
    id: "finpulse-saas",
    client: "FinPulse Cloud",
    industry: "B2B Fintech SaaS",
    category: "Website SEO",
    headline: "+520% non-branded organic traffic & 64 Top-3 Google rankings",
    summary:
      "Migrated SPA to Next.js SSR, fixed 1,400+ crawl traps, and deployed 80+ programmatic comparison pages with digital PR backlinks.",
    primaryMetric: "+520%",
    primaryLabel: "Organic Traffic",
    secondaryMetric: "64",
    secondaryLabel: "Top-3 Keywords",
    duration: "6 Months",
    channels: ["Technical SEO", "Programmatic Pages", "Digital PR"],
    highlights: [
      "Mobile LCP improved from 4.1s to 0.8s",
      "Organic demo signups jumped from 38/mo to 245/mo",
      "Earned 28+ DR 70+ editorial backlinks",
    ],
  },
  {
    id: "kinetix-gear",
    client: "Kinetix Pro Gear",
    industry: "Performance Fitness",
    category: "Paid Ads",
    headline: "$480K/mo tracked sales at 4.8x ROAS via Meta + Google PMax",
    summary:
      "Built weekly modular video ad creative sprints with server-side CAPI tracking and custom high-converting 3D product landing pages.",
    primaryMetric: "4.8x",
    primaryLabel: "Blended ROAS",
    secondaryMetric: "$480K",
    secondaryLabel: "Monthly Revenue",
    duration: "4 Months",
    channels: ["Meta Ads", "Google PMax", "CRO Funnels"],
    highlights: [
      "Tested 120+ modular creative hook variants",
      "Landing page conversion rate lifted from 2.1% to 3.7%",
      "Eliminated 44% wasted search spend in week two",
    ],
  },
];

export const FAQS: FAQItem[] = [
  {
    question: "How quickly do Website SEO & Social Media campaigns deliver ROI?",
    answer:
      "Social Media Reels and Paid Ads generate measurable reach, hook retention, and leads within 14–30 days. Technical Website SEO lifts crawl health immediately while Page #1 keyword rankings compound between months 2 and 6.",
  },
  {
    question: "Why combine Next.js + GSAP + 3D animations for a Marketing Portfolio?",
    answer:
      "Next.js provides instant server-rendered HTML and 99/100 Core Web Vitals that Google loves, while GSAP and Three.js create high-trust interactive storytelling that elevates brand perception and conversion rates.",
  },
  {
    question: "Do you handle both strategy and content/SEO execution?",
    answer:
      "Yes — from keyword research, schema markup, and technical fixes to Reels scripting, retention editing, and paid media scaling, everything runs inside one streamlined growth sprint.",
  },
];
