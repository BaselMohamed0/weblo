"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Sparkles, Layers, Gauge, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const TECH_ITEMS = [
  { name: "Next.js", icon: Code2 },
  { name: "React", icon: Cpu },
  { name: "Framer Motion", icon: Sparkles },
  { name: "Tailwind CSS", icon: Layers },
  { name: "Core Web Vitals", icon: Gauge },
  { name: "SEO & Security", icon: ShieldCheck },
];

export default function TechMarquee() {
  const { t } = useLanguage();
  const repeatedItems = [...TECH_ITEMS, ...TECH_ITEMS, ...TECH_ITEMS];

  return (
    <section className="py-10 border-y border-zinc-200/70 dark:border-white/10 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {t.marqueeTitle}
        </p>
      </div>

      {/* Marquee Track (ltr keeps continuous loop clean regardless of page direction) */}
      <div dir="ltr" className="relative flex overflow-hidden select-none">
        <motion.div
          animate={{ x: ["0%", "-33.333%"] }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "linear",
          }}
          className="flex shrink-0 items-center gap-4 sm:gap-6 pe-4 sm:pe-6"
        >
          {repeatedItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${index}`}
                className="glass-card rounded-2xl px-5 py-3 flex items-center gap-3 shrink-0 hover:border-indigo-500/40 transition-colors"
              >
                <span className="w-8 h-8 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-cyan-300 flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="text-sm font-bold tracking-tight whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
