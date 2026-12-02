"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  QrCode,
  ArrowUpRight,
  Layers,
  Share2,
  UtensilsCrossed,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import {
  SideReveal,
  PopReveal,
  EASE_SMOOTH,
} from "../../components/ui/MotionPrimitives";
import Navbar from "@/components/layout/Navbar";

const QR_BRAND_EXAMPLES = [
  {
    id: "gedo-hafez",
    slug: "gedo-hafez",
    href: "/qr-code/gedo-hafez",
    nameEn: "Gedo Hafez Sandwich",
    nameAr: "سندوتش جدو حافظ",
    typeEn: "Restaurant QR Hub",
    typeAr: "صفحة QR لمطعم",
    descEn:
      "Social channels (Facebook, Instagram, TikTok) plus an interactive zoomable menu view.",
    descAr:
      "روابط السوشيال (فيسبوك، إنستجرام، تيك توك) مع منيو تفاعلي قابل للتكبير.",
    featuresEn: ["3 Social Links", "Zoomable Menu", "Quality Badge"],
    featuresAr: ["3 روابط سوشيال", "منيو قابل للتكبير", "شارة جودة"],
    image: "/brands/gedo-hafez/logo1.png",
    badgeBg:
      "bg-amber-400/20 text-amber-700 dark:text-amber-300 border-amber-400/30",
    glow: "from-amber-400/20 via-yellow-500/10 to-red-600/15",
  },
  {
    id: "potato-palace",
    slug: "potato-palace",
    href: "/qr-code/potato-palace",
    nameEn: "Potato Palace",
    nameAr: "Potato Palace",
    typeEn: "Crispy & Menu QR Hub",
    typeAr: "صفحة QR ومنيو للمأكولات",
    descEn:
      "Bold brand identity with Facebook, Instagram, TikTok links, multi-page menu viewer, and @Potato.Palace26.",
    descAr:
      "هوية جريئة مع روابط فيسبوك وإنستجرام وتيك توك وعرض صور المنيو وحساب @Potato.Palace26.",
    featuresEn: ["Multi-Page Menu", "Social Links", "@Potato.Palace26"],
    featuresAr: ["منيو متعدد الصور", "روابط السوشيال", "@Potato.Palace26"],
    image: "/brands/potato-palace/hero-food.png",
    badgeBg: "bg-red-500/15 text-red-700 dark:text-red-300 border-red-500/30",
    glow: "from-red-600/20 via-amber-500/10 to-yellow-400/15",
  },
];

export default function QrCodeServicePage() {
  const { lang, isRTL, t } = useLanguage();
  const isAr = lang === "ar";

  const serviceFeatures = isAr
    ? [
        {
          icon: Share2,
          title: "روابط السوشيال والمنصات في مكان واحد",
          desc: "نجمع روابط إنستجرام وفيسبوك وتيك توك وواتساب في صفحة سريعة وواضحة بمجرد مسح الـ QR.",
        },
        {
          icon: UtensilsCrossed,
          title: "عرض المنيو أو الكتالوج بسهولة",
          desc: "إمكانية استعراض صور المنيو أو الخدمات وتكبيرها بلمسة واحدة بدون تحميل ملفات ثقيلة.",
        },
        {
          icon: Smartphone,
          title: "هوية خاصة بكل براند",
          desc: "كل براند بياخد تصميم وألوان وهوية مستقلة تناسب طابعه وتشتغل بسلاسة على الموبايل.",
        },
      ]
    : [
        {
          icon: Share2,
          title: "All Social & Brand Links in One Place",
          desc: "Bring Instagram, Facebook, TikTok, and direct channels together in a fast page opened on QR scan.",
        },
        {
          icon: UtensilsCrossed,
          title: "Effortless Menu & Catalog Viewing",
          desc: "Let customers browse menu visuals and tap to zoom smoothly on any phone screen.",
        },
        {
          icon: Smartphone,
          title: "Tailored Identity Per Brand",
          desc: "Each brand gets its own custom colors, typography, and layout built for mobile speed.",
        },
      ];

  return (
    <main className="relative min-h-screen pt-28 pb-24 lg:pt-32 lg:pb-28 overflow-hidden">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero / Service Overview */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-2xl space-y-4">
            <PopReveal>
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold glass-card text-indigo-600 dark:text-cyan-300">
                <QrCode className="w-3.5 h-3.5" />
                <span>
                  {isAr
                    ? "خدمة صفحات QR Code المخصصة من Weblo"
                    : "Weblo Custom QR Code Pages"}
                </span>
              </span>
            </PopReveal>

            <SideReveal from="start" distance={36} delay={0.08}>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-tight">
                {isAr
                  ? "صفحة QR Code متكاملة لعلامتك التجارية"
                  : "Dedicated QR Code Pages Built for Your Brand"}
              </h1>
            </SideReveal>

            <SideReveal from="start" distance={28} delay={0.14}>
              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {isAr
                  ? "لو عندك براند أو مطعم أو كافيه ومحتاج صفحة QR تجمع لينكات السوشيال والمنيو بشكل أنيق وسريع على الموبايل، بنصممهالك ونجهزهالك بالكامل مع أمثلة حية تقدر تجربها دلوقتي."
                  : "If your brand, restaurant, or cafe needs a clean mobile QR destination with social links and menu access, we design and build it for you—explore live brand examples below."}
              </p>
            </SideReveal>
          </div>

          <PopReveal delay={0.18}>
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl glass-card text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                <img
                  src="/logo3.png"
                  alt={t?.brand || "Weblo"}
                  className="h-6 w-auto object-contain select-none block"
                />
                <span>
                  {isAr
                    ? "خدمة جاهزة للتنفيذ السريع"
                    : "Fast Turnaround Service"}
                </span>
              </div>

              <Link
                href="/#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 hover:brightness-110 shadow-lg shadow-purple-600/25 transition-all"
              >
                <span>{isAr ? "اطلب صفحة QR لبراندك" : "Order a QR Page"}</span>
                <ArrowUpRight
                  className={`w-4 h-4 ${isRTL ? "-rotate-90" : ""}`}
                />
              </Link>
            </div>
          </PopReveal>
        </div>

        {/* Service Highlights - Equal Fixed Cards */}
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {serviceFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: 0.1 + idx * 0.06,
                  ease: EASE_SMOOTH,
                }}
                className="h-full"
              >
                <div className="h-full min-h-[196px] glass-card rounded-3xl p-6 flex flex-col justify-start space-y-3 border border-zinc-200/70 dark:border-white/10">
                  <div className="w-10 h-10 rounded-2xl bg-indigo-500/10 dark:bg-cyan-400/10 text-indigo-600 dark:text-cyan-300 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
                    {feat.title}
                  </h2>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Brand Examples Section - Equal Fixed Cards */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
              <Layers className="w-3.5 h-3.5" />
              <span>{isAr ? "أمثلة من البراندات" : "Live Brand Examples"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 dark:text-white">
              {isAr
                ? "براندات لها صفحات QR Code مخصصة"
                : "Brands With Custom QR Pages"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {QR_BRAND_EXAMPLES.map((brand, idx) => {
              const name = isAr ? brand.nameAr : brand.nameEn;
              const type = isAr ? brand.typeAr : brand.typeEn;
              const description = isAr ? brand.descAr : brand.descEn;
              const features = isAr ? brand.featuresAr : brand.featuresEn;

              return (
                <motion.div
                  key={brand.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.08,
                    ease: EASE_SMOOTH,
                  }}
                  className="h-full"
                >
                  <Link
                    href={brand.href}
                    className="group relative h-full min-h-[250px] sm:min-h-[228px] flex flex-col sm:flex-row items-stretch rounded-3xl glass-card border border-zinc-200/80 dark:border-white/10 hover:border-indigo-500/50 dark:hover:border-cyan-400/40 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 shadow-sm hover:shadow-xl"
                  >
                    {/* Fixed Visual Box */}
                    <div
                      className={`relative h-40 sm:h-auto sm:w-44 shrink-0 flex items-center justify-center p-5 bg-gradient-to-br ${brand.glow} border-b sm:border-b-0 sm:border-e border-zinc-200/70 dark:border-white/10`}
                    >
                      <span
                        dir="ltr"
                        className="absolute top-3 start-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-white/85 dark:bg-zinc-950/85 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-white/10"
                      >
                        <QrCode className="w-3 h-3 text-indigo-600 dark:text-cyan-400" />
                        QR
                      </span>

                      <img
                        src={brand.image}
                        alt={name}
                        loading="lazy"
                        className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-md transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Fixed Content Column */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${brand.badgeBg}`}
                          >
                            <Sparkles className="w-3 h-3" />
                            {type}
                          </span>

                          <span
                            dir="ltr"
                            className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 hidden sm:inline"
                          >
                            /{brand.slug}
                          </span>
                        </div>

                        <h3 className="text-xl font-extrabold text-zinc-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-300 transition-colors line-clamp-1">
                          {name}
                        </h3>

                        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-2 min-h-[2.5rem]">
                          {description}
                        </p>
                      </div>

                      {/* Feature Pills + Action */}
                      <div className="pt-3 mt-auto border-t border-zinc-200/60 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {features.map((item) => (
                            <span
                              key={item}
                              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-zinc-100 dark:bg-white/[0.06] text-zinc-700 dark:text-zinc-300"
                            >
                              {item}
                            </span>
                          ))}
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-indigo-600 dark:text-cyan-300 shrink-0">
                          <span>{isAr ? "فتح الصفحة" : "Open QR"}</span>
                          <ArrowUpRight
                            className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                              isRTL ? "-rotate-90" : ""
                            }`}
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
