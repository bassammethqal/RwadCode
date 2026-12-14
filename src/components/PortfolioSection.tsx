"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpLeft, ArrowUpRight, X, CheckCircle2, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Reveal, EDITORIAL_EASE } from "./MotionPrimitives";
import type { ProjectItem } from "@/data/content";

export function PortfolioSection() {
  const { t, isRtl } = useApp();
  const [filter, setFilter] = useState<"all" | "web" | "mobile" | "systems">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === "all"
      ? t.portfolio.projects
      : t.portfolio.projects.filter((p) => p.category === filter);

  const ArrowIcon = isRtl ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="portfolio" className="scroll-mt-20 py-20 lg:py-28 relative border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <Reveal className="max-w-2xl">
            <h2
              className={`font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[var(--text-primary)] mb-3 ${
                isRtl ? "leading-[1.45]" : "leading-[1.2] tracking-[-0.02em]"
              }`}
            >
              {t.portfolio.title}
            </h2>
            <p className={`text-base sm:text-lg text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
              {t.portfolio.subtitle}
            </p>
          </Reveal>

          {/* Interactive Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] self-start lg:self-auto">
            {t.portfolio.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`relative px-4 py-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                    active ? "text-white" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#021D35] dark:bg-[#FE6600]"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] overflow-hidden hover:border-[#FE6600]/60 hover:shadow-[0_20px_48px_-20px_rgba(2,29,53,0.2)] transition-all"
              >
                {/* Living Software Canvas Mockup Header */}
                <div className="p-5 sm:p-6 bg-[#021D35] text-white border-b border-white/10">
                  <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-white/10" dir="ltr">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FE6600]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/25" />
                    </div>
                    <span className="text-[11px] font-mono-tech text-slate-300 truncate">
                      {project.previewMock.url}
                    </span>
                    <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded bg-white/10 text-[#FE6600]">
                      {project.previewMock.status}
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <span className="text-xs text-slate-300 block mb-1">{project.previewMock.metricLabel}</span>
                      <span className="font-display font-bold text-3xl text-white" dir="ltr">
                        {project.previewMock.metricValue}
                      </span>
                    </div>
                    <div className="flex gap-1.5 items-end h-12" dir="ltr">
                      <span className="w-2.5 h-5 rounded-t bg-white/15" />
                      <span className="w-2.5 h-8 rounded-t bg-white/25" />
                      <span className="w-2.5 h-6 rounded-t bg-white/20" />
                      <span className="w-2.5 h-11 rounded-t bg-[#FE6600]" />
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-[#FE6600]/10 text-[#FE6600] text-xs font-semibold">
                      {project.categoryLabel}
                    </span>
                    <span className="font-mono-tech text-xs text-[var(--text-muted)]" dir="ltr">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-[var(--text-primary)] mb-2 group-hover:text-[#FE6600] transition-colors">
                    {project.title}
                  </h3>

                  <p className={`text-sm text-[var(--text-secondary)] mb-5 ${isRtl ? "leading-[1.85]" : "leading-[1.65]"}`}>
                    {project.summary}
                  </p>

                  <div className="flex items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex flex-wrap gap-1.5" dir="ltr">
                      {project.stack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-[var(--bg-surface-muted)] text-[11px] font-mono-tech text-[var(--text-secondary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FE6600] shrink-0">
                      <span>{t.portfolio.viewDetails}</span>
                      <ArrowIcon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#021D35]/70 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
            >
              <div className="p-6 bg-[#021D35] text-white flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-2.5 py-1 rounded-md bg-[#FE6600] text-white text-xs font-semibold mb-2">
                    {selectedProject.categoryLabel} • {selectedProject.year}
                  </span>
                  <h3 id="modal-project-title" className="font-display font-bold text-2xl">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t.portfolio.modalClose}
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <p className={`text-base text-[var(--text-secondary)] ${isRtl ? "leading-[1.85]" : "leading-[1.7]"}`}>
                  {selectedProject.details}
                </p>

                <div className="p-4 rounded-xl bg-[#FE6600]/8 border border-[#FE6600]/25 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#FE6600] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-[var(--text-primary)] mb-1">
                      {t.portfolio.modalImpact}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)]">{selectedProject.impact}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-bold text-[var(--text-primary)] mb-3 flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#FE6600]" />
                    <span>{t.portfolio.modalTech}</span>
                  </h4>
                  <div className="flex flex-wrap gap-2" dir="ltr">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-xs font-mono-tech text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="h-10 px-4 rounded-xl border border-[var(--border-subtle)] text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    {t.portfolio.modalClose}
                  </button>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="h-10 px-5 rounded-xl bg-[#FE6600] hover:bg-[#E55A00] text-white text-sm font-semibold inline-flex items-center gap-2"
                  >
                    <span>{t.portfolio.modalCta}</span>
                    <ArrowIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
