"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart2,
  CheckCircle2,
  ChevronDown,
  Globe,
  Layers,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  Rocket,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  CASE_STUDIES,
  CERTIFICATIONS,
  EDUCATIONS,
  EXPERIENCES,
  FAQS,
  PORTFOLIO_PROFILE,
  SEO_GROWTH_PILLARS,
  SKILLS_LIST,
  SOCIAL_STRATEGY_PILLARS,
  TOOL_CATEGORIES,
  type CaseStudy,
  type StrategyPillar,
} from "@/data/agency";
import Centerpiece3D from "./Centerpiece3D";
import CyberCursor from "./CyberCursor";
import GrowthSimulator from "./GrowthSimulator";
import Hero3DScene from "./Hero3DScene";
import Navbar from "./Navbar";
import Tilt3DCard from "./Tilt3DCard";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function StrategyIcon({ iconKey }: { iconKey: StrategyPillar["iconKey"] }) {
  switch (iconKey) {
    case "social":
      return <Share2 className="h-5 w-5 text-zinc-800" />;
    case "awareness":
      return <Megaphone className="h-5 w-5 text-zinc-800" />;
    case "brand":
      return <Users className="h-5 w-5 text-zinc-800" />;
    case "seo":
      return <Search className="h-5 w-5 text-zinc-800" />;
    case "cwv":
      return <Layers className="h-5 w-5 text-zinc-800" />;
    case "crm":
      return <BarChart2 className="h-5 w-5 text-zinc-800" />;
  }
}

export default function PortfolioExperience() {
  const rootRef = useRef<HTMLDivElement>(null);

  const [caseFilter, setCaseFilter] = useState<"All" | "Social Media" | "Website SEO" | "Paid Ads">("All");
  const [activeCase, setActiveCase] = useState<CaseStudy | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    website: "",
    budget: "$3,000 - $7,500/mo",
    message: "",
    services: ["Social Media", "Website SEO"] as string[],
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    ok: boolean;
    ticketId?: string;
    error?: string;
  } | null>(null);

  useGSAP(
    () => {
      // Hero stagger entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-anim", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        clearProps: "transform",
      }).from(
        ".hero-pill",
        {
          scale: 0.85,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          clearProps: "transform",
        },
        "-=0.35"
      );

      // Floating animation on hero floating black badges
      gsap.to(".float-badge-a", {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".float-badge-b", {
        y: 10,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Rotating orange starburst in dark stats banner
      gsap.to(".stats-starburst", {
        rotation: 360,
        duration: 14,
        repeat: -1,
        ease: "none",
      });

      // KPI counter animation
      document.querySelectorAll<HTMLElement>(".kpi-counter").forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });

      // Scroll-triggered reveal for Bento cards
      gsap.utils.toArray<HTMLElement>(".gsap-bento-group").forEach((group) => {
        const items = group.querySelectorAll(".gsap-bento-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 34,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
          },
        });
      });
    },
    { scope: rootRef }
  );

  const filteredCases =
    caseFilter === "All" ? CASE_STUDIES : CASE_STUDIES.filter((c) => c.category === caseFilter);

  const toggleFormService = (svc: string) => {
    setFormState((prev) => {
      const exists = prev.services.includes(svc);
      const next = exists ? prev.services.filter((s) => s !== svc) : [...prev.services, svc];
      return { ...prev, services: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitResult(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setSubmitResult({ ok: false, error: data.error || "Unable to submit request." });
      } else {
        setSubmitResult({ ok: true, ticketId: data.ticketId });
        setFormState({
          name: "",
          email: "",
          website: "",
          budget: "$3,000 - $7,500/mo",
          message: "",
          services: ["Social Media", "Website SEO"],
        });
      }
    } catch {
      setSubmitResult({ ok: false, error: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div ref={rootRef} className="relative min-h-screen overflow-x-clip">
      <CyberCursor />
      <Navbar />

      <main>
        {/* ================= 1. BEHANCE HERO SECTION ================= */}
        <section id="hero" className="relative pt-24 sm:pt-28">
          <Hero3DScene />

          <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
            {/* Greeting Pill + Orange Spark Lines */}
            <div className="hero-anim relative inline-flex items-center justify-center">
              <span className="rounded-full border border-zinc-900/20 bg-white px-5 py-1.5 text-sm font-semibold text-zinc-800 shadow-sm">
                {PORTFOLIO_PROFILE.greeting}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 40 32"
                className="absolute -right-8 -top-3 h-7 w-7 text-orange-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M6 20 L18 8" />
                <path d="M12 24 L28 16" />
                <path d="M4 12 L10 3" />
              </svg>
            </div>

            {/* Big Editorial Headline */}
            <div className="hero-anim relative mx-auto mt-5 max-w-4xl">
              <svg
                aria-hidden="true"
                viewBox="0 0 48 40"
                className="absolute -left-2 bottom-0 hidden h-10 w-10 text-orange-400 md:block"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              >
                <path d="M36 10 L14 4" />
                <path d="M32 20 L8 22" />
                <path d="M36 30 L18 36" />
              </svg>

              <h1 className="font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-zinc-900 sm:text-6xl lg:text-[64px]">
                I&apos;m <span className="text-orange-500">{PORTFOLIO_PROFILE.firstName}</span> 👋,
                <span className="mt-1 block text-3xl font-extrabold text-zinc-900 sm:text-5xl lg:text-[54px]">
                  {PORTFOLIO_PROFILE.headlineRole}
                </span>
              </h1>
            </div>

            {/* Hero 3-Column Composition: Quote | Orange Arch + 3D Core + Floating Pills | Experience */}
            <div className="relative mt-8 grid items-center gap-6 lg:grid-cols-12">
              {/* Left Quote */}
              <div className="hero-anim order-2 text-left lg:order-1 lg:col-span-3 lg:pb-12">
                <span className="font-display text-4xl font-black leading-none text-zinc-900">
                  &ldquo;
                </span>
                <p className="mt-1 text-sm font-medium leading-relaxed text-zinc-600">
                  {PORTFOLIO_PROFILE.heroQuote}
                </p>
              </div>

              {/* Center Orange Semi-Circle Arch + 3D Centerpiece + Floating Pills */}
              <div className="relative order-1 mx-auto flex h-[340px] w-full max-w-[480px] items-end justify-center sm:h-[380px] lg:order-2 lg:col-span-6">
                {/* Warm Peach-Orange Semi-Circle Arch */}
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-[230px] w-[360px] -translate-x-1/2 rounded-t-full bg-gradient-to-b from-[#fbb06a] to-[#f97316]/85 shadow-[0_-10px_50px_rgba(249,115,22,0.22)] sm:h-[260px] sm:w-[440px]"
                />

                {/* Interactive Three.js 3D Growth Core inside the Arch */}
                <div className="relative z-10 h-[310px] w-[310px] sm:h-[340px] sm:w-[340px]">
                  <Centerpiece3D />
                </div>

                {/* Floating Dark Pill Badges around the 3D Core */}
                <div className="hero-pill float-badge-a absolute left-1 top-10 z-20 inline-flex items-center gap-2 rounded-full bg-[#18181b] px-4 py-2 text-xs font-bold text-white shadow-lg sm:left-2">
                  <span>📢</span> Marketing
                </div>
                <div className="hero-pill float-badge-b absolute right-1 top-14 z-20 inline-flex items-center gap-2 rounded-full bg-[#18181b] px-4 py-2 text-xs font-bold text-white shadow-lg sm:right-2">
                  <span>🚀</span> Ads
                </div>
                <div className="hero-pill float-badge-b absolute bottom-20 left-0 z-20 inline-flex items-center gap-2 rounded-full bg-[#18181b] px-4 py-2 text-xs font-bold text-white shadow-lg sm:left-4">
                  <span>🌟</span> Brand
                </div>
                <div className="hero-pill float-badge-a absolute bottom-16 right-0 z-20 inline-flex items-center gap-2 rounded-full bg-[#18181b] px-4 py-2 text-xs font-bold text-white shadow-lg sm:right-2">
                  <span>📱</span> Social Media
                </div>
                <div className="hero-pill float-badge-a absolute top-2 left-1/2 z-20 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-orange-400/50 bg-white px-3.5 py-1.5 text-xs font-extrabold text-zinc-900 shadow-md">
                  <Search className="h-3.5 w-3.5 text-orange-500" />
                  Website SEO #1
                </div>

                {/* Overlapping Glassmorphic Dual Pill CTA ("Portfolio ↗ | Hire me") */}
                <div className="absolute -bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/30 bg-zinc-900/75 p-1.5 shadow-[0_16px_38px_rgba(0,0,0,0.28)] backdrop-blur-xl">
                  <a
                    href="#strategies"
                    className="orange-pill-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white sm:text-sm"
                  >
                    Portfolio
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full px-5 py-2 text-xs font-bold text-white transition hover:bg-white/10 sm:text-sm"
                  >
                    Hire me
                  </a>
                </div>
              </div>

              {/* Right Experience Callout */}
              <div className="hero-anim order-3 text-center lg:col-span-3 lg:pb-12 lg:text-right">
                <div className="font-display text-3xl font-extrabold text-zinc-900 sm:text-4xl">
                  {PORTFOLIO_PROFILE.yearsExperience}
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-600 sm:text-sm">
                  {PORTFOLIO_PROFILE.experienceSub}
                </p>
              </div>
            </div>
          </div>

          {/* ================= 2. DARK CHARCOAL METRICS BANNER ================= */}
          <div className="relative z-20 mt-0 bg-[#1c1c1e] px-4 pb-10 pt-12 text-white sm:px-6">
            <div className="mx-auto grid max-w-6xl grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 lg:grid-cols-6">
              {PORTFOLIO_PROFILE.heroStats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <div
                    className="kpi-counter font-display text-3xl font-extrabold tracking-tight sm:text-5xl"
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                  >
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-300">{stat.label}</div>
                </div>
              ))}

              {/* Signature Rotating Orange Starburst */}
              <div className="col-span-2 flex justify-center sm:col-span-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 80"
                  className="stats-starburst h-14 w-14 text-amber-500"
                  fill="currentColor"
                >
                  <path d="M40 2 L46 26 L67 13 L54 34 L78 40 L54 46 L67 67 L46 54 L40 78 L34 54 L13 67 L26 46 L2 40 L26 34 L13 13 L34 26 Z" />
                </svg>
              </div>

              {PORTFOLIO_PROFILE.heroStats.slice(2).map((stat) => (
                <div key={stat.label}>
                  <div
                    className="kpi-counter font-display text-3xl font-extrabold tracking-tight sm:text-5xl"
                    data-target={stat.value}
                    data-suffix={stat.suffix}
                  >
                    {stat.value}
                    {stat.suffix}
                  </div>
                  <div className="mt-1 text-xs font-medium text-zinc-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ================= 3. TILTED KINETIC TICKER RIBBON ================= */}
          <div className="relative z-20 -mt-2 overflow-hidden py-5">
            <div className="-rotate-1 border-y border-zinc-900/10 bg-white py-3.5 shadow-[0_8px_28px_rgba(15,23,42,0.06)]">
              <div className="animate-marquee flex items-center gap-7">
                {[...PORTFOLIO_PROFILE.marqueeItems, ...PORTFOLIO_PROFILE.marqueeItems].map(
                  (item, idx) => (
                    <div key={`${item}-${idx}`} className="flex items-center gap-7">
                      <span className="font-display text-lg font-bold text-zinc-900 sm:text-2xl">
                        {item}
                      </span>
                      <Sparkles className="h-5 w-5 fill-orange-500 text-orange-500" />
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= 4. ABOUT SECTION ================= */}
        <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-4xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-6xl">
                about<span className="text-orange-500">.</span>
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-700 sm:text-base">
                <p>
                  Call me <strong>{PORTFOLIO_PROFILE.firstName}</strong> — I&apos;m a digital growth
                  specialist obsessed with turning attention into measurable brand revenue.{" "}
                  <span className="border-b-2 border-orange-500 pb-0.5 font-bold text-zinc-900">
                    With 3+ years of professional experience,
                  </span>{" "}
                  I&apos;ve engineered viral Social Media engines, technical Website SEO systems, and
                  high-ROAS performance funnels.
                </p>
                <p>
                  I specialize in Social Media Strategy (Instagram Reels, YouTube Shorts, TikTok),
                  Technical &amp; Programmatic Website SEO (Next.js SSR, Core Web Vitals, JSON-LD
                  schema), Paid Media Scaling, and Conversion Rate Optimization.
                </p>
                <p>
                  I&apos;m deeply committed to transforming creative storytelling into compounding
                  organic rankings, lower CAC, and scalable pipeline for D2C, SaaS, and ambitious
                  brands.
                </p>
              </div>
            </div>

            {/* Right 3D Interactive Growth Card (with Orange Arch Accent) */}
            <div className="lg:col-span-5">
              <Tilt3DCard className="bento-card relative overflow-hidden p-7">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-16 -right-12 h-52 w-52 rounded-full bg-gradient-to-tr from-orange-400/80 to-amber-300/60"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-zinc-900 px-3 py-1 font-mono text-[11px] font-bold text-white">
                      LIVE GROWTH SNAPSHOT
                    </span>
                    <Globe className="h-5 w-5 text-orange-500" />
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 backdrop-blur">
                      <div className="font-mono text-[11px] font-semibold text-blue-600">
                        WEBSITE SEO
                      </div>
                      <div className="mt-1 font-display text-2xl font-extrabold text-zinc-900">
                        +520%
                      </div>
                      <div className="text-xs text-zinc-500">Organic Search Lift</div>
                    </div>
                    <div className="rounded-2xl border border-zinc-200 bg-white/90 p-4 backdrop-blur">
                      <div className="font-mono text-[11px] font-semibold text-orange-600">
                        SOCIAL REELS
                      </div>
                      <div className="mt-1 font-display text-2xl font-extrabold text-zinc-900">
                        18.4M
                      </div>
                      <div className="text-xs text-zinc-500">Organic Views</div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-zinc-200 bg-white/95 p-4 backdrop-blur">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-800">
                      <span>Core Web Vitals &amp; Next.js SEO Score</span>
                      <span className="text-emerald-600">99 / 100</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-orange-500 to-blue-600" />
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ================= 5. BENTO ROW 1: EXPERIENCE + EDUCATION + ACCOLADES ================= */}
        <section id="experience" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="gsap-bento-group grid gap-6 lg:grid-cols-12">
            {/* Left Card: Experience Timeline */}
            <div className="gsap-bento-item lg:col-span-6">
              <Tilt3DCard className="bento-card h-full p-6 sm:p-8">
                <h2 className="font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-4xl">
                  experience<span className="text-orange-500">.</span>
                </h2>

                <div className="relative mt-6 space-y-6">
                  {/* Blue Vertical Connector Line */}
                  <div
                    aria-hidden="true"
                    className="absolute bottom-4 left-[21px] top-4 w-[2px] bg-blue-500/75"
                  />

                  {EXPERIENCES.map((exp) => (
                    <div key={exp.id} className="relative flex items-start gap-4">
                      <div
                        className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold shadow-md"
                        style={{ backgroundColor: exp.badgeBg, color: exp.badgeColor }}
                      >
                        {exp.badgeText}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-sm font-extrabold text-zinc-900 sm:text-base">
                          {exp.company} — {exp.role}
                        </h3>
                        <div className="mt-0.5 font-mono text-[11px] font-medium text-zinc-400">
                          {exp.period}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                          {exp.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Tilt3DCard>
            </div>

            {/* Right Column: Education + Accolades */}
            <div className="flex flex-col gap-6 lg:col-span-6">
              {/* Education Card */}
              <div className="gsap-bento-item">
                <Tilt3DCard className="bento-card p-6 sm:p-8">
                  <h2 className="font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-4xl">
                    education<span className="text-orange-500">.</span>
                  </h2>

                  <div className="mt-6 space-y-5">
                    {EDUCATIONS.map((edu) => (
                      <div key={edu.institution} className="flex items-start gap-3.5">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm"
                          style={{
                            backgroundColor: edu.badgeBg,
                            color: edu.badgeBg === "#eef2ff" ? "#1e3a8a" : "#ffffff",
                          }}
                        >
                          {edu.badgeText}
                        </div>
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-sm font-extrabold text-zinc-900 sm:text-base">
                              {edu.institution}
                            </h3>
                            <span className="rounded-full bg-orange-400 px-2.5 py-0.5 text-[10px] font-bold text-white">
                              {edu.degreeTag}
                            </span>
                          </div>
                          <div className="mt-1 font-mono text-[11px] text-zinc-500">
                            {edu.scoreOrSub} • {edu.period}
                          </div>
                          <ul className="mt-2 space-y-1">
                            {edu.bullets.map((b) => (
                              <li key={b} className="text-xs leading-relaxed text-zinc-600">
                                • {b}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tilt3DCard>
              </div>

              {/* Accolades Block (Matching Behance Stickers) */}
              <div className="gsap-bento-item bento-card rounded-[28px] p-6 sm:p-8">
                <h2 className="font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-4xl">
                  accolades<span className="text-orange-500">.</span>
                </h2>
                <p className="mt-2 text-xs font-semibold text-zinc-700 sm:text-sm">
                  Speaker: Social Media Growth &amp; Technical SEO Workshop (20+ Founders &amp; CEOs)
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-block -rotate-3 rounded-xl bg-white px-4 py-2 font-display text-base font-extrabold text-blue-600 shadow-md ring-1 ring-blue-100">
                      Ohh I forgot, I Still Have ⤵
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="inline-block -rotate-2 rounded-lg bg-white px-3 py-1 font-mono text-xs font-bold text-blue-600 shadow-sm ring-1 ring-blue-100">
                        7+ Projects More!
                      </span>
                      <span className="text-[11px] font-medium text-zinc-500">
                        From SEO Audits to Viral Brand Launches
                      </span>
                    </div>
                  </div>

                  <a
                    href={PORTFOLIO_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex flex-col items-center transition hover:-translate-y-1"
                  >
                    <span className="-rotate-2 rounded-lg bg-zinc-900 px-3 py-1 text-[11px] font-bold text-white shadow">
                      See on My LinkedIn
                    </span>
                    <span className="mt-1 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0a66c2] font-display text-2xl font-black text-white shadow-lg group-hover:bg-[#004182]">
                      in
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 6. CENTERED SKILLS PILL CLOUD ================= */}
        <section id="skills" className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6">
          <div className="relative inline-flex items-center justify-center">
            <svg
              aria-hidden="true"
              viewBox="0 0 40 32"
              className="mr-4 hidden h-8 w-8 text-orange-400 sm:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M32 6 L10 12" />
              <path d="M34 18 L8 22" />
            </svg>
            <h2 className="font-display text-4xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-5xl">
              skills<span className="text-orange-500">.</span>
            </h2>
            <svg
              aria-hidden="true"
              viewBox="0 0 40 32"
              className="ml-4 hidden h-8 w-8 text-orange-400 sm:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
            >
              <path d="M8 6 L30 12" />
              <path d="M6 18 L32 22" />
            </svg>
          </div>

          <div className="gsap-bento-group mt-7 flex flex-wrap items-center justify-center gap-3">
            {SKILLS_LIST.map((skill) => (
              <span
                key={skill}
                className="gsap-bento-item rounded-full border border-zinc-900/20 bg-white px-5 py-2 text-xs font-bold text-zinc-800 shadow-sm transition hover:-translate-y-0.5 hover:border-orange-500 hover:text-orange-600 sm:text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* ================= 7. BENTO ROW 2: TOOLS + CERTIFICATION ================= */}
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="gsap-bento-group grid gap-6 lg:grid-cols-12">
            {/* Left Card: Tools 2x2 Grid */}
            <div className="gsap-bento-item lg:col-span-6">
              <Tilt3DCard className="bento-card h-full p-6 sm:p-8">
                <h2 className="font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-4xl">
                  tools<span className="text-orange-500">.</span>
                </h2>

                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  {TOOL_CATEGORIES.map((cat) => (
                    <div key={cat.title} className="space-y-3">
                      <div className="flex gap-2.5">
                        {cat.items.map((tool) => (
                          <div
                            key={tool.name}
                            title={tool.name}
                            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-zinc-200/80 bg-zinc-50 font-mono text-xs font-extrabold shadow-sm"
                            style={{ color: tool.color }}
                          >
                            {tool.short}
                          </div>
                        ))}
                      </div>
                      <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold text-zinc-700">
                        {cat.title}
                      </span>
                      <ul className="space-y-1">
                        {cat.items.map((tool) => (
                          <li key={tool.name} className="flex items-center gap-2 text-xs text-zinc-600">
                            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                            <span>{tool.name}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Tilt3DCard>
            </div>

            {/* Right Card: Certification */}
            <div className="gsap-bento-item lg:col-span-6">
              <Tilt3DCard className="bento-card h-full p-6 sm:p-8">
                <h2 className="font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-4xl">
                  certification<span className="text-orange-500">.</span>
                </h2>

                <div className="mt-6 space-y-5">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="flex items-start gap-3.5">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-extrabold text-white shadow-sm"
                        style={{ backgroundColor: cert.badgeBg }}
                      >
                        {cert.badgeText}
                      </div>
                      <div>
                        <h3 className="font-display text-sm font-extrabold text-zinc-900">
                          {cert.title}
                        </h3>
                        <div className="mt-0.5 font-mono text-[11px] text-zinc-500">
                          {cert.period}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ================= 8. DUAL STRATEGY SHOWCASE CARDS (Behance Slide 5) ================= */}
        <section id="strategies" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="gsap-bento-group grid gap-6 lg:grid-cols-2">
            {/* Left Blue Tint Card: Social Media And Brand Strategy */}
            <div className="gsap-bento-item">
              <Tilt3DCard className="bento-card-blue h-full p-6 sm:p-8" glowColor="rgba(59, 130, 246, 0.14)">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-zinc-900 sm:text-3xl">
                    Social Media And <br /> Brand Strategy
                  </h2>
                  <span className="font-display text-lg font-bold text-zinc-500">Kahf • IG • YT</span>
                </div>

                <div className="mt-5 rounded-[24px] bg-white/95 p-5 shadow-sm ring-1 ring-blue-100">
                  <div className="flex flex-wrap gap-2">
                    {["Social Media & Strategy", "Creative Campaign", "Brand Management"].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-zinc-300 px-3 py-1 text-[11px] font-semibold text-zinc-700"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-5 space-y-4">
                    {SOCIAL_STRATEGY_PILLARS.map((pillar) => (
                      <div key={pillar.title} className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50/70">
                          <StrategyIcon iconKey={pillar.iconKey} />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-extrabold text-zinc-900">
                            {pillar.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </div>

            {/* Right Soft Gray Card: Website SEO And Growth Strategy */}
            <div className="gsap-bento-item">
              <Tilt3DCard className="bento-card-soft h-full p-6 sm:p-8" glowColor="rgba(249, 115, 22, 0.12)">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-2xl font-extrabold leading-tight text-zinc-900 sm:text-3xl">
                    Website SEO And <br /> Growth Strategy
                  </h2>
                  <div className="flex gap-1.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 font-mono text-xs font-extrabold text-zinc-900">
                      SEO
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 font-mono text-xs font-extrabold text-white">
                      3D
                    </span>
                  </div>
                </div>

                <div className="mt-5 rounded-[24px] bg-white p-5 shadow-sm ring-1 ring-zinc-200/70">
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Technical Website SEO",
                      "Core Web Vitals",
                      "Programmatic Pages",
                      "CRM & Retention",
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-300 px-3 py-1 text-[11px] font-semibold text-zinc-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 space-y-4">
                    {SEO_GROWTH_PILLARS.map((pillar) => (
                      <div key={pillar.title} className="flex items-start gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-zinc-50">
                          <StrategyIcon iconKey={pillar.iconKey} />
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-extrabold text-zinc-900">
                            {pillar.title}
                          </h3>
                          <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </div>
          </div>
        </section>

        {/* ================= 9. FILTERABLE CASE STUDIES ================= */}
        <section id="case-studies" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-900/15 bg-white px-3.5 py-1 font-mono text-xs font-semibold text-zinc-700">
                <Award className="h-3.5 w-3.5 text-orange-500" />
                verified results
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-5xl">
                case studies<span className="text-orange-500">.</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(["All", "Social Media", "Website SEO", "Paid Ads"] as const).map((cat) => {
                const active = caseFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCaseFilter(cat)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-bold transition ${
                      active
                        ? "border-zinc-900 bg-zinc-900 text-white"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="gsap-bento-group grid gap-6 lg:grid-cols-3">
            {filteredCases.map((study) => (
              <div key={study.id} className="gsap-bento-item">
                <Tilt3DCard className="bento-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold uppercase text-zinc-400">
                        {study.industry}
                      </span>
                      <span className="rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-[11px] font-bold text-orange-600">
                        {study.category}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-extrabold text-zinc-900">
                      {study.client}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-zinc-800">{study.headline}</p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600">{study.summary}</p>
                  </div>

                  <div className="mt-5">
                    <div className="grid grid-cols-2 gap-3 rounded-2xl bg-zinc-50 p-3.5 ring-1 ring-zinc-200/70">
                      <div>
                        <div className="font-display text-xl font-extrabold text-orange-600">
                          {study.primaryMetric}
                        </div>
                        <div className="text-[11px] text-zinc-500">{study.primaryLabel}</div>
                      </div>
                      <div>
                        <div className="font-display text-xl font-extrabold text-zinc-900">
                          {study.secondaryMetric}
                        </div>
                        <div className="text-[11px] text-zinc-500">{study.secondaryLabel}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCase(study)}
                      className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-zinc-900/15 bg-white py-2 text-xs font-bold text-zinc-900 transition hover:bg-zinc-900 hover:text-white"
                    >
                      Inspect Breakdown
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </section>

        {/* ================= 10. INTERACTIVE ROI SIMULATOR ================= */}
        <GrowthSimulator />

        {/* ================= 11. FAQ ACCORDION ================= */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <h2 className="text-center font-display text-3xl font-extrabold lowercase text-zinc-900 sm:text-4xl">
            quick faq<span className="text-orange-500">.</span>
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="bento-card overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-display text-sm font-extrabold text-zinc-900 sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-orange-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-zinc-100 px-5 pb-4 pt-3 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= 12. CONTACT / HIRE ME SECTION ================= */}
        <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="bento-card overflow-hidden rounded-[32px] p-6 sm:p-10">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3.5 py-1 font-mono text-xs font-bold text-orange-600">
                    <TrendingUp className="h-3.5 w-3.5" />
                    FREE 48-HOUR AUDIT
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-5xl">
                    hire me<span className="text-orange-500">.</span>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Share your website URL or Instagram/YouTube handle. I&apos;ll send a custom
                    Website SEO + Social Media growth teardown within 48 hours.
                  </p>
                </div>

                <div className="mt-8 space-y-3 border-t border-zinc-100 pt-6 text-xs font-medium text-zinc-700 sm:text-sm">
                  <div className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-orange-500" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-blue-600" />
                    <span>{PORTFOLIO_PROFILE.phone}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-zinc-900" />
                    <span>{PORTFOLIO_PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-7">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="audit-name" className="mb-1 block text-xs font-bold text-zinc-700">
                      Your Name *
                    </label>
                    <input
                      id="audit-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Rohan Sharma"
                      className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="audit-email" className="mb-1 block text-xs font-bold text-zinc-700">
                      Work Email *
                    </label>
                    <input
                      id="audit-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="rohan@brand.com"
                      className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="audit-website"
                      className="mb-1 block text-xs font-bold text-zinc-700"
                    >
                      Website URL or Social Handle
                    </label>
                    <input
                      id="audit-website"
                      type="text"
                      value={formState.website}
                      onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                      placeholder="https://brand.com or @handle"
                      className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="audit-budget"
                      className="mb-1 block text-xs font-bold text-zinc-700"
                    >
                      Monthly Budget
                    </label>
                    <select
                      id="audit-budget"
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                    >
                      <option value="$1,500 - $3,000/mo">$1,500 - $3,000 / mo</option>
                      <option value="$3,000 - $7,500/mo">$3,000 - $7,500 / mo</option>
                      <option value="$7,500 - $15,000/mo">$7,500 - $15,000 / mo</option>
                      <option value="$15,000+/mo">$15,000+ / mo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-bold text-zinc-700">
                    Focus Channels *
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {["Social Media", "Website SEO", "Paid Ads", "Brand & 3D Web"].map((svc) => {
                      const selected = formState.services.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleFormService(svc)}
                          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition ${
                            selected
                              ? "border-orange-500 bg-orange-500 text-white"
                              : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-400"
                          }`}
                        >
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="audit-message" className="mb-1 block text-xs font-bold text-zinc-700">
                    90-Day Goal (Optional)
                  </label>
                  <textarea
                    id="audit-message"
                    rows={3}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="e.g. Rank #1 for core SaaS keywords & grow Instagram Reels reach..."
                    className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>

                {submitResult && (
                  <div
                    role="status"
                    className={`rounded-2xl border px-4 py-3 text-xs font-medium sm:text-sm ${
                      submitResult.ok
                        ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                        : "border-rose-300 bg-rose-50 text-rose-900"
                    }`}
                  >
                    {submitResult.ok ? (
                      <span>
                        Audit request submitted! Ticket{" "}
                        <strong className="font-mono">{submitResult.ticketId}</strong> generated —
                        we&apos;ll send your SEO &amp; Social breakdown within 48 hours.
                      </span>
                    ) : (
                      <span>{submitResult.error}</span>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="orange-pill-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white disabled:opacity-60"
                >
                  <Rocket className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Free Audit Request"}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-200 bg-white px-4 py-8 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="font-display text-base font-extrabold text-zinc-900">
            aarav<span className="text-orange-500">.</span>digital —{" "}
            <span className="font-sans text-xs font-medium text-zinc-500">
              Brand, Social Media &amp; Website SEO Portfolio
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-zinc-500">
            <a href="#about" className="hover:text-orange-600">
              About
            </a>
            <a href="#experience" className="hover:text-orange-600">
              Experience
            </a>
            <a href="#strategies" className="hover:text-orange-600">
              Strategies
            </a>
            <a href="/sitemap.xml" className="hover:text-orange-600">
              Sitemap
            </a>
            <span className="font-mono text-[11px] text-zinc-400">Next.js • GSAP • Three.js</span>
          </div>
        </div>
      </footer>

      {/* ================= CASE STUDY MODAL ================= */}
      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/60 p-4 backdrop-blur-sm"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="bento-card relative w-full max-w-xl rounded-[28px] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setActiveCase(null)}
              className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-600 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="rounded-full bg-orange-50 px-3 py-1 font-mono text-[11px] font-bold text-orange-600">
              {activeCase.category} • {activeCase.industry}
            </span>
            <h3 id="case-modal-title" className="mt-3 font-display text-2xl font-extrabold text-zinc-900">
              {activeCase.client}
            </h3>
            <p className="mt-2 text-sm font-semibold text-zinc-800">{activeCase.headline}</p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">{activeCase.summary}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200/70">
              <div>
                <div className="font-display text-2xl font-extrabold text-orange-600">
                  {activeCase.primaryMetric}
                </div>
                <div className="text-xs text-zinc-500">{activeCase.primaryLabel}</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-zinc-900">
                  {activeCase.secondaryMetric}
                </div>
                <div className="text-xs text-zinc-500">{activeCase.secondaryLabel}</div>
              </div>
            </div>

            <ul className="mt-5 space-y-2">
              {activeCase.highlights.map((hl) => (
                <li key={hl} className="flex items-start gap-2 text-xs text-zinc-700 sm:text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveCase(null)}
                className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-bold text-zinc-600"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={() => setActiveCase(null)}
                className="orange-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
              >
                Replicate Results
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
