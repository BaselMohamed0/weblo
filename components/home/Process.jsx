"use client";

import { useLanguage } from "../../context/LanguageContext";
import { SideReveal, PopReveal, TiltCard3D } from "../ui/MotionPrimitives";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="relative py-14 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-10 sm:mb-14 space-y-2.5 sm:space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t.process.badge}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={36} delay={0.08}>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-snug">
              {t.process.title}
            </h2>
          </SideReveal>
        </div>

        {/* Steps Grid: 2 columns on mobile, 4 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 items-stretch">
          {t.process.steps.map((item, idx) => (
            <SideReveal
              key={item.step}
              from={idx % 2 === 0 ? "start" : "end"}
              distance={34}
              delay={idx * 0.08}
              className="h-full"
            >
              <TiltCard3D maxTilt={7} className="h-full">
                <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-7 h-full flex flex-col justify-between relative group hover:border-indigo-500/40 transition-all">
                  <div>
                    <div className="text-2xl sm:text-4xl font-black text-gradient mb-3 sm:mb-5 select-none">
                      {item.step}
                    </div>
                    <h3 className="text-sm sm:text-xl font-bold mb-1.5 sm:mb-2.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-6 h-1 w-10 sm:w-12 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
                </div>
              </TiltCard3D>
            </SideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
