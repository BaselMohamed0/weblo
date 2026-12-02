"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { useLanguage } from "../../context/LanguageContext";

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61594328367380",
    icon: FaFacebookF,
    hoverClass:
      "hover:border-[#1877F2]/50 hover:text-[#1877F2] dark:hover:text-[#5b9eff]",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/201125444450",
    icon: FaWhatsapp,
    hoverClass:
      "hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/weblosolutions/",
    icon: FaInstagram,
    hoverClass:
      "hover:border-pink-500/50 hover:text-pink-600 dark:hover:text-pink-400",
  },
];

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
    <footer className="relative mt-12 sm:mt-16 border-t border-zinc-200/80 dark:border-white/10 bg-zinc-50/80 dark:bg-[#05060f]/90 backdrop-blur-2xl overflow-hidden">
      {/* Subtle Architectural Top Accent */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-8 sm:pb-10">
        {/* Main 12-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-9 sm:pb-14 border-b border-zinc-200/70 dark:border-white/10">
          {/* Brand & Positioning (5 cols) */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <a
              href="#"
              className="group inline-flex items-center gap-2.5 sm:gap-3 text-xl sm:text-2xl font-extrabold tracking-tight"
            >
              <img
                src="/logo3.png"
                alt={t.brand || "Weblo"}
                className="h-8 sm:h-9 w-auto object-contain select-none block group-hover:scale-105 transition-transform duration-200"
              />
              <span className="lowercase text-zinc-900 dark:text-white">
                {t.brand || "weblo"}
                <span className="text-indigo-500 dark:text-cyan-400">.</span>
              </span>
            </a>

            <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-md">
              {t.footer?.tagline ||
                (isRTL
                  ? "نبني منتجات رقمية وواجهات ويب حديثة تجمع بين الهندسة الدقيقة والتجربة البصرية الراقية."
                  : "Engineering high-craft digital products and interactive web experiences built for scale and clarity.")}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-zinc-900 dark:text-white bg-white dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-cyan-400/50 shadow-sm transition-all"
              >
                <Mail className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
                <span>
                  {t.nav?.cta || (isRTL ? "ابدأ مشروعك" : "Start a Project")}
                </span>
                <ArrowUpRight
                  className={`w-4 h-4 text-zinc-400 ${isRTL ? "-rotate-90" : ""}`}
                />
              </a>

              {/* Social Square Icons */}
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      title={item.name}
                      className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center bg-white dark:bg-white/[0.04] border border-zinc-200/90 dark:border-white/10 text-zinc-700 dark:text-zinc-300 shadow-sm transition-all hover:-translate-y-0.5 ${item.hoverClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Navigation + Capabilities: 2 cols on mobile, 7 cols on lg */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-7 lg:gap-12">
            {/* Navigation Column (3 of 7 cols on lg) */}
            <div className="lg:col-span-3 space-y-3 sm:space-y-4">
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                {isRTL ? "التنقل" : "Navigation"}
              </h3>
              <ul className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm font-medium">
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

            {/* Core Focus Column (4 of 7 cols on lg) */}
            <div className="lg:col-span-4 space-y-3 sm:space-y-4">
              <h3 className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                {isRTL ? "مجالات العمل" : "Capabilities"}
              </h3>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                {capabilities.map((cap) => (
                  <li key={cap} className="leading-snug sm:leading-relaxed">
                    {cap}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4 text-center sm:text-start text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
          <p>
            © {year}{" "}
            <span className="font-semibold text-zinc-800 dark:text-zinc-200 lowercase">
              {t.brand || "weblo"}
            </span>
            .{" "}
            {t.footer?.rights ||
              (isRTL ? "جميع الحقوق محفوظة." : "All rights reserved.")}
          </p>

          <p className="text-[11px] sm:text-xs text-zinc-400 dark:text-zinc-500">
            Next.js · Tailwind CSS · Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
