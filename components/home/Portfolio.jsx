"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import {
  SideReveal,
  PopReveal,
  TiltCard3D,
  EASE_SMOOTH,
} from "../ui/MotionPrimitives";

export default function Portfolio() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isAr = lang === "ar";

  const filters = [
    { key: "all", label: t.portfolio.filters.all },
    { key: "brand", label: t.portfolio.filters.brand },
    { key: "commerce", label: t.portfolio.filters.commerce },
    { key: "landing", label: t.portfolio.filters.landing },
  ];

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      setLoading(true);
      setError(null);
      try {
        const query =
          activeFilter && activeFilter !== "all"
            ? `?category=${encodeURIComponent(activeFilter)}`
            : "";
        const res = await fetch(`/api/projects${query}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Failed to fetch projects");
        const data = await res.json();
        setProjects(data.projects || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            isAr ? "تعذر تحميل المشاريع حاليًا" : "Failed to load projects",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadProjects();
    return () => controller.abort();
  }, [activeFilter, isAr]);

  return (
    <section id="work" className="relative py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl space-y-3">
            <PopReveal>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
                {t.portfolio.badge}
              </span>
            </PopReveal>

            <SideReveal from="start" distance={36} delay={0.08}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
                {t.portfolio.title}
              </h2>
            </SideReveal>

            <SideReveal from="start" distance={28} delay={0.14}>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
                {t.portfolio.subtitle}
              </p>
            </SideReveal>
          </div>

          {/* Filter Pills */}
          <PopReveal delay={0.18}>
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl glass-card w-fit">
              {filters.map((filter) => {
                const isActive = activeFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/25"
                        : "text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </PopReveal>
        </div>

        {/* Loading / Error / Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:gap-8">
            {[0, 1, 2, 3].map((item) => (
              <div
                key={item}
                className="glass-card rounded-2xl sm:rounded-3xl overflow-hidden h-[290px] sm:h-[440px] animate-pulse p-3 sm:p-6 space-y-3 sm:space-y-5"
              >
                <div className="h-28 sm:h-52 rounded-xl sm:rounded-2xl bg-zinc-200/80 dark:bg-zinc-800/70" />
                <div className="h-3 sm:h-4 w-1/3 rounded-full bg-zinc-200/80 dark:bg-zinc-800/70" />
                <div className="h-4 sm:h-6 w-3/4 rounded-full bg-zinc-200/80 dark:bg-zinc-800/70" />
                <div className="space-y-2">
                  <div className="h-2.5 sm:h-3 w-full rounded-full bg-zinc-200/70 dark:bg-zinc-800/60" />
                  <div className="h-2.5 sm:h-3 w-5/6 rounded-full bg-zinc-200/70 dark:bg-zinc-800/60" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="glass-card rounded-3xl p-10 text-center space-y-4">
            <p className="text-base font-semibold text-rose-500">{error}</p>
            <button
              type="button"
              onClick={() => setActiveFilter((prev) => prev)}
              className="px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 cursor-pointer"
            >
              {isAr ? "إعادة المحاولة" : "Retry"}
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-3.5 sm:gap-6 lg:gap-8 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {projects.map((project, idx) => {
                const displayTitle = isAr ? project.titleAr : project.title;
                const displayDesc = isAr ? project.descAr : project.desc;
                const displayTag = isAr ? project.tagAr : project.tagEn;

                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.94, y: -12 }}
                    transition={{
                      duration: 0.35,
                      delay: idx * 0.05,
                      ease: EASE_SMOOTH,
                    }}
                    className="h-full"
                  >
                    <TiltCard3D maxTilt={7} className="h-full">
                      <div className="glass-card rounded-2xl sm:rounded-3xl overflow-hidden h-full flex flex-col justify-between group hover:border-indigo-500/40 transition-all">
                        {/* Wide 3D-Styled Browser Mockup Stage with Real Image */}
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`block p-2.5 sm:p-6 bg-gradient-to-br ${project.accent} border-b border-zinc-200/60 dark:border-white/10 relative overflow-hidden`}
                        >
                          <div className="rounded-xl sm:rounded-2xl bg-white/95 dark:bg-zinc-950/90 border border-zinc-200/80 dark:border-white/10 overflow-hidden shadow-lg transform transition-transform duration-300 group-hover:-translate-y-1">
                            <div className="flex items-center justify-between px-2.5 sm:px-4 py-1.5 sm:py-2.5 border-b border-zinc-200/70 dark:border-white/10 bg-zinc-50/80 dark:bg-zinc-900/80 gap-1.5">
                              <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
                                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-rose-400/80" />
                                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-amber-400/80" />
                                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-emerald-400/80" />
                              </div>
                              <span
                                dir="ltr"
                                className="text-[9px] sm:text-[11px] font-mono text-zinc-400 truncate max-w-[90px] sm:max-w-[220px]"
                              >
                                {project.link
                                  .replace(/^https?:\/\//, "")
                                  .replace(/\/$/, "")}
                              </span>
                              <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-zinc-400 group-hover:text-indigo-500 dark:group-hover:text-cyan-400 transition-colors shrink-0" />
                            </div>

                            <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
                              <img
                                src={project.Image}
                                alt={displayTitle}
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                          </div>
                        </a>

                        {/* Project Details */}
                        <div className="p-3.5 sm:p-6 lg:p-7 flex-1 flex flex-col justify-between space-y-2.5 sm:space-y-4">
                          <div>
                            <div className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-semibold text-indigo-600 dark:text-cyan-300 mb-1.5 sm:mb-2">
                              <Layers className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                              <span className="line-clamp-1">{displayTag}</span>
                            </div>

                            <h3 className="text-sm sm:text-xl lg:text-2xl font-bold mb-1 sm:mb-2 leading-snug line-clamp-1">
                              {displayTitle}
                            </h3>

                            <p className="text-[11px] sm:text-sm lg:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-2 sm:line-clamp-3">
                              {displayDesc}
                            </p>
                          </div>

                          <div className="pt-1 sm:pt-2 flex items-center justify-between">
                            <a
                              href={project.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 sm:gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 dark:text-cyan-300 hover:underline"
                            >
                              <span>{isAr ? "زيارة المشروع" : t.nav.cta}</span>
                              <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </TiltCard3D>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
