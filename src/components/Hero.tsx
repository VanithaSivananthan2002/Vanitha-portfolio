"use client";

import React, { useState, useEffect } from "react";
import { personalData } from "@/data/portfolioData";
import { Github, Linkedin, Mail, ArrowRight, Download, Sparkles, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onOpenCVModal: () => void;
}

export function Hero({ onOpenCVModal }: HeroProps) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const roles = personalData.typingTitles;
    const fullText = roles[currentTextIndex];

    const handleTyping = () => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000);
          setTypingSpeed(50);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(100);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, typingSpeed]);

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden min-h-[90vh] flex items-center">
      {/* Animated Floating Glow Orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#C06C47]/20 dark:bg-[#C06C47]/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#6F4E37]/20 dark:bg-[#E08E6D]/15 rounded-full blur-3xl pointer-events-none animate-pulse-slow delay-1000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            {/* Greeting Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6F4E37]/10 border border-[#C06C47]/30 text-[#6F4E37] dark:text-[#E08E6D] text-xs sm:text-sm font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-[#C06C47] dark:text-[#E08E6D] animate-spin-slow" />
              <span>Welcome to my Portfolio</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-medium text-gray-600 dark:text-gray-300">
                Hi, I&apos;m
              </h2>
              <h1 className="text-4xl sm:text-6xl font-extrabold font-display tracking-tight text-gray-900 dark:text-white leading-tight">
                <span className="text-gradient">{personalData.name}</span>
              </h1>
            </div>

            {/* Dynamic Typing Title */}
            <div className="h-12 flex items-center justify-center lg:justify-start">
              <p className="text-xl sm:text-2xl font-semibold text-gray-700 dark:text-slate-200">
                <span className="text-primary dark:text-accent-400 font-mono">{currentText}</span>
                <span className="animate-pulse text-primary dark:text-accent-400 font-mono">|</span>
              </p>
            </div>

            {/* Introduction Paragraph */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personalData.bio}
            </p>

            {/* Location Tag */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-primary dark:text-accent-400" />
              <span>{personalData.location}</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#6F4E37] to-[#C06C47] hover:from-[#5a3d2a] hover:to-[#a65535] text-white font-semibold shadow-lg shadow-[#6F4E37]/25 hover:shadow-[#6F4E37]/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCVModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card hover:border-[#C06C47]/50 text-gray-800 dark:text-white font-semibold hover:-translate-y-0.5 transition-all duration-200"
              >
                <Download className="w-4 h-4 text-[#6F4E37] dark:text-[#E08E6D]" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[#d2b29b] dark:border-[#473022] text-gray-700 dark:text-slate-300 font-semibold hover:border-[#6F4E37] hover:text-[#6F4E37] dark:hover:border-[#E08E6D] dark:hover:text-[#E08E6D] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="pt-4 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-sm font-medium text-gray-500 dark:text-slate-400">Connect:</span>
              <div className="flex items-center gap-3">
                <a
                  href={personalData.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent-400 hover:border-primary/50 transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent-400 hover:border-primary/50 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${personalData.email}`}
                  aria-label="Send Email"
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent-400 hover:border-primary/50 transition-all duration-200"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Hero Avatar Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              {/* Outer Decorative Ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#6F4E37] via-[#C06C47] to-[#E08E6D] p-1 animate-spin-slow blur-sm opacity-75" />
              <div className="absolute inset-2 rounded-full overflow-hidden shadow-2xl group border border-[#e5d2c3] dark:border-[#473022]">
                {/* Full-size Profile Picture */}
                {personalData.profileImage ? (
                  <img
                    src={personalData.profileImage}
                    alt={personalData.name}
                    className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = "none";
                      const fb = document.getElementById("hero-avatar-fallback");
                      if (fb) fb.style.display = "flex";
                    }}
                  />
                ) : null}
                {/* Fallback Initials Avatar */}
                <div
                  id="hero-avatar-fallback"
                  style={{ display: personalData.profileImage ? "none" : "flex" }}
                  className="w-full h-full rounded-full bg-gradient-to-br from-[#352319] to-[#16100C] border border-[#E08E6D]/30 items-center justify-center text-6xl font-extrabold text-[#E08E6D]"
                >
                  VS
                </div>
                {/* Name overlay at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pt-6 pb-4 text-center rounded-b-full">
                  <h3 className="text-base font-bold text-white font-display leading-tight">{personalData.name}</h3>
                  <p className="text-[10px] text-[#eab094] font-mono">BICT @ Rajarata University</p>
                </div>
              </div>

              {/* Tech Stack Floating Badges */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 whitespace-nowrap">
                <span className="px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#2b1f18]/90 border border-[#e5d2c3] dark:border-[#5a3d2a] text-[10px] text-[#6F4E37] dark:text-[#eab094] font-semibold shadow-sm backdrop-blur-sm">
                  React &amp; Next
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#2b1f18]/90 border border-[#f5d0bd] dark:border-[#6e3824] text-[10px] text-[#a65535] dark:text-[#E08E6D] font-semibold shadow-sm backdrop-blur-sm">
                  UI/UX Figma
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/95 dark:bg-[#2b1f18]/90 border border-[#e5d2c3] dark:border-[#5a3d2a] text-[10px] text-[#87432a] dark:text-[#f5d0bd] font-semibold shadow-sm backdrop-blur-sm">
                  Python ML
                </span>
              </div>

              {/* Floating Stat Pill 1 */}
              <div className="absolute -top-2 -right-2 glass-card px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-lg border border-[#C06C47]/30 animate-float">
                <div className="w-3 h-3 rounded-full bg-[#C06C47] animate-ping" />
                <span className="text-xs font-semibold text-gray-800 dark:text-white">Open to Internships</span>
              </div>

              {/* Floating Stat Pill 2 */}
              <div className="absolute -bottom-2 -left-2 glass-card px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-lg border border-[#6F4E37]/30 animate-float" style={{ animationDelay: "2s" }}>
                <span className="text-sm">🎓</span>
                <span className="text-xs font-semibold text-gray-800 dark:text-white">BICT Undergrad</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
