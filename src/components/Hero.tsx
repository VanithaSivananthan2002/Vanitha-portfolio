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
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none animate-pulse-slow delay-1000" />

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
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary dark:text-accent text-xs sm:text-sm font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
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
                <span className="text-primary dark:text-accent font-mono">{currentText}</span>
                <span className="animate-pulse text-primary dark:text-accent font-mono">|</span>
              </p>
            </div>

            {/* Introduction Paragraph */}
            <p className="text-base sm:text-lg text-gray-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personalData.bio}
            </p>

            {/* Location Tag */}
            <div className="flex items-center justify-center lg:justify-start gap-2 text-sm text-gray-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{personalData.location}</span>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-primary hover:bg-blue-700 text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenCVModal}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card hover:border-primary/50 text-gray-800 dark:text-white font-semibold hover:-translate-y-0.5 transition-all duration-200"
              >
                <Download className="w-4 h-4 text-primary dark:text-accent" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-slate-300 font-semibold hover:border-primary hover:text-primary dark:hover:text-accent hover:-translate-y-0.5 transition-all duration-200"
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
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent hover:border-primary/50 transition-all duration-200"
                >
                  <Github className="w-5 h-5" />
                </a>

                <a
                  href={personalData.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent hover:border-primary/50 transition-all duration-200"
                >
                  <Linkedin className="w-5 h-5" />
                </a>

                <a
                  href={`mailto:${personalData.email}`}
                  aria-label="Send Email"
                  className="p-3 rounded-xl glass-card text-gray-700 dark:text-slate-200 hover:text-primary dark:hover:text-accent hover:border-primary/50 transition-all duration-200"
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
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-accent to-blue-600 p-1 animate-spin-slow blur-sm opacity-70" />
              <div className="absolute inset-2 rounded-full glass-card p-2 flex items-center justify-center overflow-hidden">
                {/* Visual Avatar Element */}
                <div className="w-full h-full rounded-full bg-gradient-to-br from-slate-900 to-slate-950 flex flex-col items-center justify-center p-6 text-center border border-accent/20 relative group">
                  {/* Visual Profile Picture Avatar */}
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4 shadow-xl group/img">
                    {personalData.profileImage && (
                      <img
                        src={personalData.profileImage}
                        alt={personalData.name}
                        className="w-full h-full object-cover rounded-full border-2 border-accent transition-transform duration-300 group-hover/img:scale-110"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                          const fb = document.getElementById("hero-avatar-fallback");
                          if (fb) fb.style.display = "flex";
                        }}
                      />
                    )}
                    <div
                      id="hero-avatar-fallback"
                      style={{ display: personalData.profileImage ? "none" : "flex" }}
                      className="w-full h-full rounded-full bg-primary/20 border-2 border-accent items-center justify-center text-4xl font-extrabold text-accent shadow-inner"
                    >
                      VS
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white font-display">{personalData.name}</h3>
                  <p className="text-xs text-accent mt-1 font-mono">BICT @ Rajarata University</p>

                  {/* Tech Stack Floating Badges */}
                  <div className="absolute bottom-6 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-primary/30 border border-primary/40 text-[10px] text-blue-200 font-semibold">
                      React & Next
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-accent/30 border border-accent/40 text-[10px] text-sky-200 font-semibold">
                      UI/UX Figma
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-indigo-500/30 border border-indigo-400/40 text-[10px] text-indigo-200 font-semibold">
                      Python ML
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Stat Pill 1 */}
              <div className="absolute -top-2 -right-2 glass-card px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-lg border border-primary/30 animate-float">
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-semibold text-gray-800 dark:text-white">Open to Internships</span>
              </div>

              {/* Floating Stat Pill 2 */}
              <div className="absolute -bottom-2 -left-2 glass-card px-3.5 py-2 rounded-2xl flex items-center gap-2 shadow-lg border border-accent/30 animate-float" style={{ animationDelay: "2s" }}>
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
