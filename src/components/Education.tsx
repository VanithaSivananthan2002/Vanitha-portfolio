"use client";

import React from "react";
import { educationData } from "@/data/portfolioData";
import { GraduationCap, Calendar, MapPin, BookOpen, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

export function Education() {
  return (
    <section id="education" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Academic milestones and specialized coursework building a strong computer science foundation.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl mx-auto">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-10 border-l-2 border-emerald-500/25 dark:border-emerald-800/60 space-y-6"
            >
              {/* Timeline Icon Node */}
              <div className="absolute -left-5 top-0 w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-lg shadow-emerald-600/25">
                <GraduationCap className="w-5 h-5" />
              </div>

              {/* Education Card Content */}
              <div className="glass-card p-8 rounded-3xl border border-gray-200 dark:border-slate-800 space-y-6 hover:border-primary/40 transition-all duration-300">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-500/20">
                      {edu.status}
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display">
                      {edu.degree}
                    </h3>
                    <p className="text-lg font-semibold text-primary dark:text-accent mt-1">
                      {edu.institution}
                    </p>
                    <p className="text-sm font-medium text-gray-500 dark:text-slate-400">
                      {edu.faculty}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-slate-800/80 text-gray-700 dark:text-slate-300 text-sm font-medium">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                {/* Coursework List */}
                <div className="pt-4 border-t border-gray-200 dark:border-slate-800/80 space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-gray-700 dark:text-slate-300 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary dark:text-accent" />
                    <span>Relevant Coursework:</span>
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {edu.coursework.map((course) => (
                      <div
                        key={course}
                        className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-100/70 dark:bg-slate-800/50 border border-gray-200/50 dark:border-slate-700/50 text-xs sm:text-sm font-medium text-gray-800 dark:text-slate-200"
                      >
                        <CheckCircle className="w-4 h-4 text-primary dark:text-accent shrink-0" />
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
