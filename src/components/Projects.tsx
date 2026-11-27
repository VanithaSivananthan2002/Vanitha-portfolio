"use client";

import React, { useState } from "react";
import { projectsData, Project } from "@/data/portfolioData";
import { ExternalLink, Github, FolderGit2, Sparkles, X, CheckCircle, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const getProjectVisualColor = (id: string) => {
    switch (id) {
      case "taskmeld":
        return "from-violet-600 via-fuchsia-700 to-stone-900";
      case "byte-nest":
        return "from-amber-600 via-orange-700 to-stone-900";
      case "parlour-ms":
        return "from-rose-600 via-pink-700 to-stone-900";
      case "cornai":
        return "from-emerald-600 via-teal-700 to-stone-900";
      default:
        return "from-emerald-700 via-teal-800 to-stone-900";
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold">
            <FolderGit2 className="w-4 h-4" />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 dark:text-white">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-600 dark:text-slate-300 text-base sm:text-lg">
            Real-world applications across Task Management, Smart Home IoT automation, Web Management Systems, and AI Disease Classification.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden border border-gray-200 dark:border-slate-800 hover:border-primary/50 transition-all duration-300 flex flex-col group"
            >
              {/* Project Card Image Banner / Visual header */}
              <div
                className={`h-48 sm:h-56 bg-gradient-to-tr ${getProjectVisualColor(
                  project.id
                )} p-6 flex flex-col justify-between relative overflow-hidden`}
              >
                {/* Visual Ambient Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

                <div className="relative z-10 flex justify-between items-start">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider border border-white/20">
                    {project.category}
                  </span>

                  <div className="flex gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-black/40 hover:bg-black/60 text-white backdrop-blur-md transition-colors"
                        aria-label="GitHub Repository"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-xl bg-white/30 hover:bg-white/50 text-white backdrop-blur-md transition-colors"
                        aria-label="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white font-display leading-snug drop-shadow-md">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Project Card Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                <p className="text-gray-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 text-xs font-semibold border border-gray-200 dark:border-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-slate-800">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs sm:text-sm font-bold text-primary dark:text-accent hover:underline flex items-center gap-1.5"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>View Details & Features</span>
                    </button>

                    <div className="flex gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary dark:text-accent text-xs font-semibold transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 text-gray-800 dark:text-slate-200 text-xs font-semibold transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass-card max-w-2xl w-full rounded-3xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-primary/30 relative"
            >
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-500 dark:text-slate-400"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary dark:text-accent text-xs font-bold uppercase tracking-wider">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-display">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-gray-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedProject.longDescription}
              </p>

              {/* Key Features List */}
              {selectedProject.features && (
                <div className="space-y-3 pt-2">
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider flex items-center gap-2">
                    <Layers className="w-4 h-4 text-primary dark:text-accent" />
                    <span>Key Features & Architecture:</span>
                  </h4>
                  <div className="space-y-2">
                    {selectedProject.features.map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-sm text-gray-700 dark:text-slate-300">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tech Stack Tags */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold text-gray-500 dark:text-slate-400 uppercase tracking-wider">
                  Technologies Used:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-lg bg-primary/10 text-primary dark:text-accent text-xs font-semibold border border-primary/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons in Modal */}
              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-slate-800">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-semibold text-sm shadow-md transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Live Demo</span>
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/80 dark:hover:bg-emerald-900 text-emerald-900 dark:text-emerald-100 font-semibold text-sm border border-emerald-200 dark:border-emerald-800 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
