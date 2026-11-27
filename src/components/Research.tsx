"use client";

import React, { useState } from "react";
import { researchData } from "@/data/portfolioData";
import { BookOpen, Award, CheckCircle2, Eye, Calendar, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Research() {
  const [showCertModal, setShowCertModal] = useState(false);

  return (
    <section id="research" className="py-20 relative bg-emerald-50/40 dark:bg-emerald-950/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <BookOpen className="w-4 h-4" />
            <span>Academic Contributions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Research <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Presenting machine learning research innovations at academic symposiums.
          </p>
        </div>

        {/* Research Showcase Card */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8 sm:p-10 rounded-3xl border border-primary/30 relative overflow-hidden space-y-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-primary/20 text-primary dark:text-accent text-xs font-bold uppercase tracking-wider">
                    Symposium Presenter
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-slate-400 font-medium">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{researchData.date}</span>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-display">
                  {researchData.title}
                </h3>
                <p className="text-base font-semibold text-primary dark:text-accent">
                  {researchData.conference}
                </p>
              </div>

              <button
                onClick={() => setShowCertModal(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-semibold text-xs sm:text-sm shadow-md hover:scale-105 transition-all"
              >
                <Eye className="w-4 h-4" />
                <span>View Certificate</span>
              </button>
            </div>

            {/* Research Summary */}
            <div className="p-6 rounded-2xl bg-gray-100/70 dark:bg-slate-800/60 border border-gray-200/60 dark:border-slate-700/60 space-y-3">
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary dark:text-accent" />
                <span>Topic: {researchData.topic}</span>
              </h4>
              <p className="text-gray-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {researchData.description}
              </p>
            </div>

            {/* Key Outcomes */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                Key Findings & Achievements:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {researchData.keyFindings.map((finding) => (
                  <div
                    key={finding}
                    className="p-4 rounded-xl glass-card border border-gray-200 dark:border-slate-800 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-gray-700 dark:text-slate-200 font-medium">
                      {finding}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Research Certificate Modal */}
      {showCertModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setShowCertModal(false)}
        >
          <div
            className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden border border-emerald-500/30 relative shadow-2xl shadow-emerald-900/40"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/70 dark:border-slate-700/60">
              <div className="space-y-0.5">
                <h3 className="text-base font-bold text-gray-900 dark:text-white font-display">
                  Symposium Certificate of Presentation
                </h3>
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  Undergraduate Research Symposium · {researchData.date}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={researchData.certificateUrl}
                  download
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  onClick={() => setShowCertModal(false)}
                  className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-slate-400 transition-colors"
                >
                  <span className="text-lg font-bold leading-none">✕</span>
                </button>
              </div>
            </div>

            {/* Certificate Image */}
            <div className="p-4 bg-gray-50 dark:bg-slate-900/60">
              <img
                src={researchData.certificateUrl}
                alt="Symposium Certificate of Presentation"
                className="w-full rounded-2xl object-contain max-h-[70vh] shadow-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  const parent = (e.target as HTMLElement).parentElement;
                  if (parent && !parent.querySelector(".cert-placeholder")) {
                    const ph = document.createElement("div");
                    ph.className = "cert-placeholder flex flex-col items-center justify-center h-64 text-gray-400 dark:text-slate-500 space-y-3 rounded-2xl border-2 border-dashed border-gray-300 dark:border-slate-700";
                    ph.innerHTML = `<p class="text-sm font-medium">Certificate image not found</p><p class="text-xs">Check that Cert-Symposium.jpeg is in the public/ folder</p>`;
                    parent.appendChild(ph);
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
