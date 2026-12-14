"use client";

import React from "react";
import { motion } from "motion/react";
import {
  Building2,
  ShoppingCart,
  Home,
  Utensils,
  GraduationCap,
  Stethoscope,
  Hotel,
  Rocket,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

const SECTOR_ICONS = {
  building: Building2,
  shopping: ShoppingCart,
  home: Home,
  utensils: Utensils,
  graduation: GraduationCap,
  stethoscope: Stethoscope,
  hotel: Hotel,
  rocket: Rocket,
};

export function SectorsSection() {
  const { t, isRtl } = useApp();

  return (
    <section id="sectors" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal className="max-w-2xl">
            <h2
              className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-3 ${
                isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
              }`}
            >
              {t.sectors.title}
            </h2>
            <p className={`text-base sm:text-lg text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
              {t.sectors.subtitle}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p className="text-sm font-semibold text-[#FE6600]">{t.sectors.marketingLine}</p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.sectors.items.map((sector, idx) => {
            const Icon = SECTOR_ICONS[sector.icon];
            return (
              <motion.div
                key={sector.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                whileHover={{ y: -3 }}
                className="group p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[#FE6600]/50 transition-all flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-[#021D35]/8 dark:bg-white/8 text-[#021D35] dark:text-[#FE6600] group-hover:bg-[#FE6600] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display font-bold text-base text-[var(--text-primary)] leading-snug">
                  {sector.title}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
