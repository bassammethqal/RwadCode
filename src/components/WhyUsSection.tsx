"use client";

import React from "react";
import { motion } from "motion/react";
import { Sparkles, Users, Cpu, ShieldCheck, Layers, Handshake } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

const WHY_ICONS = {
  sparkles: Sparkles,
  users: Users,
  cpu: Cpu,
  shield: ShieldCheck,
  layers: Layers,
  handshake: Handshake,
};

export function WhyUsSection() {
  const { t, isRtl } = useApp();

  return (
    <section className="py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[#021D35] text-white overflow-hidden">
      <div
        className="pointer-events-none absolute -top-32 end-1/4 w-[480px] h-[480px] rounded-full opacity-20 blur-[120px]"
        style={{ background: "radial-gradient(circle, #FE6600 0%, transparent 70%)" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12 lg:mb-16">
          <h2
            className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-white mb-4 ${
              isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
            }`}
          >
            {t.why.title}
          </h2>
          <p className={`text-base sm:text-lg text-slate-300 ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
            {t.why.subtitle}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.why.items.map((item, idx) => {
            const Icon = WHY_ICONS[item.icon];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group p-6 rounded-2xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] hover:border-[#FE6600]/60 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#FE6600]/15 border border-[#FE6600]/30 flex items-center justify-center text-[#FE6600] group-hover:scale-105 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-mono-tech text-xs text-slate-400" dir="ltr">
                    [{item.code}]
                  </span>
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-2.5">{item.title}</h3>
                <p className={`text-sm text-slate-300 ${isRtl ? "leading-[1.85]" : "leading-[1.65]"}`}>
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-10 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <p className="font-display font-bold text-lg text-white">{t.why.closingCta}</p>
          <a
            href="#contact"
            className="h-11 px-5 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white text-sm font-semibold inline-flex items-center justify-center transition-colors"
          >
            {t.nav.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
