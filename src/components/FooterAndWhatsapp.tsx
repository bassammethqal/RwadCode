"use client";

import React from "react";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[#021D35] text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo ONLY — preserving dimensions & clarity without extra text beside or below */}
        <a
          href="#hero"
          aria-label={`${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`}
          className="inline-flex items-center shrink-0 rounded-xl bg-white/95 px-3 py-2"
        >
          <img
            src={SITE_CONFIG.logoPath}
            alt={`${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`}
            className="h-9 w-auto object-contain"
          />
        </a>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <p className="text-sm text-slate-300 text-center sm:text-end leading-relaxed">
            {t.footer.copyright}
          </p>
          <a
            href={SITE_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1877F2] text-white flex items-center justify-center transition-colors shrink-0"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingWhatsapp() {
  const { t } = useApp();

  return (
    <motion.a
      href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.whatsappTooltip}
      title={t.footer.whatsappTooltip}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.7, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 end-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-[0_12px_28px_-6px_rgba(37,211,102,0.6)] flex items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      <MessageCircle className="w-7 h-7" />
    </motion.a>
  );
}
