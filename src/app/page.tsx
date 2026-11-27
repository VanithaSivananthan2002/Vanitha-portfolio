"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Research } from "@/components/Research";
import { Certifications } from "@/components/Certifications";
import { Achievements } from "@/components/Achievements";
import { GitHubSection } from "@/components/GitHubSection";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { CursorGlow } from "@/components/CursorGlow";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CVModal } from "@/components/CVModal";

export default function Home() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <main className="min-h-screen relative bg-[#f4faf7] dark:bg-[#07130f] bg-mesh-light dark:bg-mesh-dark transition-colors duration-300">
      {/* Ambient Cursor Spotlight */}
      <CursorGlow />

      {/* Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Navigation Bar */}
      <Navbar onOpenCVModal={() => setCvModalOpen(true)} />

      {/* Main Portfolio Sections */}
      <Hero onOpenCVModal={() => setCvModalOpen(true)} />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Research />
      <Certifications />
      <Achievements />
      <GitHubSection />
      <Contact />

      {/* Footer */}
      <Footer />

      {/* CV Download / Preview Modal */}
      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </main>
  );
}
