"use client";

import React from "react";
import { motion } from "motion/react";
import { Globe, Smartphone, Database, Palette, ShoppingBag, Headphones, ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";
import type { ServiceItem } from "@/data/content";

function ServiceCanvasPreview({ type }: { type: ServiceItem["previewType"] }) {
  if (type === "web") {
    return (
      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 overflow-hidden">
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-subtle)]" dir="ltr">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FE6600]" />
            <span className="w-2 h-2 rounded-full bg-slate-400/50" />
            <span className="w-2 h-2 rounded-full bg-slate-400/50" />
          </div>
          <span className="text-[10px] font-mono-tech text-[var(--text-muted)]">https://rowad-client.sa</span>
          <span className="text-[10px] font-mono-tech text-emerald-600 dark:text-emerald-400 font-semibold">
            SEO READY
          </span>
        </div>
        <div className="pt-3 grid grid-cols-3 gap-2" dir="ltr">
          <div className="col-span-2 h-12 rounded-lg bg-[#021D35]/8 dark:bg-white/5 p-2 flex flex-col justify-between">
            <div className="w-2/3 h-2 rounded bg-[#021D35]/25 dark:bg-white/25" />
            <div className="w-1/2 h-1.5 rounded bg-[#FE6600]/60" />
          </div>
          <div className="h-12 rounded-lg bg-[#FE6600]/12 border border-[#FE6600]/25 flex items-center justify-center font-mono-tech text-[10px] font-bold text-[#FE6600]">
            SSR
          </div>
        </div>
      </div>
    );
  }

  if (type === "mobile") {
    return (
      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 flex items-center justify-between gap-3" dir="ltr">
        <div className="space-y-1.5 flex-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[11px] font-mono-tech text-[var(--text-secondary)]">iOS • Android</span>
          </div>
          <div className="h-2 w-4/5 rounded bg-[#021D35]/15 dark:bg-white/15" />
          <div className="h-2 w-3/5 rounded bg-[#FE6600]/45" />
        </div>
        <div className="w-14 h-16 rounded-xl border-2 border-[#021D35]/30 dark:border-white/25 bg-[var(--bg-surface)] p-1.5 flex flex-col justify-between shrink-0">
          <div className="w-5 h-1 rounded-full bg-slate-400/50 mx-auto" />
          <div className="w-full h-7 rounded bg-[#FE6600]/15 border border-[#FE6600]/30" />
        </div>
      </div>
    );
  }

  if (type === "systems") {
    return (
      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 font-mono-tech text-[10px]" dir="ltr">
        <div className="grid grid-cols-3 gap-2 pb-1.5 border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
          <span>MODULE</span>
          <span>SYNC</span>
          <span className="text-right">STATUS</span>
        </div>
        <div className="pt-1.5 space-y-1 text-[var(--text-secondary)]">
          <div className="grid grid-cols-3 gap-2">
            <span>INVENTORY</span>
            <span>3NF</span>
            <span className="text-right text-emerald-600 dark:text-emerald-400">ACTIVE</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <span>INVOICING</span>
            <span>ERP</span>
            <span className="text-right text-[#FE6600]">VERIFIED</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === "uiux") {
    return (
      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between gap-2" dir="ltr">
        <div className="flex items-center gap-1.5">
          <span className="w-6 h-6 rounded-md bg-[#021D35] border border-white/20" />
          <span className="w-6 h-6 rounded-md bg-[#FE6600]" />
          <span className="w-6 h-6 rounded-md bg-[#F8FAFC] border border-slate-300" />
        </div>
        <span className="text-[10px] font-mono-tech text-[var(--text-muted)]">TOKENS // RTL-GRID</span>
      </div>
    );
  }

  if (type === "ecommerce") {
    return (
      <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between" dir="ltr">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FE6600]" />
          <span className="text-[11px] font-mono-tech text-[var(--text-primary)] font-semibold">CHECKOUT</span>
        </div>
        <span className="text-[10px] font-mono-tech text-emerald-600 dark:text-emerald-400">ORDERS + PAY</span>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 flex items-center justify-between" dir="ltr">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[11px] font-mono-tech text-[var(--text-primary)] font-semibold">ARCHITECTURE &amp; STRATEGY</span>
      </div>
      <span className="text-[10px] font-mono-tech text-[#FE6600]">PLAN • BUILD • SCALE</span>
    </div>
  );
}

const ICONS = {
  web: Globe,
  mobile: Smartphone,
  systems: Database,
  uiux: Palette,
  ecommerce: ShoppingBag,
  support: Headphones,
};

export function ServicesSection() {
  const { t, isRtl } = useApp();
  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="services" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <h2
            className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-4 ${
              isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {t.services.title}
          </h2>
          <p className={`text-base sm:text-lg text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
            {t.services.subtitle}
          </p>
        </Reveal>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {t.services.items.map((service, idx) => {
            const Icon = ICONS[service.previewType];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                whileHover={{ y: -4 }}
                className={`${service.spanClass} group rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-7 flex flex-col justify-between hover:border-[#FE6600]/50 hover:shadow-[0_18px_40px_-18px_rgba(2,29,53,0.16)] transition-all duration-300`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#FE6600]/10 border border-[#FE6600]/25 flex items-center justify-center text-[#FE6600] group-hover:bg-[#FE6600] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono-tech text-[var(--text-muted)]" dir="ltr">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2.5">
                    {service.title}
                  </h3>

                  <p
                    className={`text-sm sm:text-[15px] text-[var(--text-secondary)] ${
                      isRtl ? "leading-[1.85]" : "leading-[1.65]"
                    }`}
                  >
                    {service.description}
                  </p>
                </div>

                <div>
                  <ServiceCanvasPreview type={service.previewType} />
                  <div className="mt-4 flex flex-wrap gap-1.5" dir="ltr">
                    {service.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-md bg-[var(--bg-surface-muted)] text-[11px] font-mono-tech text-[var(--text-secondary)]"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Motivational Closing Line */}
        <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <p className="font-display font-bold text-lg text-[var(--text-primary)]">
            {t.services.closingCta}
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white text-sm font-semibold transition-all active:scale-[0.98]"
          >
            <span>{t.nav.cta}</span>
            <ArrowIcon className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
