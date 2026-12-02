"use client";

import { ArrowUpRight, Layers, Zap, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SideReveal, PopReveal, FloatingLayer } from "../ui/MotionPrimitives";

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Ambient Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 start-1/4 w-96 h-96 rounded-full bg-indigo-500/20 dark:bg-indigo-600/20 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute top-40 end-1/6 w-80 h-80 rounded-full bg-cyan-400/20 dark:bg-purple-600/20 blur-3xl animate-pulse-slow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Start Column: Copy & CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <PopReveal duration={0.85} delay={0.1}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold glass-card text-indigo-600 dark:text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.hero.badge}</span>
              </div>
            </PopReveal>

            <SideReveal from="start" distance={44} duration={1.05} delay={0.25}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12]">
                {t.hero.titleStart}{" "}
                <span className="text-gradient block sm:inline">
                  {t.hero.titleHighlight}
                </span>
              </h1>
            </SideReveal>

            <SideReveal from="start" distance={36} duration={1.1} delay={0.48}>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
                {t.hero.subtitle}
              </p>
            </SideReveal>

            {/* CTA Buttons */}
            <PopReveal duration={0.95} delay={0.72}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:brightness-110 shadow-xl shadow-indigo-600/25 transition-all"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-semibold glass-card hover:border-indigo-500/40 transition-all"
                >
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </PopReveal>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 max-w-md">
              <PopReveal duration={0.9} delay={0.95}>
                <div className="glass-card rounded-2xl p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gradient">
                    {t.hero.stat1Value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    {t.hero.stat1Label}
                  </div>
                </div>
              </PopReveal>

              <PopReveal duration={0.9} delay={1.15}>
                <div className="glass-card rounded-2xl p-4">
                  <div className="text-2xl sm:text-3xl font-extrabold text-gradient">
                    {t.hero.stat2Value}
                  </div>
                  <div className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                    {t.hero.stat2Label}
                  </div>
                </div>
              </PopReveal>
            </div>
          </div>

          {/* End Column: Large Frameless Static 3D Artwork + Floating Badges */}
          <div className="lg:col-span-7 relative">
            {/* Floating Badge 1 */}
            {/* <FloatingLayer
              amplitude={12}
              rotateDeg={6}
              duration={7.5}
              className="hidden sm:block absolute top-2 start-2 z-20"
            >
              <div className="glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 text-cyan-400 flex items-center justify-center">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">60fps Motion</div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Fluid Depth
                  </div>
                </div>
              </div>
            </FloatingLayer> */}

            {/* Floating Badge 2 */}
            {/* <FloatingLayer
              amplitude={14}
              rotateDeg={-6}
              duration={8.5}
              delay={1.2}
              className="hidden sm:block absolute bottom-4 end-2 z-20"
            >
              <div className="glass-card rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/15 text-purple-400 flex items-center justify-center">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold">EN / AR RTL</div>
                  <div className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Instant Switch
                  </div>
                </div>
              </div>
            </FloatingLayer> */}

            {/* Large Frameless Image */}
            <SideReveal from="end" distance={48} duration={1.2} delay={0.35}>
              <div className="relative">
                <div className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-indigo-600/20 via-purple-600/15 to-cyan-400/20 blur-3xl" />

                <img
                  src="/logo2.png"
                  alt="Weblo 3D Showcase"
                  className="relative z-10 w-full h-[340px] sm:h-[450px] lg:h-[480px] object-contain lg:object-cover object-center select-none block drop-shadow-[0_24px_45px_rgba(37,99,235,0.28)]"
                />
              </div>
            </SideReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
