"use client";

import { useLanguage } from "../context/LanguageContext";
import { SideReveal, PopReveal, TiltCard3D } from "./MotionPrimitives";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section id="process" className="relative py-24 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t.process.badge}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={36} delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t.process.title}
            </h2>
          </SideReveal>
        </div>

        {/* Steps Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.process.steps.map((item, idx) => (
            <SideReveal
              key={item.step}
              from={idx % 2 === 0 ? "start" : "end"}
              distance={34}
              delay={idx * 0.08}
              className="h-full"
            >
              <TiltCard3D maxTilt={7}>
                <div className="glass-card rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between relative group hover:border-indigo-500/40 transition-all">
                  <div>
                    <div className="text-4xl font-black text-gradient mb-5 select-none">
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-2.5">{item.title}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
                </div>
              </TiltCard3D>
            </SideReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
