"use client";

import { Globe, Rocket, ShoppingBag, Wand2, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  SideReveal,
  PopReveal,
  TiltCard3D,
  FloatingLayer,
} from "./MotionPrimitives";

const SERVICE_ICONS = [Globe, Rocket, ShoppingBag, Wand2];

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="relative py-24 lg:py-28 overflow-hidden">
      {/* Subtle Floating Accent */}
      <FloatingLayer
        amplitude={14}
        rotateDeg={8}
        duration={6.5}
        className="hidden lg:block absolute top-24 end-12 w-24 h-24 rounded-3xl bg-gradient-to-tr from-indigo-500/10 to-cyan-400/10 border border-indigo-400/15 backdrop-blur-md"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t.services.badge}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={36} delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t.services.title}
            </h2>
          </SideReveal>

          <SideReveal from="start" distance={28} delay={0.14}>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
              {t.services.subtitle}
            </p>
          </SideReveal>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
          {t.services.items.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
            const fromSide = idx % 2 === 0 ? "start" : "end";

            return (
              <SideReveal
                key={service.title}
                from={fromSide}
                distance={42}
                delay={idx * 0.08}
                className="h-full"
              >
                <TiltCard3D maxTilt={8}>
                  <div className="glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between group hover:border-indigo-500/40 transition-all duration-300">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-600/15 via-purple-600/15 to-cyan-400/15 border border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-cyan-300 group-hover:scale-110 transition-transform">
                          <Icon className="w-6 h-6" />
                        </div>

                        <span className="w-9 h-9 rounded-full border border-zinc-200 dark:border-white/10 flex items-center justify-center text-zinc-400 group-hover:text-indigo-500 group-hover:border-indigo-500/40 transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold mb-3">
                        {service.title}
                      </h3>

                      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-200/60 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                      <span>0{idx + 1}</span>
                      <a
                        href="#contact"
                        className="hover:underline inline-flex items-center gap-1"
                      >
                        <span>{t.nav.cta}</span>
                      </a>
                    </div>
                  </div>
                </TiltCard3D>
              </SideReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
