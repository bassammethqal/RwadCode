"use client";

import React from "react";
import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_CONFIG } from "@/config/site";
import { SocialLinks } from "./SocialLinks";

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
          <SocialLinks variant="footer" />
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
