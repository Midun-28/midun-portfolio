import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import { MonogramBadge } from '../common/MonogramBadge';
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  FileDown,
  ArrowUpRight,
  MapPin,
  Plus,
  Minus,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { name, role, tagline, profileImage, socials, resumeUrl, location, institution, degreePeriod, cgpa } =
    personalInfo;

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-16 sm:pt-28 sm:pb-20 flex flex-col justify-center bg-plaster-texture overflow-hidden"
    >
      {/* Subtle architectural corner markers & grid accents */}
      <div className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none" />

      {/* Top Left / Right Olive Slanted Architectural Accent (Inspired by Slide 11 & 12) */}
      <div
        className="hidden lg:block absolute top-0 right-0 w-[34%] h-[420px] bg-olive-500/12 pointer-events-none"
        style={{ clipPath: 'polygon(24% 0, 100% 0, 100% 100%, 0 100%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        {/* Top Metadata Rule (Matches Slide 6 "FIRST ... 2021" + Monogram Bar) */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between gap-4 mb-8 sm:mb-10"
        >
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.26em] text-ink-500 uppercase">
            PORTFOLIO • EDITION {new Date().getFullYear()}
          </span>
          <MonogramBadge letter="M" withRule tone="olive" className="hidden sm:flex flex-1 max-w-md mx-auto" />
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.26em] text-ink-500 uppercase">
            B.E. CSE • {degreePeriod}
          </span>
        </motion.div>

        {/* Main Spread Inspired by Slide 6 ("LEADER") & Slide 3 Split Geometry */}
        <div className="relative bg-canvas-50 border border-canvas-300 shadow-editorial-lg overflow-hidden">
          {/* Top solid olive architectural bar */}
          <div className="h-2 bg-olive-500 w-full" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* LEFT CONTENT COLUMN (7 Cols) */}
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14 flex flex-col justify-between relative">
              {/* Top tiny icon markers inspired by Slide 6 (+/- circle markers) */}
              <div className="flex items-center justify-between mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-olive-50 border border-olive-200 text-olive-700 font-mono text-[10px] tracking-[0.22em] uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-olive-500" />
                  <span>Full Stack & AI Engineer</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 text-ink-400">
                  <span className="w-5 h-5 rounded-full border border-ink-300 flex items-center justify-center">
                    <Plus size={10} />
                  </span>
                  <span className="w-5 h-5 rounded-full border border-ink-300 flex items-center justify-center">
                    <Minus size={10} />
                  </span>
                </div>
              </div>

              {/* Bold Editorial Typography Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <p className="font-sans text-[11px] sm:text-xs font-semibold tracking-[0.34em] text-olive-600 uppercase mb-2">
                  DEVELOPER • ARCHITECT • INNOVATOR
                </p>

                <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl font-bold tracking-[0.12em] text-ink-900 uppercase leading-[1.02]">
                  {name}
                </h1>

                {/* Subtle olive rule + Script Signature SVG */}
                <div className="flex items-center gap-4 my-5">
                  <div className="h-[2px] w-16 bg-olive-500" />
                  <svg
                    className="h-7 w-auto text-ink-700/75"
                    viewBox="0 0 180 42"
                    fill="none"
                    aria-label="Midun D signature"
                  >
                    <path
                      d="M8 32C14 14 22 6 24 22C26 32 30 10 38 12C43 13 41 28 47 28C53 28 57 18 62 20C66 22 66 28 73 27C80 26 83 12 88 10C92 8 87 28 94 27C100 26 105 18 112 20C118 22 117 28 125 25C133 22 142 15 154 18C163 20 169 19 175 15"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <p className="font-sans text-sm sm:text-base font-medium text-ink-700 mb-2">
                  {role}
                </p>
                <p className="font-sans text-sm text-ink-500 leading-relaxed max-w-xl">
                  {tagline} Currently pursuing Computer Science Engineering at{' '}
                  <span className="text-ink-800 font-medium">{institution}</span>, blending crisp
                  architectural structure with full-stack engineering and applied Generative AI.
                </p>
              </motion.div>

              {/* Editorial Key Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 my-7 py-4 border-y border-canvas-300">
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-400 uppercase">
                    Academic CGPA
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-bold text-ink-900">
                    {cgpa}
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-400 uppercase">
                    Hackathon
                  </span>
                  <span className="font-serif text-xl sm:text-2xl font-bold text-olive-600">
                    Top 40
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.2em] text-ink-400 uppercase">
                    Location
                  </span>
                  <span className="font-serif text-base sm:text-lg font-bold text-ink-900 flex items-center gap-1 mt-0.5">
                    <MapPin size={14} className="text-olive-600 shrink-0" />
                    <span className="truncate">Coimbatore</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons & Social Row */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="flex flex-wrap items-center justify-between gap-4"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="px-6 py-3 bg-olive-500 hover:bg-olive-600 text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase transition-all flex items-center gap-2 shadow-olive-sm"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight size={15} />
                  </a>

                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Midun_D_Resume.pdf"
                    className="px-5 py-3 border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white font-sans font-semibold text-xs tracking-[0.2em] uppercase transition-all flex items-center gap-2"
                  >
                    <FileDown size={15} />
                    <span>Resume</span>
                  </a>

                  <a
                    href="#contact"
                    className="px-4 py-3 border border-canvas-300 bg-canvas-100 hover:border-olive-500 text-ink-700 hover:text-olive-700 font-sans font-semibold text-xs tracking-[0.18em] uppercase transition-all flex items-center gap-1.5"
                  >
                    <Mail size={14} />
                    <span>Contact</span>
                  </a>
                </div>

                {/* Minimal Social Links */}
                <div className="flex items-center gap-2">
                  <a
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-canvas-300 bg-canvas-100 hover:border-olive-500 hover:bg-olive-500 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                    aria-label="GitHub Profile"
                    title="GitHub"
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 border border-canvas-300 bg-canvas-100 hover:border-olive-500 hover:bg-olive-500 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href={socials.email}
                    className="w-9 h-9 border border-canvas-300 bg-canvas-100 hover:border-olive-500 hover:bg-olive-500 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                    aria-label="Email Direct"
                    title="Email"
                  >
                    <Mail size={16} />
                  </a>
                  {socials.twitter && (
                    <a
                      href={socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 border border-canvas-300 bg-canvas-100 hover:border-olive-500 hover:bg-olive-500 hover:text-white text-ink-700 flex items-center justify-center transition-colors"
                      aria-label="Twitter Profile"
                      title="X / Twitter"
                    >
                      <Twitter size={16} />
                    </a>
                  )}
                </div>
              </motion.div>
            </div>

            {/* RIGHT PORTRAIT COLUMN WITH DIAGONAL OLIVE PANEL (5 Cols) */}
            <div className="lg:col-span-5 relative bg-canvas-150 min-h-[380px] sm:min-h-[440px] lg:min-h-full flex items-end justify-center overflow-hidden border-t lg:border-t-0 lg:border-l border-canvas-300">
              {/* Diagonal Olive Architectural Slab (Matches Slide 3, 11, 20) */}
              <div
                className="absolute inset-0 bg-olive-500/85 pointer-events-none"
                style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)' }}
              />
              {/* Subtle lighter diagonal inner plane */}
              <div
                className="absolute inset-0 bg-olive-600/35 pointer-events-none"
                style={{ clipPath: 'polygon(52% 0, 100% 0, 100% 100%, 24% 100%)' }}
              />

              {/* Background architectural vertical watermark word */}
              <div className="absolute top-6 right-5 font-serif text-xs tracking-[0.3em] text-white/80 uppercase pointer-events-none">
                {location}
              </div>

              {/* Clean Cutout Portrait rising naturally */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="relative z-10 w-full flex justify-center pt-10 px-4"
              >
                <img
                  src={profileImage}
                  alt={name}
                  className="h-[340px] sm:h-[400px] lg:h-[440px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(31,32,29,0.35)]"
                />
              </motion.div>

              {/* Floating Editorial Caption Strip */}
              <div className="absolute bottom-4 left-4 right-4 z-20 bg-canvas-50/95 backdrop-blur-sm border border-canvas-300 px-4 py-3 flex items-center justify-between shadow-editorial-sm">
                <div>
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-olive-600 uppercase">
                    STATUS • ACTIVE
                  </span>
                  <span className="font-serif text-xs sm:text-sm font-bold text-ink-900">
                    Open to Software & AI Opportunities
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-olive-500 animate-pulse shrink-0" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
