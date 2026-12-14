"use client";

import React from "react";
import { motion } from "motion/react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

export function ProcessSection() {
  const { t, isRtl } = useApp();

  return (
    <section id="process" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-14">
          <h2
            className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-3 ${
              isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {t.process.title}
          </h2>
          <p className={`text-base sm:text-lg text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
            {t.process.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.process.steps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
              className="relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 hover:border-[#FE6600]/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="w-11 h-11 rounded-xl bg-[#021D35] dark:bg-[#FE6600] text-white font-mono-tech font-bold text-sm flex items-center justify-center shadow-md">
                  {step.number}
                </span>
                <span className="font-mono-tech text-[11px] text-[#FE6600] font-semibold" dir="ltr">
                  {step.code}
                </span>
              </div>

              <h3 className="font-display font-bold text-lg text-[var(--text-primary)] mb-2">
                {step.title}
              </h3>
              <p className={`text-sm text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.65]"}`}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-10 text-center">
          <p className="font-display font-bold text-lg text-[#FE6600]">{t.process.closingCta}</p>
        </Reveal>
      </div>
    </section>
  );
}
