"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Mail, Phone, MessageCircle } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { servicesData } from "@/data/services";

export function Footer() {
  const { locale } = useLanguage();

  const whatsappMsg =
    locale === "en"
      ? "Hello VÉRA Events & Experiences, I would like to discuss planning an upcoming event."
      : "مرحباً فيرا للفعاليات والتجارب، أرغب في الاستفسار حول تخطيط فعالية قادمة.";

  return (
    <footer className="bg-charcoal text-ivory border-t border-champagne/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-ivory/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-3xl font-semibold tracking-[0.22em] text-ivory">
                {t(siteConfig.brandShort, locale)}
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-champagne mt-1.5">
                {locale === "en" ? "Events & Experiences" : "للفعاليات والتجارب"}
              </span>
            </Link>

            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              {t(copy.footer.description, locale)}
            </p>

            <a
              href={buildWhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-4 py-2.5 border border-champagne/40 text-champagne-light text-xs uppercase tracking-[0.14em] hover:bg-champagne hover:text-charcoal transition-all duration-300"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t(copy.cta.whatsappBtn, locale)}</span>
            </a>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-champagne font-semibold">
              {t(copy.footer.navigationTitle, locale)}
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              <li>
                <Link href="/" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.home, locale)}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.about, locale)}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.services, locale)}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.events, locale)}
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.howWeWork, locale)}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-champagne-light transition-colors">
                  {t(copy.nav.contact, locale)}
                </Link>
              </li>
            </ul>
          </div>

          {/* Signature Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-champagne font-semibold">
              {t(copy.footer.servicesTitle, locale)}
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/75">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/contact?service=${service.id}`}
                    className="hover:text-champagne-light transition-colors"
                  >
                    {t(service.title, locale)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Ateliers Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs uppercase tracking-[0.2em] text-champagne font-semibold">
              {t(copy.footer.contactTitle, locale)}
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              {siteConfig.studios.map((studio) => (
                <li key={studio.city.en} className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                  <div>
                    <p className="text-ivory font-medium">
                      {t(studio.city, locale)}
                    </p>
                    <p className="text-xs text-ivory/60">
                      {t(studio.address, locale)}
                    </p>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-2.5 pt-2">
                <Mail className="w-4 h-4 text-champagne shrink-0" />
                <span className="text-xs">{siteConfig.demoEmail}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-champagne shrink-0" />
                <span className="text-xs" dir="ltr">
                  {siteConfig.demoPhone}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Demo Disclaimer & Copyright */}
        <div className="pt-8 space-y-3 text-center sm:text-start sm:flex sm:items-center sm:justify-between gap-6">
          <p className="text-xs text-champagne-light/85 max-w-2xl">
            {t(copy.footer.demoDisclaimer, locale)}
          </p>
          <p className="text-xs text-ivory/50 shrink-0">
            © {new Date().getFullYear()} {t(copy.footer.rights, locale)}
          </p>
        </div>
      </div>
    </footer>
  );
}
