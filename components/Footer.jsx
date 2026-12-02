"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { t, isRTL } = useLanguage();
  const [year, setYear] = useState(2026);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setYear(new Date().getFullYear());
  }, []);

  const navigationItems = [
    { href: "#services", label: t.nav?.services || "Services" },
    { href: "#work", label: t.nav?.work || "Work" },
    { href: "#process", label: t.nav?.process || t.nav?.about || "Process" },
    { href: "#pricing", label: t.nav?.pricing || "Pricing" },
  ];

  const capabilities = isRTL
    ? [
        "تطبيقات Next.js عالية الأداء",
        "تجارب ويب تفاعلية وحركية",
        "متاجر وأنظمة طلب ذكية",
        "واجهات ثنائية اللغة RTL / LTR",
      ]
    : [
        "High-Performance Next.js Apps",
        "Motion-Rich Web Experiences",
        "Commerce & Smart Ordering Flows",
        "Bilingual RTL / LTR Systems",
      ];

  return (
    <footer className="relative mt-16 border-t border-zinc-200/80 dark:border-white/10 bg-zinc-50/80 dark:bg-[#05060f]/90 backdrop-blur-2xl overflow-hidden">
      {/* Subtle Architectural Top Accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Main 12-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-zinc-200/70 dark:border-white/10">
          {/* Brand & Positioning (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#"
              className="group inline-flex items-center gap-3 text-2xl font-extrabold tracking-tight"
            >
              <img
                src="/logo3.png"
                alt={t.brand || "Weblo"}
                className="h-9 w-auto object-contain select-none block group-hover:scale-105 transition-transform duration-200"
              />
              <span className="lowercase text-zinc-900 dark:text-white">
                {t.brand || "weblo"}
                <span className="text-indigo-500 dark:text-cyan-400">.</span>
              </span>
            </a>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
              {t.footer?.tagline ||
                (isRTL
                  ? "نبني منتجات رقمية وواجهات ويب حديثة تجمع بين الهندسة الدقيقة والتجربة البصرية الراقية."
                  : "Engineering high-craft digital products and interactive web experiences built for scale and clarity.")}
            </p>

            <div className="pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-zinc-900 dark:text-white bg-white dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-cyan-400/50 shadow-sm transition-all"
              >
                <Mail className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span>
                  {t.nav?.cta || (isRTL ? "ابدأ مشروعك" : "Start a Project")}
                </span>
                <ArrowUpRight
                  className={`w-4 h-4 text-zinc-400 ${isRTL ? "-rotate-90" : ""}`}
                />
              </a>
            </div>
          </div>

          {/* Navigation Column (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {isRTL ? "التنقل" : "Navigation"}
            </h3>
            <ul className="space-y-3 text-sm font-medium">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className={`w-3.5 h-3.5 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all ${
                        isRTL ? "-rotate-90 translate-x-0.5" : ""
                      }`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Core Focus Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              {isRTL ? "مجالات العمل" : "Capabilities"}
            </h3>
            <ul className="space-y-3 text-sm text-zinc-600 dark:text-zinc-400">
              {capabilities.map((cap) => (
                <li key={cap} className="leading-relaxed">
                  {cap}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <p>
            © {year}{" "}
            <span className="font-semibold text-zinc-800 dark:text-zinc-200 lowercase">
              {t.brand || "weblo"}
            </span>
            .{" "}
            {t.footer?.rights ||
              (isRTL ? "جميع الحقوق محفوظة." : "All rights reserved.")}
          </p>

          <p className="text-xs text-zinc-400 dark:text-zinc-500">
            Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
