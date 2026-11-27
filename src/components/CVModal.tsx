"use client";

import React from "react";
import { personalData, educationData, skillCategoriesData } from "@/data/portfolioData";
import { X, Download, FileText, CheckCircle2, GraduationCap, Briefcase, Mail, Phone, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CVModal({ isOpen, onClose }: CVModalProps) {
  if (!isOpen) return null;

  const handleDownload = () => {
    if (personalData.cvUrl) {
      const link = document.createElement("a");
      link.href = personalData.cvUrl;
      link.download = personalData.cvUrl.split("/").pop() || "Vanitha_Sivananthan_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    // Generate simple readable CV text file or trigger download
    const cvText = `====================================================
VANITHA SIVANANTHAN
${personalData.title}
====================================================
Location: ${personalData.location}
Email: ${personalData.email}
GitHub: ${personalData.github}
LinkedIn: ${personalData.linkedin}

SUMMARY:
${personalData.bio}

EDUCATION:
${educationData[0].degree}
${educationData[0].institution} (${educationData[0].period})
Coursework: ${educationData[0].coursework.join(", ")}

TECHNICAL SKILLS:
- Programming: Python, JavaScript, HTML5/CSS3, C, React, Flutter
- Databases: MySQL, MongoDB
- Tools: Git, GitHub, VS Code, Figma, XAMPP, Google Colab
- Design: UI/UX Wireframing, Prototyping

FEATURED PROJECTS:
1. TaskMeld – Assignment Management Web Application (React.js, React Router, Styled Components, Supabase)
2. Byte Nest – Integrated Smart Home IoT System (Flutter, Dart, AWS IoT Core, Firebase, ESP8266, ESP32-CAM)
3. Parlour Management System – Web Application (HTML, CSS, PHP, MySQL)
4. CornAI – Corn Disease Classification System (MERN Stack, Python, TensorFlow, CNN, Random Forest, OpenCV, MongoDB)

ACHIEVEMENTS:
- Undergraduate Research Symposium Presenter
- 8+ Professional Certifications
====================================================`;

    const blob = new Blob([cvText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Vanitha_Sivananthan_CV.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card max-w-3xl w-full rounded-3xl p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto border border-primary/40 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-slate-800 text-gray-500 dark:text-slate-400"
          aria-label="Close CV Modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header Banner */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-gray-200 dark:border-slate-800 pb-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary dark:text-accent" />
              <span className="text-xs font-bold uppercase tracking-wider text-primary dark:text-accent">
                Curriculum Vitae Preview
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white font-display">
              {personalData.name}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-gray-600 dark:text-slate-300">
              {personalData.title}
            </p>
          </div>

          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold text-sm shadow-lg shadow-emerald-600/25 hover:scale-105 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Download CV File</span>
          </button>
        </div>

        {/* CV Content Preview */}
        <div className="space-y-6 text-sm text-gray-700 dark:text-slate-200">
          {/* Quick Contact Line */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-gray-100/70 dark:bg-slate-800/60 text-xs">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary dark:text-accent shrink-0" />
              <span className="truncate">{personalData.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary dark:text-accent shrink-0" />
              <span className="truncate">{personalData.location}</span>
            </div>
          </div>

          {/* Professional Profile */}
          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs font-display flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-primary" />
              <span>Professional Summary</span>
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-gray-600 dark:text-slate-300">
              {personalData.bio}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs font-display flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span>Education</span>
            </h3>
            <div className="p-4 rounded-2xl border border-gray-200 dark:border-slate-800 space-y-1">
              <p className="font-bold text-gray-900 dark:text-white">
                {educationData[0].degree}
              </p>
              <p className="text-xs font-semibold text-primary dark:text-accent">
                {educationData[0].institution} • {educationData[0].faculty} ({educationData[0].period})
              </p>
            </div>
          </div>

          {/* Key Skills */}
          <div className="space-y-2">
            <h3 className="font-bold text-gray-900 dark:text-white uppercase tracking-wider text-xs font-display">
              Technical Skill Matrix
            </h3>
            <div className="flex flex-wrap gap-2">
              {["Python", "JavaScript", "React", "HTML/CSS", "C", "Flutter", "MySQL", "MongoDB", "Figma", "Git", "Agile Management"].map((sk) => (
                <span key={sk} className="px-3 py-1 rounded-lg bg-primary/10 text-primary dark:text-accent text-xs font-semibold">
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-4 border-t border-gray-200 dark:border-slate-800 flex justify-between items-center">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-xs font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            Close
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white font-bold text-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download CV</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
