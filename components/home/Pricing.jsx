"use client";

import { Check, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SideReveal, PopReveal, TiltCard3D } from "../ui/MotionPrimitives";

const PRICING_PLANS = [
  {
    id: "landing",
    highlighted: false,
    nameAr: "باقة الانطلاق (Landing)",
    nameEn: "Launch Plan (Landing)",
    taglineAr: "مثالية لصفحة هبوط تعريفية سريعة وواضحة",
    taglineEn: "Ideal for a fast, focused single-page landing presence",
    priceAr: "تبدأ من 2,000 ج",
    priceEn: "Starts from 2,000 EGP",
    featuresAr: [
      "من 5 إلى 15 سيكشن (صفحة واحدة)",
      "التقنيات: Next.js + Tailwind",
      "2 تعديل مجاني",
      "دعم الموبايل: متوافق تماماً",
    ],
    featuresEn: [
      "5 to 15 sections (single page)",
      "Tech Stack: Next.js + Tailwind",
      "2 free revisions",
      "Mobile Support: Fully responsive",
    ],
  },
  {
    id: "business",
    highlighted: true,
    nameAr: "باقة الأعمال (Business)",
    nameEn: "Business Plan (Business)",
    taglineAr: "الأكثر طلباً للشركات والبراندات الطموحة",
    taglineEn: "Most popular for growing businesses and brands",
    priceAr: "تبدأ من 7,000 ج (شامل الدومين والهوست)",
    priceEn: "Starts from 7,000 EGP (Domain & Hosting included)",
    featuresAr: [
      "من 5 إلى 8 صفحات",
      "التقنيات: Next.js + Framer Motion",
      "5 تعديلات مجانية",
      "دعم الموبايل: متوافق فائق الجودة",
    ],
    featuresEn: [
      "5 to 8 pages",
      "Tech Stack: Next.js + Framer Motion",
      "5 free revisions",
      "Mobile Support: High-craft responsive",
    ],
  },
  {
    id: "custom",
    highlighted: false,
    nameAr: "باقة النخبة (Custom)",
    nameEn: "Elite Plan (Custom)",
    taglineAr: "حلول متكاملة ومخصصة بالكامل حسب احتياجك",
    taglineEn: "Tailored end-to-end solutions built to your exact scope",
    priceAr: "يحدد حسب الطلب",
    priceEn: "Custom quote upon request",
    featuresAr: [
      "صفحات غير محدودة",
      "التقنيات: Full Stack Solution",
      "تعديلات مفتوحة (فترة التنفيذ)",
      "دعم الموبايل: تجربة App-like",
    ],
    featuresEn: [
      "Unlimited pages",
      "Tech Stack: Full Stack Solution",
      "Unlimited revisions (during build)",
      "Mobile Support: App-like experience",
    ],
  },
];

export default function Pricing() {
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <section
      id="pricing"
      dir={isArabic ? "rtl" : "ltr"}
      className="relative py-24 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16 space-y-3">
          <PopReveal>
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
              {t?.pricing?.badge || (isArabic ? "الأسعار والباقات" : "Pricing")}
            </span>
          </PopReveal>

          <SideReveal from="start" distance={30} delay={0.08}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              {t?.pricing?.title ||
                (isArabic
                  ? "باقات تناسب مشروعك"
                  : "Plans Built for Your Growth")}
            </h2>
          </SideReveal>

          <PopReveal delay={0.14}>
            <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
              {t?.pricing?.subtitle ||
                (isArabic
                  ? "اختيارات واضحة وشفافة من صفحة هبوط سريعة وحتى حلول Full Stack متكاملة."
                  : "Transparent tiers ranging from focused landing pages to custom full-stack builds.")}
            </p>
          </PopReveal>
        </div>

        {/* Plans Grid: 2 columns on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const name = isArabic ? plan.nameAr : plan.nameEn;
            const tagline = isArabic ? plan.taglineAr : plan.taglineEn;
            const price = isArabic ? plan.priceAr : plan.priceEn;
            const features = isArabic ? plan.featuresAr : plan.featuresEn;
            const isLastOddOnMobile =
              idx === PRICING_PLANS.length - 1 &&
              PRICING_PLANS.length % 2 === 1;

            return (
              <PopReveal
                key={plan.id}
                delay={idx * 0.1}
                className={`h-full ${isLastOddOnMobile ? "col-span-2 lg:col-span-1" : ""}`}
              >
                <TiltCard3D maxTilt={7} className="h-full">
                  <div
                    className={`rounded-2xl sm:rounded-3xl p-4 sm:p-7 lg:p-8 h-full flex flex-col justify-between transition-all ${
                      plan.highlighted
                        ? "bg-gradient-to-b from-indigo-600/15 via-purple-600/10 to-white/80 dark:to-zinc-900/80 backdrop-blur-xl border-2 border-indigo-500/50 shadow-2xl shadow-indigo-500/15"
                        : "glass-card hover:border-indigo-500/35"
                    }`}
                  >
                    <div>
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4">
                        <h3 className="text-sm sm:text-xl lg:text-2xl font-extrabold leading-snug">
                          {name}
                        </h3>
                        {plan.highlighted && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold bg-gradient-to-r from-indigo-600 to-purple-600 text-white shrink-0 w-fit">
                            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            <span>
                              {t?.pricing?.popular ||
                                (isArabic ? "الأكثر طلباً" : "Most Popular")}
                            </span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 mb-4 sm:mb-6 sm:min-h-[2.5rem] leading-relaxed">
                        {tagline}
                      </p>

                      <div className="text-sm sm:text-xl lg:text-2xl font-black text-gradient mb-4 sm:mb-7 leading-snug">
                        {price}
                      </div>

                      <ul className="space-y-2.5 sm:space-y-3.5 mb-5 sm:mb-8">
                        {features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-200 leading-snug"
                          >
                            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-indigo-500/15 text-indigo-600 dark:text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#contact"
                      className={`w-full py-2.5 sm:py-3.5 px-3.5 sm:px-5 rounded-xl sm:rounded-2xl text-center text-xs sm:text-sm font-bold transition-all block mt-auto ${
                        plan.highlighted
                          ? "text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:brightness-110 shadow-lg shadow-indigo-600/25"
                          : "border border-zinc-300 dark:border-white/15 hover:border-indigo-500/50 hover:bg-indigo-500/5"
                      }`}
                    >
                      {t?.pricing?.cta ||
                        (isArabic ? "اطلب الباقة" : "Choose Plan")}
                    </a>
                  </div>
                </TiltCard3D>
              </PopReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
