"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

export function FaqSection() {
  const { t, isRtl } = useApp();
  const [openId, setOpenId] = useState<string | null>(t.faq.items[0]?.id ?? null);

  return (
    <section id="faq" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-12 lg:mb-14">
          <h2
            className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-3 ${
              isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {t.faq.title}
          </h2>
          <p className={`text-base sm:text-lg text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
            {t.faq.subtitle}
          </p>
        </Reveal>

        <div className="space-y-3">
          {t.faq.items.map((item, idx) => {
            const isOpen = openId === item.id;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: EDITORIAL_EASE }}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#FE6600]/60 bg-[var(--bg-surface)] shadow-sm"
                    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-start cursor-pointer"
                >
                  <span className="font-display font-bold text-base sm:text-lg text-[var(--text-primary)]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#FE6600] shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-[var(--text-secondary)] border-t border-[var(--border-subtle)] ${
                          isRtl ? "leading-[1.85]" : "leading-[1.7]"
                        }`}
                      >
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
