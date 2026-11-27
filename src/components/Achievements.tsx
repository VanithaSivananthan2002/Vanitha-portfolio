"use client";

import React from "react";
import { achievementsData } from "@/data/portfolioData";
import { Trophy, Award, BookOpen, Cpu, Palette, Star } from "lucide-react";
import { motion } from "framer-motion";

export function Achievements() {
  const getAchievementIcon = (iconName: string) => {
    switch (iconName) {
      case "Award":
        return <Award className="w-6 h-6 text-amber-400" />;
      case "BookOpen":
        return <BookOpen className="w-6 h-6 text-emerald-400" />;
      case "Cpu":
        return <Cpu className="w-6 h-6 text-teal-500 dark:text-teal-400" />;
      case "Figma":
        return <Palette className="w-6 h-6 text-purple-400" />;
      default:
        return <Trophy className="w-6 h-6 text-primary" />;
    }
  };

  return (
    <section className="py-16 relative bg-emerald-50/40 dark:bg-emerald-950/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Key Accomplishments</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Honors & <span className="text-gradient">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsData.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-6 rounded-3xl border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 space-y-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-gray-100 dark:bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                {getAchievementIcon(item.icon)}
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary dark:text-accent">
                  {item.category}
                </span>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white font-display mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
