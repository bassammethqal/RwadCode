"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Globe, Moon, Sun, Menu, X, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_CONFIG } from "@/config/site";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function Navbar() {
  const { t, locale, toggleLocale, theme, toggleTheme, isRtl } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navLinks = [
    { href: "#hero", label: t.nav.home },
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#sectors", label: t.nav.sectors },
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg-surface)]/85 backdrop-blur-xl border-b border-[var(--border-subtle)] shadow-[0_4px_24px_-12px_rgba(2,29,53,0.12)]"
            : "bg-transparent"
        }`}
      >
        {/* Reading / Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX, transformOrigin: isRtl ? "right" : "left" }}
          className="absolute bottom-0 inset-x-0 h-[2px] bg-[#FE6600]"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-20 flex items-center justify-between gap-4">
            {/* Logo ONLY — preserving dimensions & clarity without extra text beside or below */}
            <a
              href="#hero"
              aria-label={`${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`}
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FE6600] rounded-xl p-1 dark:bg-white/95 dark:px-2.5 dark:py-1 transition-colors"
            >
              <img
                src={SITE_CONFIG.logoPath}
                alt={`${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`}
                className="h-10 sm:h-11 w-auto object-contain"
              />
            </a>

            {/* Desktop Navigation */}
            <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Controls & CTA */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              {/* Language Toggle Icon */}
              <button
                type="button"
                onClick={toggleLocale}
                title={t.nav.langToggleTitle}
                aria-label={t.nav.langToggleTitle}
                className="h-10 px-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#FE6600]/50 text-[var(--text-primary)] flex items-center gap-1.5 text-xs font-semibold transition-all active:scale-[0.97] cursor-pointer"
              >
                <Globe className="w-4 h-4 text-[#FE6600]" />
                <span className="font-mono-tech uppercase">{locale === "ar" ? "EN" : "AR"}</span>
              </button>

              {/* Theme Toggle Icon */}
              <button
                type="button"
                onClick={toggleTheme}
                title={t.nav.themeToggleTitle}
                aria-label={t.nav.themeToggleTitle}
                className="h-10 w-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[#FE6600]/50 text-[var(--text-primary)] flex items-center justify-center transition-all active:scale-[0.97] cursor-pointer"
              >
                {theme === "dark" ? (
                  <Sun className="w-4 h-4 text-[#FE6600]" />
                ) : (
                  <Moon className="w-4 h-4 text-[#021D35]" />
                )}
              </button>

              {/* Desktop Primary CTA */}
              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-2 h-10 px-4 lg:px-5 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white text-sm font-semibold shadow-[0_8px_20px_-6px_rgba(254,102,0,0.5)] transition-all active:scale-[0.98]"
              >
                <span>{t.nav.cta}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>

              {/* Mobile Sidebar Trigger */}
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
                className="md:hidden h-10 w-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="md:hidden fixed inset-0 z-[70]">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#021D35]/60 backdrop-blur-sm"
            />

            {/* Sidebar Panel */}
            <motion.aside
              aria-label="Mobile Navigation"
              initial={{ x: isRtl ? "100%" : "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: isRtl ? "100%" : "-100%" }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              className="fixed inset-y-0 start-0 w-[min(82vw,320px)] bg-[var(--bg-surface)] border-e border-[var(--border-subtle)] shadow-2xl flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between pb-5 mb-4 border-b border-[var(--border-subtle)]">
                  <img
                    src={SITE_CONFIG.logoPath}
                    alt={`${SITE_CONFIG.brandNameAr} | ${SITE_CONFIG.brandNameEn}`}
                    className="h-9 w-auto object-contain"
                  />
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="h-9 w-9 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3.5 rounded-xl text-base font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] hover:text-[#FE6600] transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 border-t border-[var(--border-subtle)] space-y-3">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="h-12 px-4 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white font-semibold flex items-center justify-center gap-2 shadow-[0_10px_24px_-8px_rgba(254,102,0,0.5)]"
                >
                  <span>{t.nav.cta}</span>
                  <ArrowIcon className="w-4 h-4" />
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
