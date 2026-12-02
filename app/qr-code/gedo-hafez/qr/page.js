"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Cairo } from "next/font/google";
import QRCode from "qrcode";
import { motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
});

export default function GedoHafezQrPage() {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [targetUrl, setTargetUrl] = useState("/gedo-hafez");
  const [showBg, setShowBg] = useState(true);

  useEffect(() => {
    let active = true;
    const fullUrl = `${window.location.origin}/gedo-hafez`;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTargetUrl(fullUrl);

    QRCode.toDataURL(fullUrl, {
      width: 600,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#7F1D1D",
        light: "#FEF9E7",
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
    link.download = "gedo-hafez-qr.png";
    link.href = qrDataUrl;
    link.click();
  };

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
        // eslint-disable-next-line @next/next/no-img-element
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
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md flex flex-col items-center space-y-5"
      >
        {/* الهوية العلوية */}
        <div className="flex flex-col items-center text-center pt-1">
          <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs font-bold shadow-[0_6px_16px_rgba(185,28,28,0.3)] mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FACC15]" />
            <span>المطعم يدعم الجودة وسلامة الغذاء</span>
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1E3A8A] bg-[#FEF9E7]/95 px-3.5 py-0.5 rounded-full border border-[#B91C1C]/35 shadow-sm mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#B91C1C]" />
            <span>سندوتش</span>
          </span>

          <h1
            className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.08] bg-gradient-to-b from-[#DC2626] via-[#B91C1C] to-[#7F1D1D] bg-clip-text text-transparent"
            style={{
              filter: "drop-shadow(0 3px 0 rgba(254, 249, 231, 0.95))",
            }}
          >
            جدو حافظ
          </h1>
        </div>

        {/* كارت الـ QR */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="w-full rounded-[2rem] bg-[#FEF9E7]/95 backdrop-blur-md text-[#1E1B18] p-6 border border-white/85 shadow-[0_18px_40px_rgba(127,29,29,0.28)] flex flex-col items-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs font-extrabold">
            <QrCode className="w-4 h-4 text-[#FACC15]" />
            <span>كود طباعة البراند</span>
          </div>

          <div className="w-60 h-60 rounded-2xl bg-[#FEF9E7] border-2 border-[#B91C1C]/30 p-2.5 flex items-center justify-center shadow-inner">
            {qrDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={qrDataUrl}
                alt="QR Code سندوتش جدو حافظ"
                className="w-full h-full object-contain rounded-xl"
              />
            ) : (
              <span className="text-xs font-bold text-[#B91C1C]/70">
                جاري تجهيز الكود...
              </span>
            )}
          </div>

          {false && (
            <p
              dir="ltr"
              className="w-full text-center text-xs font-bold text-[#1E3A8A] bg-[#FACC15]/35 border border-[#B91C1C]/20 px-3 py-2 rounded-xl break-all"
            >
              {targetUrl}
            </p>
          )}

          <motion.button
            type="button"
            onClick={handleDownload}
            disabled={!qrDataUrl}
            whileHover={{ scale: 1.018, y: -1.5 }}
            whileTap={{ scale: 0.985 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="w-full py-3.5 px-5 rounded-[1.5rem] bg-gradient-to-r from-[#B91C1C] via-[#991B1B] to-[#7F1D1D] text-[#FEF9E7] border border-[#FEF9E7]/85 font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-md hover:brightness-105 disabled:opacity-50 cursor-pointer"
          >
            <Download className="w-5 h-5 text-[#FACC15]" />
            <span>تحميل الـ QR للطباعة (PNG)</span>
          </motion.button>

          <Link
            href="/qr-code/gedo-hafez"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#1E3A8A] hover:underline pt-1"
          >
            <span>معاينة صفحة البراند</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* الفوتر السفلي */}
      <footer className="relative z-10 w-full max-w-md pt-6 text-center">
        <div className="inline-block px-5 py-1.5 rounded-full bg-[#B91C1C] text-[#FEF9E7] text-xs font-extrabold shadow-md">
          سندوتش جدو حافظ
        </div>
      </footer>
    </div>
  );
}
