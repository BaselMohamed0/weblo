"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle, QrCode } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SideReveal, PopReveal, FloatingLayer } from "../ui/MotionPrimitives";

const WHATSAPP_NUMBER = "201125444450";

export default function Contact() {
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";

  const qrOptionLabel = isArabic ? "صفحة QR Code" : "QR Code Page";
  const baseOptions = t.contact.typeOptions || [];
  const hasQrOption = baseOptions.some((opt) =>
    opt.toLowerCase().includes("qr"),
  );
  const typeOptions = hasQrOption
    ? baseOptions
    : [...baseOptions, qrOptionLabel];

  const [selectedType, setSelectedType] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    brandName: "",
    qrLinks: "",
    message: "",
  });

  const selectedLabel = typeOptions[selectedType] || "";
  const isQrSelected = selectedLabel.toLowerCase().includes("qr");

  const buildWhatsappUrl = () => {
    const lines = isArabic
      ? [
          "مرحباً Weblo، لدي طلب مشروع جديد:",
          `• الاسم: ${formData.name}`,
          `• وسيلة التواصل: ${formData.contact}`,
          `• نوع الطلب: ${selectedLabel}`,
          ...(isQrSelected && formData.brandName.trim()
            ? [`• اسم البراند: ${formData.brandName.trim()}`]
            : []),
          ...(isQrSelected && formData.qrLinks.trim()
            ? [`• روابط السوشيال / المنيو: ${formData.qrLinks.trim()}`]
            : []),
          `• تفاصيل الطلب: ${formData.message}`,
        ]
      : [
          "Hello Weblo, I have a new project request:",
          `• Name: ${formData.name}`,
          `• Contact: ${formData.contact}`,
          `• Service Type: ${selectedLabel}`,
          ...(isQrSelected && formData.brandName.trim()
            ? [`• Brand Name: ${formData.brandName.trim()}`]
            : []),
          ...(isQrSelected && formData.qrLinks.trim()
            ? [`• Social / Menu Links: ${formData.qrLinks.trim()}`]
            : []),
          `• Project Details: ${formData.message}`,
        ];

    const encodedText = encodeURIComponent(lines.join("\n"));
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappUrl = buildWhatsappUrl();
    setLastWhatsappUrl(whatsappUrl);
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-24 lg:py-28 overflow-hidden"
    >
      <FloatingLayer
        amplitude={10}
        rotateDeg={5}
        duration={6}
        className="hidden lg:block absolute bottom-16 start-10 w-20 h-20 rounded-full bg-gradient-to-tr from-purple-500/15 to-cyan-400/15 blur-sm"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-8 lg:p-12 border-indigo-500/20">
          <div className="max-w-2xl mb-6 sm:mb-9 space-y-2 sm:space-y-3">
            <PopReveal>
              <span className="inline-block px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
                {t.contact.badge}
              </span>
            </PopReveal>

            <SideReveal from="start" distance={34} delay={0.08}>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-snug">
                {t.contact.title}
              </h2>
            </SideReveal>

            <SideReveal from="start" distance={26} delay={0.14}>
              <p className="text-xs sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </SideReveal>
          </div>

          {submitted ? (
            <PopReveal>
              <div className="rounded-xl sm:rounded-2xl p-4 sm:p-8 bg-emerald-500/10 border border-emerald-500/30 space-y-3.5 sm:space-y-4">
                <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                  <h3 className="text-lg sm:text-xl font-bold">
                    {t.contact.sentTitle}
                  </h3>
                </div>
                <p className="text-xs sm:text-base text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {t.contact.sentDesc}
                </p>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                  <a
                    href={lastWhatsappUrl || `https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>{t.contact.whatsappCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        contact: "",
                        brandName: "",
                        qrLinks: "",
                        message: "",
                      });
                    }}
                    className="px-4 py-3 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-zinc-300 dark:border-white/15 hover:bg-white/40 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    {t.nav.cta}
                  </button>
                </div>
              </div>
            </PopReveal>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5">
                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5 sm:mb-2">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder={t.contact.namePlaceholder}
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-base sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-1.5 sm:mb-2">
                    {t.contact.contactLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) =>
                      setFormData({ ...formData, contact: e.target.value })
                    }
                    placeholder={t.contact.contactPlaceholder}
                    className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-base sm:text-sm"
                  />
                </div>
              </div>

              {/* Project Type Selector */}
              <div>
                <label className="block text-xs sm:text-sm font-bold mb-2 sm:mb-2.5">
                  {t.contact.typeLabel}
                </label>
                <div className="flex flex-wrap gap-2 sm:gap-2.5">
                  {typeOptions.map((option, idx) => {
                    const active = selectedType === idx;
                    const isQr = option.toLowerCase().includes("qr");
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedType(idx)}
                        className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-md shadow-indigo-600/20"
                            : "bg-white/60 dark:bg-zinc-950/50 border-zinc-200 dark:border-white/10 hover:border-indigo-500/40"
                        }`}
                      >
                        {isQr && <QrCode className="w-3.5 h-3.5 shrink-0" />}
                        <span>{option}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Extra QR Code Brand Fields when QR Code is selected */}
              {isQrSelected && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-5 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl bg-indigo-500/[0.06] dark:bg-cyan-400/[0.05] border border-indigo-500/20 dark:border-cyan-400/20">
                  <div>
                    <label className="block text-xs sm:text-sm font-bold mb-1.5 sm:mb-2">
                      {isArabic ? "اسم البراند / المطعم" : "Brand / Store Name"}
                    </label>
                    <input
                      type="text"
                      required={isQrSelected}
                      value={formData.brandName}
                      onChange={(e) =>
                        setFormData({ ...formData, brandName: e.target.value })
                      }
                      placeholder={
                        isArabic
                          ? "مثال: سندوتش جدو حافظ"
                          : "e.g. Gedo Hafez Sandwich"
                      }
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-base sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs sm:text-sm font-bold mb-1.5 sm:mb-2">
                      {isArabic
                        ? "روابط السوشيال أو المنيو (اختياري)"
                        : "Social or Menu Links (Optional)"}
                    </label>
                    <input
                      type="text"
                      value={formData.qrLinks}
                      onChange={(e) =>
                        setFormData({ ...formData, qrLinks: e.target.value })
                      }
                      placeholder={
                        isArabic
                          ? "إنستجرام، فيسبوك، تيك توك، أو منيو..."
                          : "Instagram, Facebook, TikTok, or Menu..."
                      }
                      className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/90 dark:bg-zinc-950/80 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-base sm:text-sm"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs sm:text-sm font-bold mb-1.5 sm:mb-2">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder={t.contact.messagePlaceholder}
                  className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl sm:rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-base sm:text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl sm:rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-indigo-600 to-indigo-600 hover:brightness-110 shadow-xl shadow-indigo-600/25 transition-all cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>
                  {isArabic
                    ? "إرسال الطلب عبر واتساب"
                    : t.contact.submit || "Send via WhatsApp"}
                </span>
                <Send className="w-4 h-4 shrink-0" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
