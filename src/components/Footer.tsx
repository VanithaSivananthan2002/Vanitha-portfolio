"use client";

import React from "react";
import { personalData } from "@/data/portfolioData";
import { ArrowUp, Github, Linkedin, Mail, Heart, Code2 } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-[#dfd0c1] dark:border-[#352319] bg-[#efe7df] dark:bg-[#100b08] text-gray-900 dark:text-white pt-16 pb-12 overflow-hidden">
      {/* Background Subtle Mesh */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-60 dark:opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand Info */}
          <div className="space-y-3 text-center md:text-left">
            <a href="#hero" className="inline-flex items-center gap-2.5 text-2xl font-extrabold tracking-tight">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#6F4E37] to-[#C06C47] flex items-center justify-center text-white shadow-md shadow-[#6F4E37]/25">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="font-display">
                Vanitha<span className="text-[#6F4E37] dark:text-[#E08E6D] font-bold">.S</span>
              </span>
            </a>
            <p className="text-sm text-gray-600 dark:text-[#e5d2c3]/80 max-w-sm">
              BICT Undergraduate at Rajarata University of Sri Lanka specializing in Web Development, UI/UX Design, and Project Management.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-600 dark:text-[#e5d2c3]/80">
            <a href="#about" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              About
            </a>
            <a href="#education" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              Education
            </a>
            <a href="#skills" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              Projects
            </a>
            <a href="#research" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              Research
            </a>
            <a href="#certifications" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
              Certifications
            </a>
            <a href="#contact" className="hover:text-[#6F4E37] dark:hover:text-[#E08E6D] transition-colors">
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
                className="p-2.5 rounded-xl bg-white dark:bg-[#2b1f18] border border-[#dfd0c1] dark:border-[#473022] hover:bg-[#6F4E37] dark:hover:bg-[#C06C47] text-gray-700 dark:text-[#f2e9e1] hover:text-white transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href={personalData.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-white dark:bg-[#2b1f18] border border-[#dfd0c1] dark:border-[#473022] hover:bg-[#6F4E37] dark:hover:bg-[#C06C47] text-gray-700 dark:text-[#f2e9e1] hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${personalData.email}`}
                aria-label="Email"
                className="p-2.5 rounded-xl bg-white dark:bg-[#2b1f18] border border-[#dfd0c1] dark:border-[#473022] hover:bg-[#6F4E37] dark:hover:bg-[#C06C47] text-gray-700 dark:text-[#f2e9e1] hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            <button
              onClick={scrollToTop}
              aria-label="Back to top"
              className="p-3 rounded-xl bg-gradient-to-tr from-[#6F4E37] to-[#C06C47] hover:from-[#5a3d2a] hover:to-[#a65535] text-white shadow-lg shadow-[#6F4E37]/25 hover:scale-110 transition-transform"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#dfd0c1] dark:border-[#352319] flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 dark:text-[#d2b29b]/70 gap-4 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Vanitha Sivananthan. All rights reserved.</p>
          <p className="flex items-center justify-center gap-1">
            <span>Designed & Developed with</span>
            <Heart className="w-3.5 h-3.5 text-[#C06C47] fill-[#C06C47] inline" />
            <span>by Vanitha Sivananthan</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
