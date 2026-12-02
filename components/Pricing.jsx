"use client";

import { Check, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SideReveal, PopReveal, TiltCard3D } from "./MotionPrimitives";

export default function Pricing() {
  const { t } = useLanguage();

  return (
    <section id="pricing" className="relative py-24 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t.pricing.badge}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={30} delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t.pricing.title}
            </h2>
          </SideReveal>

          <PopReveal delay={0.14}>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
              {t.pricing.subtitle}
            </p>
          </PopReveal>
        </div>

        {/* Plans Grid */}
        <div className="grid lg:grid-cols-3 gap-7 lg:gap-8 items-stretch">
          {t.pricing.plans.map((plan, idx) => (
            <PopReveal key={plan.name} delay={idx * 0.1} className="h-full">
              <TiltCard3D maxTilt={7}>
                <div
                  className={`rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between transition-all ${
                    plan.highlighted
                      ? "bg-gradient-to-b from-indigo-600/15 via-purple-600/10 to-white/80 dark:to-zinc-900/80 backdrop-blur-xl border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/15"
                      : "glass-card hover:border-indigo-500/35"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <h3 className="text-xl sm:text-2xl font-extrabold">
                        {plan.name}
                      </h3>
                      {plan.highlighted && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                          <Sparkles className="w-3 h-3" />
                          <span>{t.pricing.popular}</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-300 mb-6">
                      {plan.tagline}
                    </p>

                    <div className="text-2xl sm:text-3xl font-black text-gradient mb-7">
                      {plan.price}
                    </div>

                    <ul className="space-y-3.5 mb-8">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-200"
                        >
                          <span className="w-5 h-5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className={`w-full py-3.5 px-5 rounded-2xl text-center text-sm font-bold transition-all block ${
                      plan.highlighted
                        ? "text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 shadow-lg shadow-indigo-600/25"
                        : "border border-zinc-300 dark:border-white/15 hover:border-indigo-500/50 hover:bg-indigo-500/5"
                    }`}
                  >
                    {t.pricing.cta}
                  </a>
                </div>
              </TiltCard3D>
            </PopReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
