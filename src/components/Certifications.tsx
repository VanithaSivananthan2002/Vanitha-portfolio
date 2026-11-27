"use client";

import React from "react";
import { certificationsData } from "@/data/portfolioData";
import { Award, CheckCircle, ShieldCheck, Code, Layers, FileCode } from "lucide-react";
import { motion } from "framer-motion";

export function Certifications() {
  const getCertIcon = (title: string) => {
    if (title.includes("Python")) return <Code className="w-5 h-5 text-emerald-500 dark:text-emerald-400" />;
    if (title.includes("Web Design")) return <Layers className="w-5 h-5 text-teal-500 dark:text-teal-400" />;
    if (title.includes("Project Management")) return <ShieldCheck className="w-5 h-5 text-rose-500 dark:text-rose-400" />;
    if (title.includes("JavaScript")) return <FileCode className="w-5 h-5 text-amber-500 dark:text-amber-400" />;
    if (title.includes("UI/UX")) return <Layers className="w-5 h-5 text-purple-500 dark:text-purple-400" />;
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
              className="glass-card p-6 rounded-3xl border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 group-hover:scale-110 transition-transform">
                    {getCertIcon(cert.title)}
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold border border-emerald-500/20">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{cert.badge}</span>
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary dark:group-hover:text-accent transition-colors font-display">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-gray-500 dark:text-slate-400 mt-1">
                    Issued by: {cert.issuer}
                  </p>
                </div>
              </div>

              {/* Skills Tags */}
              <div className="pt-3 border-t border-gray-200 dark:border-slate-800/80">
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
