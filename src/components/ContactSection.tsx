"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Copy, Check, Send, MessageCircle, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_CONFIG } from "@/config/site";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

export function ContactSection() {
  const { t, isRtl } = useApp();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const buildMessageBody = () => {
    const selectedService = service || t.contact.form.servicesOptions[0];
    const budgetText = budget.trim() ? budget.trim() : isRtl ? "غير محددة" : "Not specified";
    return isRtl
      ? `مرحباً فريق رواد كود،\nالاسم: ${name}\nوسيلة التواصل: ${contact}\nنوع المشروع: ${selectedService}\nالميزانية التقديرية: ${budgetText}\nوصف الفكرة والمتطلبات:\n${details}`
      : `Hello Rowad Code Team,\nName: ${name}\nContact: ${contact}\nProject Type: ${selectedService}\nEstimated Budget: ${budgetText}\nIdea & Requirements:\n${details}`;
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    isRtl ? `طلب مشروع جديد — ${name || "رواد كود"}` : `New Project Inquiry — ${name || "Rowad Code"}`
  )}&body=${encodeURIComponent(buildMessageBody())}`;

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    buildMessageBody()
  )}`;

  const focusForm = (preset?: string) => {
    if (preset) setService(preset);
    document.getElementById("rc-name")?.focus();
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <h2
                className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-4 ${
                  isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
                }`}
              >
                {t.contact.title}
              </h2>
              <p className={`text-base sm:text-lg text-[var(--text-secondary)] mb-4 ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
                {t.contact.subtitle}
              </p>
              <p className="text-sm font-semibold text-[#FE6600]">{t.contact.marketingLine}</p>
            </Reveal>

            {/* Clear Action Buttons */}
            <Reveal delay={0.08} className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => focusForm()}
                className="h-11 px-4 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.contact.quickActions.quote}
              </button>
              <button
                type="button"
                onClick={() => focusForm()}
                className="h-11 px-4 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] hover:border-[#FE6600]/60 text-[var(--text-primary)] text-sm font-semibold transition-colors cursor-pointer"
              >
                {t.contact.quickActions.discuss}
              </button>
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.quickActions.whatsapp}</span>
              </a>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] space-y-5">
                <div className="flex items-center gap-2.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <span>{t.contact.availability}</span>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)]">
                  <span className="text-xs text-[var(--text-muted)] block mb-2">
                    {t.contact.emailLabel}
                  </span>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="inline-flex items-center gap-2 font-mono-tech text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[#FE6600] transition-colors"
                      dir="ltr"
                    >
                      <Mail className="w-4 h-4 text-[#FE6600]" />
                      <span>{SITE_CONFIG.email}</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#FE6600]/50 text-xs font-medium text-[var(--text-primary)] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span>{t.contact.copiedEmail}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#FE6600]" />
                          <span>{t.contact.copyEmail}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono-tech text-sm font-semibold text-[var(--text-primary)] hover:text-[#25D366] transition-colors"
                    dir="ltr"
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                    <span>{SITE_CONFIG.whatsappDisplay}</span>
                  </a>

                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#1877F2]/60 text-xs font-semibold text-[var(--text-primary)] hover:text-[#1877F2] transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <div className="p-6 sm:p-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-[0_20px_50px_-24px_rgba(2,29,53,0.14)]">
              {submitted ? (
                <div className="py-8 text-center space-y-5" aria-live="polite">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-500/12 border border-emerald-500/30 text-emerald-500 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                    {t.contact.form.successTitle}
                  </h3>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md mx-auto">
                    {t.contact.form.successDesc}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="h-11 px-5 rounded-xl bg-[#021D35] hover:bg-[#052A4A] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>{t.contact.form.sendViaEmail}</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-11 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.contact.form.sendViaWhatsapp}</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setContact("");
                      setService("");
                      setBudget("");
                      setDetails("");
                    }}
                    className="text-xs font-semibold text-[var(--text-muted)] hover:text-[#FE6600] underline underline-offset-4 cursor-pointer"
                  >
                    {t.contact.form.resetForm}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="rc-name" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="rc-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="w-full h-12 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#FE6600] focus:ring-2 focus:ring-[#FE6600]/20 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="rc-contact" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                        {t.contact.form.contactLabel}
                      </label>
                      <input
                        id="rc-contact"
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={t.contact.form.contactPlaceholder}
                        className="w-full h-12 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#FE6600] focus:ring-2 focus:ring-[#FE6600]/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rc-service" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      {t.contact.form.serviceLabel}
                    </label>
                    <input
                      id="rc-service"
                      type="text"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      placeholder={t.contact.form.servicePlaceholder}
                      className="w-full h-12 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#FE6600] focus:ring-2 focus:ring-[#FE6600]/20 transition-all"
                    />
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {t.contact.form.servicesOptions.map((opt) => {
                        const selected = service === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setService(opt)}
                            className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                              selected
                                ? "bg-[#FE6600] text-white border-[#FE6600]"
                                : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#FE6600]/50"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rc-budget" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      {t.contact.form.budgetLabel}
                    </label>
                    <input
                      id="rc-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder={t.contact.form.budgetPlaceholder}
                      className="w-full h-12 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#FE6600] focus:ring-2 focus:ring-[#FE6600]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="rc-details" className="block text-sm font-semibold text-[var(--text-primary)] mb-2">
                      {t.contact.form.detailsLabel}
                    </label>
                    <textarea
                      id="rc-details"
                      rows={4}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder={t.contact.form.detailsPlaceholder}
                      className="w-full p-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[#FE6600] focus:ring-2 focus:ring-[#FE6600]/20 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full h-12 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white font-semibold text-base shadow-[0_12px_28px_-8px_rgba(254,102,0,0.5)] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.contact.form.submit}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
