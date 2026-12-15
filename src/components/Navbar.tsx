"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Globe, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { siteConfig } from "@/config/site";

export function Navbar() {
  const { locale, setLocale } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: "/", label: copy.nav.home },
    { href: "/about", label: copy.nav.about },
    { href: "/services", label: copy.nav.services },
    { href: "/events", label: copy.nav.events },
    { href: "/how-we-work", label: copy.nav.howWeWork },
    { href: "/contact", label: copy.nav.contact },
  ];

  const transparentMode = isHome && !scrolled && !mobileOpen;

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-500">
      {/* Subtle Demo Showcase Strip */}
      <div className="bg-charcoal text-ivory/80 text-[11px] sm:text-xs py-1.5 px-4 text-center border-b border-champagne/20">
        <span className="inline-flex items-center justify-center gap-1.5">
          <Sparkles className="w-3 h-3 text-champagne shrink-0" />
          <span>{t(copy.demoBanner, locale)}</span>
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-500 ${
          transparentMode
            ? "bg-gradient-to-b from-charcoal/75 via-charcoal/35 to-transparent text-ivory"
            : "bg-ivory/95 backdrop-blur-md text-charcoal border-b border-ivory-border shadow-[0_4px_24px_rgba(20,19,18,0.06)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between gap-4">
            {/* Brand Wordmark */}
            <Link
              href="/"
              className="group flex flex-col leading-none focus:outline-none"
            >
              <span
                className={`font-serif text-2xl sm:text-[28px] font-semibold tracking-[0.22em] transition-colors ${
                  transparentMode ? "text-ivory" : "text-charcoal"
                }`}
              >
                {t(siteConfig.brandShort, locale)}
              </span>
              <span
                className={`text-[9px] sm:text-[10px] uppercase tracking-[0.26em] mt-1 transition-colors ${
                  transparentMode ? "text-champagne-light" : "text-champagne-dark"
                }`}
              >
                {locale === "en" ? "Events & Experiences" : "للفعاليات والتجارب"}
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav
              aria-label="Main navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-[13px] font-medium tracking-[0.06em] uppercase py-1 transition-colors ${
                      active
                        ? transparentMode
                          ? "text-champagne-light"
                          : "text-burgundy"
                        : transparentMode
                          ? "text-ivory/90 hover:text-champagne-light"
                          : "text-charcoal/80 hover:text-burgundy"
                    }`}
                  >
                    {t(item.label, locale)}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className={`absolute bottom-0 inset-x-0 h-[1.5px] ${
                          transparentMode ? "bg-champagne-light" : "bg-burgundy"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions: Language Switcher + CTA */}
            <div className="hidden lg:flex items-center gap-3">
              {/* Visible EN / العربية Switcher */}
              <div
                role="group"
                aria-label="Language switcher"
                className={`inline-flex items-center rounded-full p-1 border text-xs font-medium transition-colors ${
                  transparentMode
                    ? "border-ivory/30 bg-charcoal/30 text-ivory"
                    : "border-ivory-border bg-ivory-warm/70 text-charcoal"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    locale === "en"
                      ? "bg-champagne text-charcoal font-semibold shadow-xs"
                      : "opacity-75 hover:opacity-100"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("ar")}
                  className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                    locale === "ar"
                      ? "bg-champagne text-charcoal font-semibold shadow-xs"
                      : "opacity-75 hover:opacity-100"
                  }`}
                >
                  العربية
                </button>
              </div>

              <Link
                href="/contact"
                className={`px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-medium transition-all duration-300 border ${
                  transparentMode
                    ? "bg-champagne text-charcoal border-champagne hover:bg-champagne-light"
                    : "bg-burgundy text-ivory border-burgundy hover:bg-burgundy-deep"
                }`}
              >
                {t(copy.nav.planEvent, locale)}
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setLocale(locale === "en" ? "ar" : "en")}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border cursor-pointer ${
                  transparentMode
                    ? "border-ivory/35 text-ivory bg-charcoal/40"
                    : "border-ivory-border text-charcoal bg-ivory-warm"
                }`}
                aria-label="Switch language"
              >
                <Globe className="w-3.5 h-3.5 text-champagne" />
                <span>{locale === "en" ? "العربية" : "EN"}</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                className={`p-2 rounded-md cursor-pointer ${
                  transparentMode ? "text-ivory" : "text-charcoal"
                }`}
                aria-label={
                  mobileOpen
                    ? t(copy.nav.closeMenu, locale)
                    : t(copy.nav.openMenu, locale)
                }
              >
                {mobileOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28 }}
            className="lg:hidden bg-ivory border-b border-ivory-border shadow-xl"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-base font-medium py-2 border-b border-ivory-border/60 transition-colors ${
                      active ? "text-burgundy font-semibold" : "text-charcoal"
                    }`}
                  >
                    {t(item.label, locale)}
                  </Link>
                );
              })}

              <div className="pt-2 flex flex-col gap-3">
                <Link
                  href="/contact"
                  className="w-full text-center py-3 bg-burgundy text-ivory text-sm font-medium uppercase tracking-[0.12em] hover:bg-burgundy-deep transition-colors"
                >
                  {t(copy.nav.planEvent, locale)}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
