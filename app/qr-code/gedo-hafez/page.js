"use client";

import React, { useState } from "react";
import { Cairo } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import {
  ArrowUpLeft,
  ArrowRight,
  Image as ImageIcon,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

function FacebookBadgeIcon() {
  return (
    <span className="w-12 h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(24,119,242,0.35)]">
      <FaFacebookF className="w-5 h-5" />
    </span>
  );
}

function InstagramBadgeIcon() {
  return (
    <span className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(221,42,123,0.35)]">
      <FaInstagram className="w-6 h-6" />
    </span>
  );
}

function TikTokBadgeIcon() {
  return (
    <span className="w-12 h-12 rounded-2xl bg-[#111111] text-white flex items-center justify-center shrink-0 shadow-[0_6px_14px_rgba(17,17,17,0.35)]">
      <FaTiktok className="w-5 h-5" />
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.085 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function GedoHafezPage() {
  const [showMenu, setShowMenu] = useState(false);
  const [showBg, setShowBg] = useState(true);
  const [showHero, setShowHero] = useState(true);
  const [zoomImg, setZoomImg] = useState(null);

  const socials = [
    {
      title: "Facebook",
      subtitle: "تابعنا على فيسبوك",
      url: "https://www.facebook.com/share/18qT4Jb51y/?mibextid=wwXIfr",
      icon: <FacebookBadgeIcon />,
      accentRing: "hover:border-[#1877F2]/50",
    },
    {
      title: "Instagram",
      subtitle: "شوف أحدث صورنا",
      url: "https://www.instagram.com/gedo__hafez?lqvp=OGlxZjM0dXJxb2Vm&utm_source=qr",
      icon: <InstagramBadgeIcon />,
      accentRing: "hover:border-[#DD2A7B]/50",
    },
    {
      title: "TikTok",
      subtitle: "شوف فيديوهاتنا الجديدة",
      url: "https://www.tiktok.com/@gedo__hafez?_r=1&_t=ZS-9BsE4txJv41",
      icon: <TikTokBadgeIcon />,
      accentRing: "hover:border-stone-900/40",
    },
  ];

  const menuImages = [
    { src: "/brands/gedo-hafez/menu.png", alt: "منيو سندوتش جدو حافظ" },
  ];

  return (
    <div
      dir="rtl"
      className={`${cairo.className} relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-8 text-[#1E1B18] overflow-hidden select-none`}
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #FDE047 0%, #FACC15 52%, #D97706 100%)",
      }}
    >
      {/* خلفية bg.png */}
      {showBg && (
        <img
          src="/brands/gedo-hafez/bg.png"
          alt=""
          aria-hidden="true"
          onError={() => setShowBg(false)}
          className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center z-0 opacity-75"
        />
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(254, 240, 138, 0.34) 0%, rgba(153, 27, 27, 0.16) 100%)",
        }}
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md flex flex-col items-center space-y-5"
      >
        {/* 1. الاسم مكتوب فوق بستايل مودرن */}
        <motion.div
          variants={itemVariants}
          className="relative flex flex-col items-center text-center pt-2"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs font-bold shadow-[0_6px_16px_rgba(185,28,28,0.3)] mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>المطعم يدعم الجودة وسلامة الغذاء</span>
          </span>

          <span className="inline-flex items-center gap-1 text-sm font-extrabold text-[#1E3A8A] bg-[#FEF9E7]/95 backdrop-blur-sm px-4 py-1 rounded-full border border-[#B91C1C]/35 shadow-sm mb-1.5 tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-[#B91C1C]" />
            <span>سندوتش</span>
          </span>

          <h1
            className="text-5xl sm:text-[3.4rem] font-black tracking-tight leading-[1.08] bg-gradient-to-b from-[#DC2626] via-[#B91C1C] to-[#7F1D1D] bg-clip-text text-transparent"
            style={{
              filter: "drop-shadow(0 3px 0 rgba(254, 249, 231, 0.95))",
            }}
          >
            جدو حافظ
          </h1>
        </motion.div>

        <AnimatePresence mode="wait">
          {!showMenu ? (
            <motion.div
              key="home-view"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              className="w-full flex flex-col items-center space-y-5"
            >
              {/* 2. الصورة تحت الاسم من غير برواز */}
              {showHero && (
                <motion.div
                  variants={itemVariants}
                  className="w-full flex items-center justify-center my-1"
                >
                  <motion.img
                    src="/brands/gedo-hafez/logo1.png"
                    alt="سندوتش جدو حافظ"
                    onError={() => setShowHero(false)}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-200 h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]"
                  />
                </motion.div>
              )}

              {/* 3. اللينكات العصرية + زر صور المنيو */}
              <motion.div
                variants={itemVariants}
                className="w-full flex flex-col space-y-3.5 pt-1"
              >
                {socials.map((item, idx) => (
                  <motion.a
                    key={idx}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    dir="ltr"
                    whileHover={{ scale: 1.018, y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 420, damping: 26 }}
                    className={`group w-full min-h-[76px] px-4 py-2.5 rounded-[1.65rem] bg-[#FEF9E7]/95 backdrop-blur-md text-[#1A1615] border border-white/80 ${item.accentRing} flex items-center justify-between shadow-[0_12px_26px_rgba(127,29,29,0.22)] hover:bg-white transition-colors`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-2">
                        {item.icon}
                      </div>

                      <span className="h-10 w-px bg-stone-900/15 shrink-0" />

                      <div className="flex flex-col text-left min-w-0">
                        <span className="text-xl sm:text-2xl font-black leading-tight tracking-tight text-[#1E3A8A] group-hover:text-[#1D4ED8] transition-colors">
                          {item.title}
                        </span>
                        <span
                          dir="rtl"
                          className="text-xs sm:text-sm font-bold text-[#7F1D1D] leading-snug transition-transform duration-200 group-hover:-translate-x-0.5"
                        >
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <span className="w-10 h-10 rounded-2xl bg-[#B91C1C] text-[#FEF9E7] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#991B1B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
                      <ArrowUpLeft className="w-5 h-5 stroke-[2.5]" />
                    </span>
                  </motion.a>
                ))}

                <motion.button
                  type="button"
                  onClick={() => setShowMenu(true)}
                  whileHover={{ scale: 1.018, y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 420, damping: 26 }}
                  className="group w-full py-4 px-5 rounded-[1.65rem] bg-gradient-to-r from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] text-[#FEF9E7] border border-[#FEF9E7]/85 font-extrabold text-base flex items-center justify-center gap-2.5 shadow-[0_14px_28px_rgba(127,29,29,0.35)] hover:brightness-105 cursor-pointer"
                >
                  <ImageIcon className="w-5 h-5 text-[#FACC15] group-hover:scale-110 transition-transform duration-200" />
                  <span>صور المنيو</span>
                </motion.button>
              </motion.div>
            </motion.div>
          ) : (
            /* عرض صور المنيو */
            <motion.div
              key="menu-view"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="w-full space-y-4 pt-2"
            >
              <button
                type="button"
                onClick={() => setShowMenu(false)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs sm:text-sm font-extrabold shadow hover:bg-[#991B1B] transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>رجوع</span>
              </button>

              <div className="space-y-4">
                {menuImages.map((img, i) => (
                  <motion.button
                    key={i}
                    type="button"
                    onClick={() => setZoomImg(img.src)}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full block rounded-3xl overflow-hidden bg-[#FEF9E7]/95 backdrop-blur-md p-2 border border-white/80 shadow-xl cursor-pointer"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto rounded-2xl object-cover"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* الفوتر السفلي */}
      <footer className="relative z-10 w-full max-w-md pt-6 text-center">
        <div className="inline-block px-5 py-1.5 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs font-extrabold shadow-md">
          سندوتش جدو حافظ
        </div>
      </footer>

      {/* تكبير الصورة */}
      <AnimatePresence>
        {zoomImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomImg(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setZoomImg(null)}
              aria-label="إغلاق"
              className="absolute top-4 left-4 bg-white/15 hover:bg-white/25 text-white p-2.5 rounded-full transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.img
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              src={zoomImg}
              alt="عرض مكبر"
              className="max-h-[90vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
