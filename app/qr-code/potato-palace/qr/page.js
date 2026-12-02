"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import { motion } from "framer-motion";
import { Download, ExternalLink, QrCode } from "lucide-react";

function CrownIcon({ className = "w-7 h-5" }) {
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

export default function PotatoPalaceQrPage() {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("/potato-palace");
  const [showBg, setShowBg] = useState(true);

  useEffect(() => {
    let active = true;
    const fullUrl = `${window.location.origin}/potato-palace`;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTargetUrl(fullUrl);

    QRCode.toDataURL(fullUrl, {
      width: 600,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#2B0404",
        light: "#FAF8F2",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch((err) => console.error(err));

    return () => {
      active = false;
    };
  }, []);

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.download = "potato-palace-qr.png";
    link.href = qrDataUrl;
    link.click();
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 py-8 text-white overflow-hidden select-none"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #B80D0D 0%, #7D0606 55%, #470202 100%)",
      }}
    >
      {/* صورة الخلفية bg.png + طبقة تظليل لوضوح الكارت */}
      {showBg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/brands/potato-palace/bg.png"
          alt=""
          aria-hidden="true"
          onError={() => setShowBg(false)}
          className="pointer-events-none fixed inset-0 w-full h-full object-cover object-center z-0 opacity-40"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(110, 6, 6, 0.58) 0%, rgba(71, 2, 2, 0.78) 100%)",
        }}
      />

      {/* إضاءة خلفية ناعمة */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-yellow-400/15 blur-3xl z-0"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md flex flex-col items-center space-y-5"
      >
        {/* اللوجو العلوي */}
        <div className="relative flex flex-col items-center text-center pt-2">
          <div className="relative inline-block">
            <motion.div
              animate={{ rotate: [12, 18, 12], y: [0, -2, 0] }}
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="-top-4 -left-3 absolute"
            >
              <CrownIcon className="w-7 h-5 text-[#FACC15]" />
            </motion.div>

            <h1 className="text-4xl font-black italic tracking-tight text-white leading-none drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]">
              potato
            </h1>
          </div>

          <span className="text-4xl font-black italic tracking-tight text-[#FACC15] leading-none -mt-1 drop-shadow-[0_4px_14px_rgba(0,0,0,0.5)]">
            palace
          </span>

          <div className="mt-2 px-3.5 py-1 rounded-full bg-[#FACC15] text-[#2B0404] text-[11px] font-black tracking-wider uppercase shadow-md">
            QR STUDIO • CRISPY LOVER
          </div>
        </div>

        {/* كارت الـ QR بالستايل الكريمي والذهبي */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[2rem] bg-[#FAF8F2] text-[#2B0404] p-6 border-2 border-[#FACC15] shadow-[0_18px_45px_rgba(0,0,0,0.5)] flex flex-col items-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#8B0000] text-[#FACC15] text-xs font-black">
            <QrCode className="w-4 h-4" />
            <span>كود طباعة البراند</span>
          </div>

          <div className="w-60 h-60 rounded-2xl bg-[#FAF8F2] border-2 border-[#8B0000]/25 p-2.5 flex items-center justify-center shadow-inner">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt="QR Code Potato Palace"
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <span className="text-xs font-bold text-[#8B0000]/70">
                جاري تجهيز الكود...
              </span>
            )}
          </div>

          {false && (
            <p
              dir="ltr"
              className="w-full text-center text-xs font-bold text-[#6E0707] bg-[#8B0000]/10 px-3 py-2 rounded-xl break-all"
            >
              {targetUrl}
            </p>
          )}

          <motion.button
            type="button"
            onClick={handleDownload}
            disabled={!qrDataUrl}
            whileHover={{ scale: 1.015, y: -1 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
            className="w-full py-3.5 px-5 rounded-full bg-[#FACC15] text-[#2B0404] font-black text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:bg-yellow-300 disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Download className="w-5 h-5" />
            <span>تحميل الـ QR للطباعة (PNG)</span>
          </motion.button>

          <Link
            href="/qr-code/potato-palace"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B0000] hover:underline pt-1"
          >
            <span>معاينة صفحة البراند</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* الفوتر السفلي بنفس لمسة البراند */}
      <footer className="relative z-10 w-full max-w-md pt-6 text-center">
        <div className="text-[11px] sm:text-xs font-extrabold tracking-[0.22em] text-white/95 uppercase mb-2">
          CRISPY LOVER <span className="text-white mx-1">♥</span> POTATO PALACE
        </div>
        <div className="h-4 w-full rounded-full bg-gradient-to-r from-[#EAB308] via-[#FACC15] to-[#D97706] shadow-md opacity-95" />
      </footer>
    </div>
  );
}
