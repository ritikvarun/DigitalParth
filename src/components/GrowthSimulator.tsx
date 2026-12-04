"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, BarChart3, Globe, Share2, TrendingUp, Zap } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";

type IndustryType = "d2c" | "saas" | "local";

const INDUSTRY_MULTIPLIERS: Record<
  IndustryType,
  { label: string; seoMult: number; socialMult: number; roasBase: number; leadRate: number }
> = {
  d2c: { label: "D2C E-Commerce", seoMult: 1.15, socialMult: 1.45, roasBase: 4.2, leadRate: 0.032 },
  saas: { label: "B2B SaaS & Tech", seoMult: 1.35, socialMult: 0.95, roasBase: 3.7, leadRate: 0.026 },
  local: { label: "Brand & Services", seoMult: 1.25, socialMult: 1.18, roasBase: 4.5, leadRate: 0.041 },
};

export default function GrowthSimulator() {
  const [industry, setIndustry] = useState<IndustryType>("d2c");
  const [monthlyBudget, setMonthlyBudget] = useState<number>(4500);
  const [channels, setChannels] = useState({
    social: true,
    seo: true,
    ads: true,
  });

  const toggleChannel = (key: keyof typeof channels) => {
    setChannels((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next.social && !next.seo && !next.ads) return prev;
      return next;
    });
  };

  const metrics = useMemo(() => {
    const mult = INDUSTRY_MULTIPLIERS[industry];
    const activeCount = Number(channels.social) + Number(channels.seo) + Number(channels.ads);
    const synergyBoost = activeCount === 3 ? 1.24 : activeCount === 2 ? 1.12 : 1.0;

    const organicVisits = channels.seo
      ? Math.round((monthlyBudget / 1000) * 8800 * mult.seoMult * synergyBoost)
      : 0;

    const socialReach = channels.social
      ? Math.round((monthlyBudget / 1000) * 420000 * mult.socialMult * synergyBoost)
      : 0;

    const paidClicks = channels.ads ? Math.round((monthlyBudget / 1000) * 3200 * synergyBoost) : 0;

    const estimatedLeads = Math.round(
      (organicVisits * 0.034 + socialReach * 0.00055 + paidClicks * mult.leadRate) * synergyBoost
    );

    const projectedRoas = (mult.roasBase * synergyBoost).toFixed(1);

    return {
      organicVisits,
      socialReach,
      estimatedLeads,
      projectedRoas,
      synergyLabel:
        activeCount === 3
          ? "+24% Omnichannel Lift"
          : activeCount === 2
            ? "+12% Dual Lift"
            : "Single Channel",
    };
  }, [channels, industry, monthlyBudget]);

  return (
    <section id="seo-calculator" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="mb-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/30 bg-orange-50 px-3.5 py-1 font-mono text-xs font-semibold text-orange-600">
            <BarChart3 className="h-3.5 w-3.5" />
            interactive roi simulator
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold lowercase tracking-tight text-zinc-900 sm:text-5xl">
            seo &amp; social estimator<span className="text-orange-500">.</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-zinc-600">
          Toggle Social Media, Technical Website SEO, and Paid Ads to forecast 6-month compounding
          traffic, reach, and ROAS.
        </p>
      </div>

      <Tilt3DCard className="bento-card p-6 sm:p-8" glowColor="rgba(249, 115, 22, 0.1)">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <label className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                1. Business Vertical
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {(Object.keys(INDUSTRY_MULTIPLIERS) as IndustryType[]).map((key) => {
                  const active = industry === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setIndustry(key)}
                      className={`rounded-2xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                        active
                          ? "border-zinc-900 bg-zinc-900 text-white shadow-sm"
                          : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900"
                      }`}
                    >
                      {INDUSTRY_MULTIPLIERS[key].label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2.5 block font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500">
                2. Growth Channels
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => toggleChannel("social")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                    channels.social
                      ? "border-orange-500 bg-orange-50 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-400"
                  }`}
                >
                  <Share2 className="h-4 w-4 shrink-0 text-orange-500" />
                  <div>
                    <div className="text-xs font-bold">Social Reels</div>
                    <div className="text-[11px] text-zinc-500">IG • YT • TT</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleChannel("seo")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                    channels.seo
                      ? "border-blue-600 bg-blue-50 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-400"
                  }`}
                >
                  <Globe className="h-4 w-4 shrink-0 text-blue-600" />
                  <div>
                    <div className="text-xs font-bold">Website SEO</div>
                    <div className="text-[11px] text-zinc-500">Google #1</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleChannel("ads")}
                  className={`flex items-center gap-2.5 rounded-2xl border p-3 text-left transition ${
                    channels.ads
                      ? "border-zinc-900 bg-zinc-100 text-zinc-900"
                      : "border-zinc-200 bg-zinc-50 text-zinc-400"
                  }`}
                >
                  <Zap className="h-4 w-4 shrink-0 text-zinc-900" />
                  <div>
                    <div className="text-xs font-bold">Paid Ads</div>
                    <div className="text-[11px] text-zinc-500">Meta &amp; Google</div>
                  </div>
                </button>
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="growth-budget-slider"
                  className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-500"
                >
                  3. Monthly Investment
                </label>
                <span className="font-mono text-base font-extrabold text-orange-600">
                  ${monthlyBudget.toLocaleString()}/mo
                </span>
              </div>
              <input
                id="growth-budget-slider"
                type="range"
                min={1500}
                max={15000}
                step={500}
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(Number(e.target.value))}
                className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-zinc-200 accent-orange-500"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[11px] text-zinc-400">
                <span>$1,500 Starter</span>
                <span>$7,500 Scale</span>
                <span>$15,000 Brand</span>
              </div>
            </div>
          </div>

          {/* Charcoal Output Panel */}
          <div className="flex flex-col justify-between rounded-3xl bg-[#18181b] p-6 text-white lg:col-span-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                Projected Month-6 Impact
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-orange-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-orange-300">
                <TrendingUp className="h-3 w-3" />
                {metrics.synergyLabel}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-mono text-[11px] text-blue-300">ORGANIC SEO VISITS</div>
                <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                  {metrics.organicVisits > 0 ? metrics.organicVisits.toLocaleString() : "—"}
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">Monthly search clicks</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-mono text-[11px] text-orange-300">SOCIAL REACH / MO</div>
                <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                  {metrics.socialReach > 0
                    ? `${(metrics.socialReach / 1000000).toFixed(2)}M`
                    : "—"}
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">Reels, Shorts &amp; Posts</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-mono text-[11px] text-emerald-300">EST. LEADS / ORDERS</div>
                <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                  {metrics.estimatedLeads.toLocaleString()}+
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">Monthly conversions</div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="font-mono text-[11px] text-amber-300">BLENDED ROAS</div>
                <div className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                  {metrics.projectedRoas}x
                </div>
                <div className="mt-0.5 text-[11px] text-zinc-400">Compounding return</div>
              </div>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-4 sm:flex-row sm:items-center">
              <span className="text-xs text-zinc-400">
                *Benchmarked across 42+ SEO &amp; Social campaigns.
              </span>
              <a
                href="#contact"
                className="orange-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
              >
                Get Custom Audit
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </Tilt3DCard>
    </section>
  );
}
