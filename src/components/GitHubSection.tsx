"use client";

import React from "react";
import { personalData } from "@/data/portfolioData";
import { Github, GitCommit, GitFork, Star, Code2, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";

export function GitHubSection() {
  const topLanguages = [
    { name: "Python", percentage: 42, color: "bg-emerald-500" },
    { name: "JavaScript", percentage: 28, color: "bg-amber-400" },
    { name: "PHP", percentage: 18, color: "bg-violet-400" },
    { name: "HTML/CSS", percentage: 12, color: "bg-teal-400" },
  ];

  const featuredRepos = [
    {
      name: "cornai-corn-disease-classification",
      description: "MERN stack & Python CNN system for corn leaf disease classification and AI treatment advice.",
      stars: 12,
      forks: 4,
      language: "Python",
    },
    {
      name: "byte-nest-smart-home-iot",
      description: "Flutter mobile app & ESP8266/ESP32-CAM smart home IoT system with AWS IoT Core & Firebase.",
      stars: 9,
      forks: 3,
      language: "Flutter",
    },
    {
      name: "taskmeld-assignment-manager",
      description: "React.js, React Router & Supabase web application for university assignment tracking.",
      stars: 8,
      forks: 2,
      language: "JavaScript",
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <Github className="w-4 h-4" />
            <span>Open Source Activity</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            GitHub <span className="text-gradient">Activity & Stats</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Live overview of repository contributions, primary language distribution, and open-source projects.
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Stats & Languages */}
          <div className="lg:col-span-5 space-y-6">
            {/* Main GitHub Profile Stat Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-primary/30 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
                    <Github className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 dark:text-white font-display text-lg">
                      @vanithasivananthan
                    </h3>
                    <p className="text-xs text-primary dark:text-accent font-mono">
                      GitHub Developer Profile
                    </p>
                  </div>
                </div>

                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 text-primary dark:text-accent transition-colors"
                  aria-label="View on GitHub"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Stat Counters Row */}
              <div className="grid grid-cols-3 gap-3 pt-2 text-center">
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-gray-900 dark:text-white font-display">18+</span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">Repositories</p>
                </div>
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-primary dark:text-accent font-display">350+</span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">Commits</p>
                </div>
                <div className="p-3 rounded-2xl bg-gray-100 dark:bg-slate-800/80">
                  <span className="text-2xl font-extrabold text-emerald-500 font-display">30+</span>
                  <p className="text-[11px] font-semibold text-gray-500 dark:text-slate-400">Stars Earned</p>
                </div>
              </div>

              {/* Language Distribution */}
              <div className="space-y-3 pt-2 border-t border-gray-200 dark:border-slate-800">
                <h4 className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Code2 className="w-3.5 h-3.5 text-primary" />
                  <span>Top Languages</span>
                </h4>

                <div className="space-y-2">
                  {topLanguages.map((lang) => (
                    <div key={lang.name} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-gray-800 dark:text-slate-200">{lang.name}</span>
                        <span className="text-gray-500 dark:text-slate-400">{lang.percentage}%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full ${lang.color} rounded-full`}
                          style={{ width: `${lang.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Contribution Matrix & Repos */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contribution Activity Card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-3xl border border-gray-200 dark:border-slate-800 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white font-display flex items-center gap-2">
                  <GitCommit className="w-5 h-5 text-primary dark:text-accent" />
                  <span>Contribution Overview</span>
                </h3>
                <span className="text-xs font-semibold text-emerald-500 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  Active Contributor
                </span>
              </div>

              {/* Simulated Git Contribution Heatmap Grid */}
              <div className="p-4 rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 overflow-x-auto">
                <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[500px]">
                  {Array.from({ length: 140 }).map((_, i) => {
                    const intensities = [
                      "bg-zinc-100 border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800",
                      "bg-emerald-200 border-emerald-300 dark:bg-emerald-950 dark:border-emerald-900",
                      "bg-emerald-400 border-emerald-500 dark:bg-emerald-700 dark:border-emerald-600",
                      "bg-emerald-600 border-emerald-700 dark:bg-emerald-500 dark:border-emerald-400",
                    ];
                    const randomIntensity = intensities[Math.floor((i * 13 + 7) % intensities.length)];
                    return (
                      <div
                        key={i}
                        className={`w-3.5 h-3.5 rounded-sm border ${randomIntensity} hover:scale-125 transition-transform`}
                        title={`Activity level ${i}`}
                      />
                    );
                  })}
                </div>
                <div className="flex justify-between items-center text-[10px] text-zinc-500 dark:text-zinc-400 mt-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                  <span>Less activity</span>
                  <div className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-sm bg-zinc-100 border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800" />
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-200 dark:bg-emerald-950" />
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-400 dark:bg-emerald-700" />
                    <span className="w-2.5 h-2.5 rounded-sm bg-emerald-600 dark:bg-emerald-500" />
                  </div>
                  <span>More activity</span>
                </div>
              </div>
            </motion.div>

            {/* Featured Repos List */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                Recent Repositories
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {featuredRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={`${personalData.github}/${repo.name}`}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-card p-4 rounded-2xl border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-200 space-y-2 group block"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-primary dark:text-accent truncate group-hover:underline">
                        {repo.name}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    </div>

                    <p className="text-[11px] text-gray-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {repo.description}
                    </p>

                    <div className="flex items-center justify-between text-[10px] text-gray-500 dark:text-slate-400 pt-2 border-t border-gray-200 dark:border-slate-800">
                      <span className="font-semibold text-gray-700 dark:text-slate-300">
                        {repo.language}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-0.5">
                          <Star className="w-3 h-3 text-amber-400" />
                          {repo.stars}
                        </span>
                        <span className="flex items-center gap-0.5">
                          <GitFork className="w-3 h-3" />
                          {repo.forks}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
