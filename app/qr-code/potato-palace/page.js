"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpLeft, ArrowRight, Image as ImageIcon, X } from "lucide-react";

function CrownIcon({ className = "w-8 h-6" }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6 34L2 10l16 11L32 5l14 16 16-11-4 24H6zm2 4h48v4H8v-4z" />
    </svg>
  );
}

function FacebookBadgeIcon() {
  return (
    <span className="w-11 h-11 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0 0 14.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
      </svg>
    </span>
  );
}

function InstagramBadgeIcon() {
  return (
    <span className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shrink-0 shadow-sm">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        className="w-6 h-6"
      >
        <rect width="18" height="18" x="3" y="3" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    </span>
  );
}

function TikTokBadgeIcon() {
  return (
    <span className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center shrink-0 shadow-sm">
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
      </svg>
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function PotatoPalacePage() {
  const [showMenu, setShowMenu] = useState(false);
  const [showHero, setShowHero] = useState(true);
  const [showBg, setShowBg] = useState(true);
  const [zoomImg, setZoomImg] = useState(null);

  const socials = [
    {
      title: "Facebook",
      subtitle: "تابعنا على فيسبوك",
      url: "https://www.facebook.com/share/1BUPD3jEPD/?mibextid=wwXIfr",
      icon: <FacebookBadgeIcon />,
    },
    {
      title: "Instagram",
      subtitle: "شوف أحدث صورنا",
      url: "https://www.instagram.com/potato.palace26?gwpx=Z3c5aWpvOGFsYzNv&utm_source=qr",
      icon: <InstagramBadgeIcon />,
    },
    {
      title: "TikTok",
      subtitle: "فيديوهات وطعم مختلف",
      url: "https://www.tiktok.com/@potato__palace?_r=1&_t=ZS-9BnAbJE5yxq",
      icon: <TikTokBadgeIcon />,
    },
  ];

  const menuImages = [
    { src: "/brands/potato-palace/menu1.webp", alt: "منيو 1" },
    { src: "/brands/potato-palace/menu2.webp", alt: "منيو 2" },
  ];

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-8 text-white overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #B80D0D 0%, #7D0606 55%, #470202 100%)",
      }}
    >
      {/* صورة الخلفية bg.png + طبقة تظليل خفيفة لوضوح النص */}
      {showBg && (
        <img
          src="/brands/potato-palace/bg.png"
          alt=""
          aria-hidden="true"
          onError={() => setShowBg(false)}
          className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center z-0 opacity-45"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(110, 6, 6, 0.52) 0%, rgba(71, 2, 2, 0.72) 100%)",
        }}
      />

      {/* إضاءة خلفية ناعمة بـ Framer Motion */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.55, 0.85, 0.55],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-yellow-400/15 blur-3xl z-0"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 w-full max-w-md flex flex-col items-center space-y-5"
      >
        {/* اللوجو العلوي */}
        <motion.div
          variants={itemVariants}
          className="relative flex flex-col items-center text-center pt-3"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: [12, 18, 12], y: [0, -2.5, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="-top-4 -left-3 absolute"
            >
              <CrownIcon className="w-8 h-6 text-[#FACC15]" />
            </motion.div>

            <h1 className="text-5xl font-black italic tracking-tight text-white leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
              potato
            </h1>
          </div>

          <span className="text-5xl font-black italic tracking-tight text-[#FACC15] leading-none -mt-1 drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
            palace
          </span>

          <div className="mt-2 px-4 py-1 rounded-full bg-[#FACC15] text-[#2B0404] text-[11px] font-black tracking-wider uppercase shadow-md">
            CRISPY • TASTY • ALWAYS
          </div>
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
              {/* صورة الأكل والفرشاة الصفراء */}
              {showHero && (
                <motion.div
                  variants={itemVariants}
                  className="relative w-full max-w-[330px] flex items-center justify-center my-1"
                >
                  <svg
                    viewBox="0 0 360 190"
                    className="w-full h-auto text-[#FACC15] opacity-90"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M25 135c55-55 155-95 295-72 18 3 26 24 8 31-112 42-198 72-286 112-22 10-42-45-17-71z"
                    />
                  </svg>

                  <motion.img
                    src="/brands/potato-palace/hero-food.png"
                    alt="Potato Palace Burger and Fries"
                    onError={() => setShowHero(false)}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3.6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative z-10 w-64 h-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)]"
                  />
                </motion.div>
              )}

              {/* شريط طعم مختلف كل مرة */}
              <motion.div
                variants={itemVariants}
                className="relative w-full max-w-[340px] flex items-center justify-center"
              >
                <div className="w-full bg-[#FAF8F2] text-[#8B0000] font-black text-xl sm:text-2xl py-2.5 px-6 text-center rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.35)] -rotate-1">
                  طعم مختلف كل مرة !
                </div>
              </motion.div>

              {/* الأزرار الثلاثة الكبسولية + زر صور المنيو */}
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
                    whileHover={{ scale: 1.015, y: -2 }}
                    whileTap={{ scale: 0.985 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className="group w-full min-h-[74px] px-4 py-2.5 rounded-full bg-[#F7EEDB] text-[#1A1615] flex items-center justify-between shadow-[0_10px_24px_rgba(0,0,0,0.35)] hover:bg-[#FFF6E0]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="transition-transform duration-200 group-hover:scale-105">
                        {item.icon}
                      </div>

                      <span className="h-10 w-[1.5px] bg-[#1A1615]/25 shrink-0" />

                      <div className="flex flex-col text-left min-w-0">
                        <span className="text-xl sm:text-2xl font-black leading-tight tracking-tight text-[#141110]">
                          {item.title}
                        </span>
                        <span
                          dir="rtl"
                          className="text-xs sm:text-sm font-bold text-[#2A2220] leading-snug"
                        >
                          {item.subtitle}
                        </span>
                      </div>
                    </div>

                    <span className="w-10 h-10 rounded-full bg-[#990909] text-white flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#7A0505] transition-colors">
                      <ArrowUpLeft className="w-5 h-5 stroke-[2.5]" />
                    </span>
                  </motion.a>
                ))}

                <motion.button
                  type="button"
                  onClick={() => setShowMenu(true)}
                  whileHover={{ scale: 1.015, y: -2 }}
                  whileTap={{ scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 420, damping: 28 }}
                  className="w-full py-3.5 px-5 rounded-full bg-[#FACC15] text-[#2B0404] font-black text-base flex items-center justify-center gap-2 shadow-[0_10px_24px_rgba(0,0,0,0.3)] hover:bg-yellow-300 cursor-pointer"
                >
                  <ImageIcon className="w-5 h-5" />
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F7EEDB] text-[#1A1615] text-xs sm:text-sm font-black shadow hover:bg-[#FACC15] transition cursor-pointer"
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
                    className="w-full block rounded-3xl overflow-hidden bg-[#F7EEDB] p-2 border-2 border-[#FACC15]/70 shadow-xl cursor-pointer"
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

        {/* كبسولة @Potato.Palace26 */}
        <motion.a
          variants={itemVariants}
          href="https://instagram.com/Potato.Palace26"
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="mt-1 px-7 py-2 rounded-full border-2 border-[#FACC15] bg-black/25 text-white font-bold text-lg tracking-wide shadow-[0_0_20px_rgba(250,204,21,0.2)] hover:bg-[#FACC15] hover:text-[#2B0404] transition-colors"
        >
          @Potato.Palace26
        </motion.a>
      </motion.div>

      {/* الفوتر السفلي */}
      <footer className="relative z-10 w-full max-w-md pt-6 text-center">
        <div className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-white/95 uppercase mb-2">
          CRISPY LOVER <span className="text-white mx-1">♥</span> POTATO PALACE
        </div>

        <div className="h-5 w-full rounded-full bg-gradient-to-r from-[#EAB308] via-[#FACC15] to-[#D97706] shadow-md opacity-95" />
      </footer>

      {/* تكبير الصورة بـ AnimatePresence */}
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
