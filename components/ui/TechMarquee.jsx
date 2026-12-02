"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Sparkles, Layers, Gauge, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const TECH_ITEMS = [
  { name: "Next.js", icon: Code2 },
  { name: "React", icon: Cpu },
  { name: "Framer Motion", icon: Sparkles },
  { name: "Tailwind CSS", icon: Layers },
  { name: "Core Web Vitals", icon: Gauge },
  { name: "SEO & Security", icon: ShieldCheck },
];

// تكرار المجموعة مرتين في كل شطر يضمن عدم وجود أي فراغ حتى على الشاشات الواسعة
const HALF_TRACK_ITEMS = [...TECH_ITEMS, ...TECH_ITEMS];

function MarqueeGroup({ ariaHidden = false }) {
  return (
    <div
      aria-hidden={ariaHidden}
      className="flex shrink-0 items-center gap-3 sm:gap-5 pr-3 sm:pr-5"
    >
      {HALF_TRACK_ITEMS.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={`${ariaHidden ? "b" : "a"}-${item.name}-${index}`}
            className="glass-card rounded-xl sm:rounded-2xl px-3.5 py-2 sm:px-5 sm:py-3 flex items-center gap-2 sm:gap-3 shrink-0 hover:border-indigo-500/40 transition-colors"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-cyan-300 flex items-center justify-center shrink-0">
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </span>
            <span className="text-xs sm:text-sm font-bold tracking-tight whitespace-nowrap">
              {item.name}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function TechMarquee() {
  const { t } = useLanguage();

  return (
    <section className="py-7 sm:py-10 border-y border-zinc-200/70 dark:border-white/10 bg-white/40 dark:bg-zinc-950/40 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 sm:mb-6 text-center">
        <p className="text-[11px] sm:text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          {t.marqueeTitle}
        </p>
      </div>

      {/* Marquee Track (ltr keeps continuous loop seamless regardless of page direction) */}
      <div
        dir="ltr"
        className="relative flex w-full overflow-hidden select-none"
      >
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 24,
            repeat: Infinity,
            repeatType: "loop",
            ease: "linear",
          }}
          className="flex w-max shrink-0 transform-gpu will-change-transform"
        >
          <MarqueeGroup />
          <MarqueeGroup ariaHidden />
        </motion.div>
      </div>
    </section>
  );
}
