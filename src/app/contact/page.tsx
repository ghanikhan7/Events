"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MessageCircle,
  MapPin,
  Mail,
  Phone,
  CheckCircle2,
  Send,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { useLanguage } from "@/i18n/LanguageContext";
import { copy, t } from "@/i18n/translations";
import { servicesData } from "@/data/services";
import { siteConfig, buildWhatsAppUrl } from "@/config/site";
import { Reveal } from "@/components/Reveal";

interface FormState {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  location: string;
  guestCount: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  location: "",
  guestCount: "",
  message: "",
};

function ContactFormContent() {
  const { locale } = useLanguage();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (serviceParam && servicesData.some((s) => s.id === serviceParam)) {
      setForm((prev) => ({ ...prev, eventType: serviceParam }));
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = t(copy.contact.validation.nameRequired, locale);
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d]/g, "").length < 7) {
      next.phone = t(copy.contact.validation.phoneRequired, locale);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = t(copy.contact.validation.emailInvalid, locale);
    }
    if (!form.eventType) {
      next.eventType = t(copy.contact.validation.eventTypeRequired, locale);
    }
    if (!form.eventDate) {
      next.eventDate = t(copy.contact.validation.dateRequired, locale);
    }
    if (!form.location.trim()) {
      next.location = t(copy.contact.validation.locationRequired, locale);
    }
    const guestsNum = Number(form.guestCount);
    if (!form.guestCount || Number.isNaN(guestsNum) || guestsNum < 10) {
      next.guestCount = t(copy.contact.validation.guestCountInvalid, locale);
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = t(copy.contact.validation.messageRequired, locale);
    }
    return next;
  };

  const buildFormWhatsAppMessage = () => {
    const selectedService = servicesData.find((s) => s.id === form.eventType);
    const serviceName = selectedService
      ? t(selectedService.title, locale)
      : form.eventType || "-";

    if (locale === "ar") {
      return [
        "مرحباً فيرا للفعاليات والتجارب، أرغب في الاستفسار عن فعالية:",
        `الاسم: ${form.name || "-"}`,
        `الهاتف: ${form.phone || "-"}`,
        `البريد: ${form.email || "-"}`,
        `نوع الفعالية: ${serviceName}`,
        `التاريخ المقترح: ${form.eventDate || "-"}`,
        `الوجهة / المدينة: ${form.location || "-"}`,
        `العدد التقديري للضيوف: ${form.guestCount || "-"}`,
        `التفاصيل: ${form.message || "-"}`,
      ].join("\n");
    }

    return [
      "Hello VÉRA Events & Experiences, I would like to submit an event enquiry:",
      `Name: ${form.name || "-"}`,
      `Phone: ${form.phone || "-"}`,
      `Email: ${form.email || "-"}`,
      `Event Type: ${serviceName}`,
      `Preferred Date: ${form.eventDate || "-"}`,
      `Location: ${form.location || "-"}`,
      `Estimated Guests: ${form.guestCount || "-"}`,
      `Vision / Message: ${form.message || "-"}`,
    ].join("\n");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const directWhatsAppText =
    locale === "en"
      ? "Hello VÉRA Events & Experiences, I would like to arrange a private event consultation."
      : "مرحباً فيرا للفعاليات والتجارب، أرغب في ترتيب استشارة خاصة لفعاليتي.";

  const inputBase =
    "w-full px-4 py-3 bg-ivory border text-sm text-charcoal placeholder:text-charcoal-muted/55 focus:outline-none focus:border-champagne transition-colors";

  return (
    <div className="pt-28 bg-ivory">
      {/* Header */}
      <section className="py-16 sm:py-24 bg-charcoal text-ivory border-b border-champagne/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs uppercase tracking-[0.26em] text-champagne font-semibold">
              {t(copy.contact.eyebrow, locale)}
            </span>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl font-light text-ivory leading-tight">
              {t(copy.contact.title, locale)}
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/80 leading-relaxed font-light">
              {t(copy.contact.subtitle, locale)}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-8 bg-white border border-ivory-border p-7 sm:p-11 shadow-[0_8px_32px_rgba(20,19,18,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-8 border-b border-ivory-border">
              <h2 className="font-serif text-3xl text-charcoal">
                {t(copy.contact.formTitle, locale)}
              </h2>
              <span className="inline-flex items-center gap-1.5 text-xs text-burgundy bg-ivory-warm border border-champagne/40 px-3 py-1">
                <Sparkles className="w-3.5 h-3.5 text-champagne-dark" />
                <span>{t(copy.demoBadge, locale)}</span>
              </span>
            </div>

            {submitted ? (
              <div className="py-10 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-burgundy/10 text-burgundy flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl text-charcoal">
                  {t(copy.contact.successTitle, locale)}
                </h3>
                <p className="text-sm text-charcoal-muted max-w-lg mx-auto leading-relaxed">
                  {t(copy.contact.successBody, locale)}
                </p>

                <div className="max-w-md mx-auto p-5 bg-ivory-warm border border-ivory-border text-start text-xs space-y-1.5 text-charcoal/85">
                  <p>
                    <strong>{t(copy.contact.fields.name, locale)}:</strong>{" "}
                    {form.name}
                  </p>
                  <p>
                    <strong>{t(copy.contact.fields.email, locale)}:</strong>{" "}
                    {form.email}
                  </p>
                  <p>
                    <strong>{t(copy.contact.fields.location, locale)}:</strong>{" "}
                    {form.location}
                  </p>
                  <p>
                    <strong>{t(copy.contact.fields.eventDate, locale)}:</strong>{" "}
                    {form.eventDate}
                  </p>
                  <p>
                    <strong>
                      {t(copy.contact.fields.guestCount, locale)}:
                    </strong>{" "}
                    {form.guestCount}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
                  <a
                    href={buildWhatsAppUrl(buildFormWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-charcoal text-ivory text-xs uppercase tracking-[0.16em] font-medium hover:bg-burgundy transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-champagne" />
                    <span>{t(copy.contact.whatsappSubmitBtn, locale)}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(initialForm);
                      setSubmitted(false);
                    }}
                    className="w-full sm:w-auto px-7 py-3.5 border border-ivory-border text-charcoal text-xs uppercase tracking-[0.16em] font-medium hover:border-champagne transition-colors cursor-pointer"
                  >
                    {t(copy.contact.sendAnother, locale)}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <p className="text-xs text-charcoal-muted">
                  {t(copy.contact.formNote, locale)}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.name, locale)} *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t(
                        copy.contact.fields.namePlaceholder,
                        locale
                      )}
                      className={`${inputBase} ${
                        errors.name ? "border-burgundy" : "border-ivory-border"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.phone, locale)} *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t(
                        copy.contact.fields.phonePlaceholder,
                        locale
                      )}
                      className={`${inputBase} ${
                        errors.phone ? "border-burgundy" : "border-ivory-border"
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.email, locale)} *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      dir="ltr"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t(
                        copy.contact.fields.emailPlaceholder,
                        locale
                      )}
                      className={`${inputBase} ${
                        errors.email ? "border-burgundy" : "border-ivory-border"
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Type */}
                  <div>
                    <label
                      htmlFor="eventType"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.eventType, locale)} *
                    </label>
                    <select
                      id="eventType"
                      name="eventType"
                      value={form.eventType}
                      onChange={handleChange}
                      className={`${inputBase} ${
                        errors.eventType
                          ? "border-burgundy"
                          : "border-ivory-border"
                      }`}
                    >
                      <option value="">
                        {t(copy.contact.fields.eventTypePlaceholder, locale)}
                      </option>
                      {servicesData.map((s) => (
                        <option key={s.id} value={s.id}>
                          {t(s.title, locale)}
                        </option>
                      ))}
                    </select>
                    {errors.eventType && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.eventType}</span>
                      </p>
                    )}
                  </div>

                  {/* Event Date */}
                  <div>
                    <label
                      htmlFor="eventDate"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.eventDate, locale)} *
                    </label>
                    <input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      value={form.eventDate}
                      onChange={handleChange}
                      className={`${inputBase} ${
                        errors.eventDate
                          ? "border-burgundy"
                          : "border-ivory-border"
                      }`}
                    />
                    {errors.eventDate && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.eventDate}</span>
                      </p>
                    )}
                  </div>

                  {/* Location */}
                  <div>
                    <label
                      htmlFor="location"
                      className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                    >
                      {t(copy.contact.fields.location, locale)} *
                    </label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      value={form.location}
                      onChange={handleChange}
                      placeholder={t(
                        copy.contact.fields.locationPlaceholder,
                        locale
                      )}
                      className={`${inputBase} ${
                        errors.location
                          ? "border-burgundy"
                          : "border-ivory-border"
                      }`}
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Guest Count */}
                <div>
                  <label
                    htmlFor="guestCount"
                    className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                  >
                    {t(copy.contact.fields.guestCount, locale)} *
                  </label>
                  <input
                    id="guestCount"
                    name="guestCount"
                    type="number"
                    min={10}
                    value={form.guestCount}
                    onChange={handleChange}
                    placeholder={t(
                      copy.contact.fields.guestCountPlaceholder,
                      locale
                    )}
                    className={`${inputBase} ${
                      errors.guestCount
                        ? "border-burgundy"
                        : "border-ivory-border"
                    }`}
                  />
                  {errors.guestCount && (
                    <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.guestCount}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs uppercase tracking-[0.14em] text-charcoal font-medium mb-2"
                  >
                    {t(copy.contact.fields.message, locale)} *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t(
                      copy.contact.fields.messagePlaceholder,
                      locale
                    )}
                    className={`${inputBase} resize-none ${
                      errors.message ? "border-burgundy" : "border-ivory-border"
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-burgundy flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Submit Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-burgundy text-ivory text-xs uppercase tracking-[0.18em] font-semibold hover:bg-burgundy-deep transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t(copy.contact.submitBtn, locale)}</span>
                  </button>

                  <a
                    href={buildWhatsAppUrl(buildFormWhatsAppMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 border border-charcoal text-charcoal text-xs uppercase tracking-[0.18em] font-medium hover:bg-charcoal hover:text-ivory transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-champagne-dark" />
                    <span>{t(copy.contact.whatsappSubmitBtn, locale)}</span>
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Sidebar: Direct WhatsApp + Demo Studios */}
          <aside className="lg:col-span-4 space-y-7">
            {/* WhatsApp Concierge Card */}
            <div className="p-8 bg-charcoal text-ivory border border-champagne/30">
              <MessageCircle className="w-7 h-7 text-champagne mb-4" />
              <h3 className="font-serif text-2xl text-ivory">
                {t(copy.contact.directConciergeTitle, locale)}
              </h3>
              <p className="mt-3 text-sm text-ivory/75 leading-relaxed">
                {t(copy.contact.directConciergeDesc, locale)}
              </p>
              <a
                href={buildWhatsAppUrl(directWhatsAppText)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-champagne text-charcoal text-xs uppercase tracking-[0.18em] font-semibold hover:bg-champagne-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t(copy.cta.whatsappBtn, locale)}</span>
              </a>
            </div>

            {/* Fictional Global Studios */}
            <div className="p-8 bg-ivory-warm border border-ivory-border space-y-5">
              <h3 className="font-serif text-2xl text-charcoal">
                {t(copy.contact.studiosTitle, locale)}
              </h3>

              <ul className="space-y-4 text-sm">
                {siteConfig.studios.map((studio) => (
                  <li key={studio.city.en} className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-burgundy shrink-0 mt-1" />
                    <div>
                      <p className="font-medium text-charcoal">
                        {t(studio.city, locale)}
                      </p>
                      <p className="text-xs text-charcoal-muted mt-0.5">
                        {t(studio.address, locale)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-ivory-border space-y-2.5 text-xs text-charcoal-muted">
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-champagne-dark shrink-0" />
                  <span>{siteConfig.demoEmail}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-champagne-dark shrink-0" />
                  <span dir="ltr">{siteConfig.demoPhone}</span>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-32 bg-ivory flex items-center justify-center text-charcoal-muted text-sm">
          Loading...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
