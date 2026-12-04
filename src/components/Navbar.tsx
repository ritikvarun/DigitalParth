"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills & Tools", href: "#skills" },
  { label: "Strategies", href: "#strategies" },
  { label: "ROI Simulator", href: "#seo-calculator" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border border-zinc-900/10 bg-white/85 shadow-[0_12px_36px_rgba(15,23,42,0.08)] backdrop-blur-xl"
            : "border border-zinc-900/10 bg-white/75 backdrop-blur-md"
        }`}
      >
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-xs font-extrabold text-white">
            A<span className="text-orange-400">.</span>
          </span>
          <span className="font-display text-sm font-extrabold tracking-tight text-zinc-900 sm:text-base">
            aarav<span className="text-orange-500">.</span>digital
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs font-semibold text-zinc-600 transition-colors hover:text-orange-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href="#strategies"
            className="orange-pill-btn hidden items-center gap-1 rounded-full px-4 py-2 text-xs font-bold text-white sm:inline-flex"
          >
            Portfolio
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#contact"
            className="hidden rounded-full border border-zinc-900/15 bg-zinc-900 px-4 py-2 text-xs font-bold text-white transition hover:bg-zinc-800 sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-900/10 bg-white text-zinc-900 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-6 right-6 h-[2px] overflow-hidden rounded-full bg-zinc-200/70"
        >
          <div
            className="h-full bg-gradient-to-r from-orange-500 via-amber-400 to-blue-600 transition-[width] duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="bento-card mx-auto mt-2 max-w-6xl rounded-3xl p-5 lg:hidden">
          <ul className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-3 py-2 text-sm font-semibold text-zinc-800 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex gap-2">
              <a
                href="#strategies"
                onClick={() => setMobileOpen(false)}
                className="orange-pill-btn flex flex-1 items-center justify-center gap-1 rounded-full py-2.5 text-xs font-bold text-white"
              >
                Portfolio <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="flex flex-1 items-center justify-center rounded-full bg-zinc-900 py-2.5 text-xs font-bold text-white"
              >
                Hire me
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
