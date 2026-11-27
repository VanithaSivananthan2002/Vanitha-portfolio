"use client";

import React from "react";
import { personalData } from "@/data/portfolioData";
import { ArrowUp, Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-emerald-200/70 dark:border-emerald-900/60 bg-[#ecf7f2] dark:bg-[#050d0a] text-gray-900 dark:text-white pt-16 pb-12 overflow-hidden">
      {/* Background Subtle Mesh */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-60 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Info */}
          <div className="space-y-3 text-center md:text-left">
            <a href="#hero" className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/25">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="font-display">
                Vanitha<span className="text-emerald-600 dark:text-teal-400 font-bold">.S</span>
              </span>
            </a>
            <p className="text-sm text-gray-600 dark:text-emerald-100/70 max-w-sm">
              BICT Undergraduate at Rajarata University of Sri Lanka specializing in Web Development, UI/UX Design, and Project Management.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-600 dark:text-emerald-100/80">
            <a href="#about" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Projects
            </a>
            <a href="#research" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Research
            </a>
            <a href="#certifications" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Certifications
            </a>
            <a href="#contact" className="hover:text-emerald-700 dark:hover:text-teal-300 transition-colors">
              Contact
            </a>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <a
                href={personalData.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-white dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-600 dark:hover:bg-teal-500 text-gray-700 dark:text-emerald-100 hover:text-white dark:hover:text-emerald-950 transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-600 dark:hover:bg-teal-500 text-gray-700 dark:text-emerald-100 hover:text-white dark:hover:text-emerald-950 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-white dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-600 dark:hover:bg-teal-500 text-gray-700 dark:text-emerald-100 hover:text-white dark:hover:text-emerald-950 transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-3 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 text-white shadow-lg shadow-emerald-600/25 hover:scale-110 transition-transform"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-200/70 dark:border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-emerald-200/60 gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Vanitha Sivananthan. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            <span>Designed & Developed with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>by Vanitha Sivananthan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
