"use client";

import React from "react";
import { personalData } from "@/data/portfolioData";
import { CheckCircle2, User, Code, Palette, Briefcase, Sparkles, BookOpen } from "lucide-react";
import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-20 relative bg-emerald-50/40 dark:bg-emerald-950/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <User className="w-4 h-4" />
            <span>Get To Know Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Dedicated Information & Communication Technology undergraduate passionate about crafting seamless digital solutions and leading impactful projects.
          </p>
        </div>

        {/* Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Animated Stats Cards Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
              {personalData.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl border border-primary/20 hover:border-primary/50 transition-all duration-300 flex items-center gap-5 group"
                >
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/15 to-teal-500/15 flex items-center justify-center text-emerald-600 dark:text-teal-400 group-hover:scale-110 transition-transform">
                    {idx === 0 ? (
                      <Code className="w-7 h-7" />
                    ) : idx === 1 ? (
                      <BookOpen className="w-7 h-7" />
                    ) : (
                      <Sparkles className="w-7 h-7" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white font-display">
                      {stat.value}
                    </h3>
                    <p className="text-sm font-medium text-gray-500 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick Skills Pills */}
            <div className="glass-card p-6 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-slate-400">
                Core Competencies
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-semibold border border-emerald-500/20">
                  UI/UX Wireframing
                </span>
                <span className="px-3 py-1 rounded-lg bg-teal-500/10 text-teal-700 dark:text-teal-300 text-xs font-semibold border border-teal-500/20">
                  Web Applications
                </span>
                <span className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-700 dark:text-amber-300 text-xs font-semibold border border-amber-500/20">
                  Machine Learning
                </span>
                <span className="px-3 py-1 rounded-lg bg-rose-500/10 text-rose-700 dark:text-rose-300 text-xs font-semibold border border-rose-500/20">
                  Agile Management
                </span>
              </div>
            </div>
          </div>

          {/* Detailed Paragraph & Highlights Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card p-8 rounded-3xl space-y-6 border border-gray-200 dark:border-slate-800">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white font-display flex items-center gap-3">
                <Palette className="w-6 h-6 text-primary dark:text-accent" />
                <span>Passionate BICT Scholar & Developer</span>
              </h3>

              <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                Currently pursuing my Bachelor of Information and Communication Technology at Rajarata University of Sri Lanka (Faculty of Technology), I bridge the gap between design aesthetic and technical execution.
              </p>

              <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                Whether creating human-centered UI/UX prototypes in Figma, developing responsive full-stack web applications, or training machine learning models for agricultural disease diagnosis, I thrive on solving real-world challenges through technology.
              </p>

              {/* Key Bullet Highlights */}
              <div className="pt-2 space-y-3">
                <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">
                  What Drives Me:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {personalData.aboutHighlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary dark:text-accent shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 dark:text-slate-200 font-medium">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Callout */}
              <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-slate-300">
                    Seeking Internship & Project Opportunities
                  </span>
                </div>
                <a
                  href="#contact"
                  className="text-xs sm:text-sm font-bold text-primary dark:text-accent hover:underline flex items-center gap-1"
                >
                  <span>Let&apos;s talk</span>
                  <span>→</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
