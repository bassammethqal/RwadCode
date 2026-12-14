"use client";

import React from "react";
import { motion } from "motion/react";
import { Compass, Target, CheckCircle2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

export function AboutSection() {
  const { t, isRtl } = useApp();

  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Intro + Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Reveal>
              <h2
                className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] ${
                  isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
                }`}
              >
                {t.about.title}
              </h2>
            </Reveal>
            <Reveal delay={0.06}>
              <p className="text-sm sm:text-base font-semibold text-[#FE6600]">
                {t.about.marketingQuote}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <Reveal delay={0.08}>
              <p
                className={`text-base sm:text-lg text-[var(--text-secondary)] ${
                  isRtl ? "leading-[1.9]" : "leading-[1.75]"
                }`}
              >
                {t.about.description}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#FE6600]/12 text-[#FE6600] flex items-center justify-center">
                    <Compass className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                    {t.about.visionTitle}
                  </h3>
                </div>
                <p className={`text-sm text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.65]"}`}>
                  {t.about.visionText}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
                className="p-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-[#021D35]/10 dark:bg-white/10 text-[#021D35] dark:text-[#FE6600] flex items-center justify-center">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                    {t.about.missionTitle}
                  </h3>
                </div>
                <p className={`text-sm text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.65]"}`}>
                  {t.about.missionText}
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Core Values Grid */}
        <div className="pt-10 border-t border-[var(--border-subtle)]">
          <Reveal className="mb-8">
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-primary)]">
              {t.about.valuesTitle}
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {t.about.values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[#FE6600]/45 transition-colors flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#FE6600] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-display font-bold text-base text-[var(--text-primary)] mb-1">
                    {val.title}
                  </h4>
                  <p className={`text-sm text-[var(--text-secondary)] ${isRtl ? "leading-[1.75]" : "leading-[1.6]"}`}>
                    {val.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
