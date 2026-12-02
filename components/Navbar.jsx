"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Globe, Menu, X, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "./Providers";

export default function Navbar() {
  const { lang, toggleLanguage, t, isRTL } = useLanguage();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentTheme = mounted ? resolvedTheme || theme || "dark" : "dark";
  const toggleTheme = () =>
    setTheme(currentTheme === "dark" ? "light" : "dark");

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#work", label: t.nav.work },
    { href: "#process", label: t.nav.process || t.nav.about },
    { href: "#pricing", label: t.nav.pricing },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transform-gpu transition-[background-color,padding] duration-150 ease-out backdrop-blur-md ${
        scrolled
          ? "py-3 bg-white/85 dark:bg-[#060712]/85 border-b border-zinc-200/80 dark:border-white/10 shadow-lg shadow-black/5"
          : "py-4 bg-gradient-to-b from-white/75 via-white/30 to-transparent dark:from-[#060712]/85 dark:via-[#060712]/35 dark:to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Frameless Brand Logo from /public/logo2.png */}
        <a
          href="#"
          className="group flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold tracking-tight shrink-0"
        >
          <img
            src="/logo3.png"
            alt={t.brand || "Weblo"}
            className="h-8 sm:h-9 w-auto object-contain select-none block group-hover:scale-105 transition-transform duration-150"
          />
          <span className="lowercase text-zinc-900 dark:text-white">
            {t.brand}
            <span className="text-gradient">.</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-700 dark:text-zinc-200">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors after:content-[''] after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:scale-x-0 hover:after:scale-x-100 after:bg-gradient-to-r after:from-cyan-400 after:via-indigo-500 after:to-fuchsia-500 after:transition-transform after:duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions: Language + Theme + CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label="Switch language"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-zinc-200/90 dark:border-white/10 bg-white/75 dark:bg-zinc-900/75 hover:border-cyan-400/50 backdrop-blur-md transition-all cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-cyan-500 dark:text-cyan-400" />
            <span>{lang === "en" ? "العربية" : "EN"}</span>
          </button>

          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-xl border border-zinc-200/90 dark:border-white/10 bg-white/75 dark:bg-zinc-900/75 hover:border-cyan-400/50 text-zinc-700 dark:text-zinc-200 backdrop-blur-md transition-all cursor-pointer"
            >
              {currentTheme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          )}

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 hover:brightness-110 shadow-lg shadow-purple-600/25 transition-all"
          >
            <span>{t.nav.cta}</span>
            <ArrowRight
              className={`w-3.5 h-3.5 ${isRTL ? "rotate-180" : ""}`}
            />
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            className="px-2.5 py-1.5 rounded-lg text-xs font-bold border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>

          {mounted && (
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80"
            >
              {currentTheme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-indigo-600" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-zinc-900/80"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-[#060712]/95 backdrop-blur-xl border-b border-zinc-200 dark:border-white/10"
          >
            <div className="px-4 py-5 flex flex-col gap-3">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-base font-medium text-zinc-700 dark:text-zinc-200 hover:text-cyan-500 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 py-3 px-4 rounded-xl text-center font-bold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-fuchsia-600 shadow-lg shadow-purple-600/25"
              >
                {t.nav.cta}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
