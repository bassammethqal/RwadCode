"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Copy, Terminal, Sparkles } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { EDITORIAL_EASE } from "./MotionPrimitives";
import { TechMotionBackdrop } from "./TechMotionBackdrop";

export function HeroSection() {
  const { t, isRtl } = useApp();
  const [activeTab, setActiveTab] = useState<"web" | "mobile" | "systems">("web");
  const [copied, setCopied] = useState(false);

  const currentTab = t.hero.tabs.find((tab) => tab.id === activeTab) || t.hero.tabs[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const handleCopy = () => {
    const raw = currentTab.lines.map((l) => l.code).join("\n");
    navigator.clipboard?.writeText(raw);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section
      id="hero"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden"
    >
      {/* Subtle noise, 3D tech motion & animated code streams, and ambient brand radiance */}
      <div className="pointer-events-none absolute inset-0 bg-noise-subtle" />
      <TechMotionBackdrop />
      <div
        className="pointer-events-none absolute -top-24 start-1/4 w-[520px] h-[520px] rounded-full opacity-20 dark:opacity-25 blur-[130px]"
        style={{ background: "radial-gradient(circle, #FE6600 0%, transparent 70%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 end-1/5 w-[460px] h-[460px] rounded-full opacity-15 dark:opacity-30 blur-[130px]"
        style={{ background: "radial-gradient(circle, #021D35 0%, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#FE6600]/30 bg-[#FE6600]/10 text-[#FE6600] text-xs font-semibold"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{t.hero.slogan}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
              className={`font-display font-bold text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.1rem] text-[var(--text-primary)] ${
                isRtl ? "leading-[1.38]" : "leading-[1.15] tracking-[-0.02em]"
              }`}
            >
              {t.hero.h1}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EDITORIAL_EASE }}
              className={`text-base sm:text-lg text-[var(--text-secondary)] max-w-2xl ${
                isRtl ? "leading-[1.85]" : "leading-[1.7]"
              }`}
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: EDITORIAL_EASE }}
              className="text-sm font-medium text-[#021D35] dark:text-slate-200 border-s-2 border-[#FE6600] ps-3.5"
            >
              {t.hero.marketingLine}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-2"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_-8px_rgba(254,102,0,0.55)] transition-all active:scale-[0.98]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowIcon className="w-4 h-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 h-12 px-6 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-[#021D35] dark:hover:border-white/40 text-[var(--text-primary)] font-semibold text-sm sm:text-base transition-all active:scale-[0.98]"
              >
                <span>{t.hero.secondaryCta}</span>
              </a>
            </motion.div>
          </div>

          {/* Interactive Code Editor Preview Column */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 relative"
          >
            {/* Architectural corner registration marks */}
            <div className="hidden sm:block absolute -top-3 -start-3 text-[#FE6600]/60 font-mono-tech text-xs select-none">
              +
            </div>
            <div className="hidden sm:block absolute -bottom-3 -end-3 text-[#FE6600]/60 font-mono-tech text-xs select-none">
              +
            </div>

            <div className="rounded-2xl border border-[#021D35]/20 dark:border-white/15 bg-[#021D35] text-slate-100 shadow-[0_24px_60px_-16px_rgba(2,29,53,0.45)] overflow-hidden">
              {/* Window Top Bar */}
              <div className="px-4 py-3 bg-[#011426] border-b border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2" dir="ltr">
                  <span className="w-3 h-3 rounded-full bg-[#FE6600]" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/70" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
                  <span className="ms-3 text-xs text-slate-400 font-mono-tech flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-[#FE6600]" />
                    {currentTab.filename}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-300 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{t.hero.copiedCode}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{t.hero.copyCode}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Switchable Domain Tabs */}
              <div className="px-4 pt-3 pb-2 bg-[#02192E] border-b border-white/10 flex flex-wrap gap-1.5">
                {t.hero.tabs.map((tab) => {
                  const isActive = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                        isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-code-tab"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-lg bg-[#FE6600] shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Code Lines */}
              <div className="p-4 sm:p-5 min-h-[265px] font-mono-tech text-xs sm:text-[13px] leading-relaxed overflow-x-auto" dir="ltr">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTab.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-1"
                  >
                    {currentTab.lines.map((line) => (
                      <div
                        key={line.num}
                        className={`flex items-start gap-4 px-2.5 py-0.5 rounded-md ${
                          line.highlight ? "bg-[#FE6600]/16" : ""
                        }`}
                      >
                        <span className="select-none text-slate-500 w-5 text-right shrink-0">
                          {line.num}
                        </span>
                        <span className={line.highlight ? "text-orange-200" : "text-slate-200"}>
                          {line.code || "\u00A0"}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Live Telemetry Footer */}
              <div
                className="px-4 py-2.5 bg-[#011426] border-t border-white/10 flex items-center justify-between text-[11px] font-mono-tech text-slate-400"
                dir="ltr"
              >
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  {currentTab.framework}
                </span>
                <span className="text-[#FE6600] font-semibold">LATENCY: {currentTab.latency}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
