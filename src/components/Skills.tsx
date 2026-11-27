"use client";

import React, { useState } from "react";
import { skillCategoriesData } from "@/data/portfolioData";
import { Code2, Database, Wrench, Palette, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...skillCategoriesData.map((cat) => cat.category)];

  const getCategoryIcon = (categoryName: string) => {
    switch (categoryName) {
      case "Programming":
        return <Code2 className="w-4 h-4" />;
      case "Database":
        return <Database className="w-4 h-4" />;
      case "Tools & Environment":
        return <Wrench className="w-4 h-4" />;
      case "Design":
        return <Palette className="w-4 h-4" />;
      case "Soft Skills":
        return <Users className="w-4 h-4" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  const filteredCategories =
    activeCategory === "All"
      ? skillCategoriesData
      : skillCategoriesData.filter((cat) => cat.category === activeCategory);

  return (
    <section id="skills" className="py-20 relative bg-emerald-50/40 dark:bg-emerald-950/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Code2 className="w-4 h-4" />
            <span>Technical Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Languages, frameworks, developer tools, design systems, and soft skills I specialize in.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-emerald-600 to-teal-500 text-white shadow-md shadow-emerald-600/25"
                  : "glass-card text-gray-700 dark:text-slate-300 hover:border-emerald-500/40"
              }`}
            >
              {getCategoryIcon(cat)}
              <span>{cat}</span>
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <div className="space-y-10">
          {filteredCategories.map((group) => (
            <div key={group.category} className="space-y-4">
              {activeCategory === "All" && (
                <div className="flex items-center gap-3 border-b border-gray-200 dark:border-slate-800 pb-3">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary dark:text-accent">
                    {getCategoryIcon(group.category)}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white font-display">
                    {group.category}
                  </h3>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.skills.map((skill, idx) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="glass-card p-5 rounded-2xl border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 space-y-3 group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900 dark:text-white text-base group-hover:text-primary dark:group-hover:text-accent transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary dark:text-accent">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Animated Skill Progress Bar */}
                    <div className="w-full h-2.5 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="h-full bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
