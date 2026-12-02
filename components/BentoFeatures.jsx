"use client";

import {
  Languages,
  Box,
  Gauge,
  MessageSquareHeart,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  SideReveal,
  PopReveal,
  TiltCard3D,
  FloatingLayer,
} from "./MotionPrimitives";

const BENTO_ICONS = [Languages, Box, Gauge, MessageSquareHeart];

export default function BentoFeatures() {
  const { t } = useLanguage();
  const [first, second, third, fourth] = t.bento.items;

  const Icon1 = BENTO_ICONS[0];
  const Icon2 = BENTO_ICONS[1];
  const Icon3 = BENTO_ICONS[2];
  const Icon4 = BENTO_ICONS[3];

  return (
    <section className="relative py-24 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14 space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t.bento.badge}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={36} delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t.bento.title}
            </h2>
          </SideReveal>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid md:grid-cols-12 gap-6">
          {/* Card 1: Wide Bilingual & RTL Card */}
          <div className="md:col-span-7">
            <SideReveal
              from="start"
              distance={36}
              delay={0.06}
              className="h-full"
            >
              <TiltCard3D maxTilt={6}>
                <div className="glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between relative overflow-hidden group">
                  <FloatingLayer
                    amplitude={8}
                    rotateDeg={6}
                    duration={5}
                    className="hidden sm:flex absolute top-6 end-6 w-14 h-14 rounded-2xl bg-indigo-500/15 border border-indigo-400/20 items-center justify-center text-indigo-500 dark:text-cyan-300 font-extrabold text-sm"
                  >
                    EN/AR
                  </FloatingLayer>

                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 text-indigo-600 dark:text-cyan-300 flex items-center justify-center mb-6">
                    <Icon1 className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-2">{first.title}</h3>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-lg leading-relaxed">
                      {first.desc}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </SideReveal>
          </div>

          {/* Card 2: 3D & Motion Card */}
          <div className="md:col-span-5">
            <SideReveal
              from="end"
              distance={36}
              delay={0.12}
              className="h-full"
            >
              <TiltCard3D maxTilt={8}>
                <div className="glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent group">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/15 text-purple-600 dark:text-purple-300 flex items-center justify-center">
                      <Icon2 className="w-6 h-6" />
                    </div>
                    <Sparkles className="w-5 h-5 text-cyan-400 animate-pulse" />
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold mb-2">{second.title}</h3>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {second.desc}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </SideReveal>
          </div>

          {/* Card 3: SEO & Speed */}
          <div className="md:col-span-5">
            <PopReveal delay={0.16} className="h-full">
              <TiltCard3D maxTilt={8}>
                <div className="glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 flex items-center justify-center mb-6">
                    <Icon3 className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">
                      {third.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {third.desc}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </PopReveal>
          </div>

          {/* Card 4: Direct Collaboration */}
          <div className="md:col-span-7">
            <SideReveal
              from="end"
              distance={36}
              delay={0.22}
              className="h-full"
            >
              <TiltCard3D maxTilt={6}>
                <div className="glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 flex items-center justify-center mb-6">
                    <Icon4 className="w-6 h-6" />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">
                      {fourth.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-xl leading-relaxed">
                      {fourth.desc}
                    </p>
                  </div>
                </div>
              </TiltCard3D>
            </SideReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
