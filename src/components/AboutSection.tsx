"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  fallback,
}: {
  target?: number;
  prefix?: string;
  suffix?: string;
  fallback: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target === undefined) return;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  if (target === undefined) {
    return <span ref={ref}>{fallback}</span>;
  }

  return (
    <span ref={ref} dir="ltr" className="inline-block">
      {prefix}
      {inView ? count : target}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const { t, isRtl } = useApp();

  return (
    <section id="about" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] ${
                  isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
                }`}
              >
                {t.about.title}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <Reveal delay={0.08}>
              <p
                className={`text-base sm:text-lg text-[var(--text-secondary)] ${
                  isRtl ? "leading-[1.9]" : "leading-[1.75]"
                }`}
              >
                {t.about.description}
              </p>
            </Reveal>

            {/* Stats Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {t.about.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  className="p-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[#FE6600]/40 transition-colors"
                >
                  <div className="font-display font-bold text-3xl sm:text-4xl text-[#021D35] dark:text-white mb-1.5">
                    <span className="text-[#FE6600]">
                      <AnimatedCounter
                        target={stat.numericTarget}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        fallback={stat.value}
                      />
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
