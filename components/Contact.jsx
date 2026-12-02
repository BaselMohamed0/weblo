"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { SideReveal, PopReveal, FloatingLayer } from "./MotionPrimitives";

export default function Contact() {
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-28 overflow-hidden">
      <FloatingLayer
        amplitude={10}
        rotateDeg={5}
        duration={6}
        className="hidden lg:block absolute bottom-16 start-10 w-20 h-20 rounded-full bg-gradient-to-tr from-purple-500/15 to-cyan-400/15 blur-sm"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card rounded-3xl p-7 sm:p-10 lg:p-12 border-indigo-500/20">
          <div className="max-w-2xl mb-9 space-y-3">
            <PopReveal>
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-600 dark:text-cyan-300">
                {t.contact.badge}
              </span>
            </PopReveal>

            <SideReveal from="start" distance={34} delay={0.08}>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                {t.contact.title}
              </h2>
            </SideReveal>

            <SideReveal from="start" distance={26} delay={0.14}>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300">
                {t.contact.subtitle}
              </p>
            </SideReveal>
          </div>

          {submitted ? (
            <PopReveal>
              <div className="rounded-2xl p-6 sm:p-8 bg-emerald-500/10 border border-emerald-500/30 space-y-4">
                <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="text-xl font-bold">{t.contact.sentTitle}</h3>
                </div>
                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-200">
                  {t.contact.sentDesc}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="https://wa.me/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.contact.whatsappCta}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", contact: "", message: "" });
                    }}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-zinc-300 dark:border-white/15 hover:bg-white/40 dark:hover:bg-white/5 transition-colors cursor-pointer"
                  >
                    {t.nav.cta}
                  </button>
                </div>
              </div>
            </PopReveal>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-2">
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
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold mb-2">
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
                    className="w-full px-4 py-3 rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-sm"
                  />
                </div>
              </div>

              {/* Project Type Selector */}
              <div>
                <label className="block text-xs sm:text-sm font-bold mb-2.5">
                  {t.contact.typeLabel}
                </label>
                <div className="flex flex-wrap gap-2.5">
                  {t.contact.typeOptions.map((option, idx) => {
                    const active = selectedType === idx;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setSelectedType(idx)}
                        className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-transparent shadow-md shadow-indigo-600/20"
                            : "bg-white/60 dark:bg-zinc-950/50 border-zinc-200 dark:border-white/10 hover:border-indigo-500/40"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs sm:text-sm font-bold mb-2">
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
                  className="w-full px-4 py-3 rounded-2xl bg-white/80 dark:bg-zinc-950/70 border border-zinc-200 dark:border-white/10 focus:outline-none focus:border-indigo-500 transition-colors text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 hover:brightness-110 shadow-xl shadow-indigo-600/25 transition-all cursor-pointer"
              >
                <span>{t.contact.submit}</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
