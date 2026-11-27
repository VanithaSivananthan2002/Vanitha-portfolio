"use client";

import React, { useState } from "react";
import { certificationsData, Certification } from "@/data/portfolioData";
import { Award, CheckCircle, ShieldCheck, Code, Layers, FileCode, Eye, X, Download, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const getCertIcon = (title: string) => {
    if (title.includes("Python")) return <Code className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />;
    if (title.includes("Web Design") || title.includes("Web Beg")) return <Layers className="w-5 h-5 text-teal-500 dark:text-teal-400" />;
    if (title.includes("Project Management")) return <ShieldCheck className="w-5 h-5 text-rose-500 dark:text-rose-400" />;
    if (title.includes("JavaScript")) return <FileCode className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
    if (title.includes("UI/UX")) return <Layers className="w-5 h-5 text-purple-500 dark:text-purple-400" />;
    if (title.includes("C#")) return <FileCode className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />;
    if (title.includes("SQL")) return <Award className="w-5 h-5 text-orange-500 dark:text-orange-400" />;
    if (title.includes("C Programming")) return <Code className="w-5 h-5 text-blue-500 dark:text-blue-400" />;
    return <Award className="w-5 h-5 text-primary dark:text-accent" />;
  };

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Award className="w-4 h-4" />
            <span>Professional Growth</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Certifications & <span className="text-gradient">Badges</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Verified course completions and skill accreditations in programming, design, and management.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsData.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="glass-card p-6 rounded-3xl border border-gray-200 dark:border-slate-800 hover:border-emerald-400/50 dark:hover:border-emerald-600/50 transition-all duration-300 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                    {getCertIcon(cert.title)}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{cert.badge}</span>
                    </span>
                    {cert.year && (
                      <span className="inline-flex items-center gap-1 text-[10px] text-gray-400 dark:text-slate-500 font-medium">
                        <Calendar className="w-3 h-3" />
                        {cert.year}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors font-display">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 dark:text-slate-400 mt-1">
                    Issued by: {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Skills Tags + View Button */}
              <div className="pt-3 border-t border-gray-200 dark:border-slate-800/80 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {cert.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-0.5 rounded-md bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 text-[11px] font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* View Certificate Button — only shown if certificateUrl is set */}
                {cert.certificateUrl && (
                  <button
                    onClick={() => setSelectedCert(cert)}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold border border-emerald-500/25 transition-all duration-200 group-hover:border-emerald-500/50"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.25 }}
              className="glass-card max-w-2xl w-full rounded-3xl overflow-hidden border border-emerald-500/30 relative shadow-2xl shadow-emerald-900/40"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200/70 dark:border-slate-700/60">
                <div className="space-y-0.5">
                  <h3 className="text-base font-bold text-gray-900 dark:text-white font-display leading-tight">
                    {selectedCert.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-slate-400">
                    Issued by: {selectedCert.issuer}
                    {selectedCert.year && ` · ${selectedCert.year}`}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {/* Download button */}
                  <a
                    href={selectedCert.certificateUrl}
                    download
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-slate-400 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Certificate Image */}
              <div className="p-4 bg-gray-50 dark:bg-slate-900/60">
                <img
                  src={selectedCert.certificateUrl}
                  alt={`${selectedCert.title} certificate`}
                  className="w-full rounded-2xl object-contain max-h-[70vh] shadow-md"
                  onError={(e) => {
                    // Show placeholder if image not yet uploaded
                    (e.target as HTMLImageElement).src = "";
                    (e.target as HTMLImageElement).style.display = "none";
                    const parent = (e.target as HTMLElement).parentElement;
                    if (parent && !parent.querySelector(".cert-placeholder")) {
                      const ph = document.createElement("div");
                      ph.className = "cert-placeholder flex flex-col items-center justify-center h-64 text-gray-400 dark:text-slate-500 space-y-3 rounded-2xl border-2 border-dashed border-gray-300 dark:border-slate-700";
                      ph.innerHTML = `<svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg><p class="text-sm font-medium">Certificate image not uploaded yet</p><p class="text-xs">Add your image to <code class="bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">public/certificates/</code></p>`;
                      parent.appendChild(ph);
                    }
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
