"use client";

import Link from "next/link";
import { Home, ArrowLeft, QrCode, Compass } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  PopReveal,
  SideReveal,
  FloatingLayer,
} from "../components/ui/MotionPrimitives";

export default function NotFound() {
  const { lang, isRTL } = useLanguage();
  const isArabic = lang === "ar" || Boolean(isRTL);

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      className="relative min-h-[80vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute -top-24 start-1/4 w-72 h-72 rounded-full bg-indigo-500/15 dark:bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 end-1/4 w-72 h-72 rounded-full bg-cyan-400/15 dark:bg-cyan-400/10 blur-3xl" />

      <FloatingLayer
        amplitude={10}
        rotateDeg={6}
        duration={6}
        className="hidden lg:flex absolute top-24 end-16 w-14 h-14 rounded-2xl glass-card items-center justify-center text-indigo-600 dark:text-cyan-300"
      >
        <Compass className="w-6 h-6" />
      </FloatingLayer>

      <div className="max-w-2xl w-full relative z-10">
        <div className="glass-card rounded-3xl p-7 sm:p-11 text-center border-indigo-500/20 space-y-6">
          <PopReveal>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
              <span>404</span>
              <span>·</span>
              <span>{isArabic ? "الصفحة غير موجودة" : "Page Not Found"}</span>
            </span>
          </PopReveal>

          <SideReveal from="start" distance={28} delay={0.06}>
            <div className="text-6xl sm:text-8xl font-black tracking-tight text-gradient select-none leading-none">
              404
            </div>
          </SideReveal>

          <SideReveal from="start" distance={24} delay={0.12}>
            <div className="space-y-2.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {isArabic
                  ? "يبدو إنك وصلت لصفحة مش موجودة"
                  : "Looks like this page doesn't exist"}
              </h1>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-lg mx-auto leading-relaxed">
                {isArabic
                  ? "الرابط ده ممكن يكون اتغير أو اتحذف، لكن تقدر ترجع للصفحة الرئيسية أو تستكشف صفحات QR Code والخدمات."
                  : "The link may have moved or been removed. Head back to the homepage or jump straight to our QR Code page and contact section."}
              </p>
            </div>
          </SideReveal>

          {/* Primary Actions */}
          <PopReveal delay={0.18}>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 shadow-lg shadow-indigo-600/25 transition-all"
              >
                <Home className="w-4 h-4 shrink-0" />
                <span>{isArabic ? "العودة للرئيسية" : "Back to Homepage"}</span>
              </Link>

              <Link
                href="/qr-code"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold border border-zinc-300 dark:border-white/15 bg-white/60 dark:bg-zinc-950/50 hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all"
              >
                <QrCode className="w-4 h-4 text-indigo-600 dark:text-cyan-300 shrink-0" />
                <span>{isArabic ? "صفحة QR Code" : "QR Code Directory"}</span>
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:text-indigo-600 dark:hover:text-cyan-300 transition-colors"
              >
                <span>{isArabic ? "تواصل معنا" : "Contact Us"}</span>
                <ArrowLeft
                  className={`w-4 h-4 shrink-0 ${isArabic ? "" : "rotate-180"}`}
                />
              </Link>
            </div>
          </PopReveal>
        </div>
      </div>
    </main>
  );
}
