import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, projectsData } from '../../data/portfolioData';
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  FileDown,
  ArrowUpRight,
  ChevronRight,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { name, role, profileImage, socials, resumeUrl } = personalInfo;

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-0 flex flex-col justify-between bg-emerald-satin text-white overflow-hidden"
    >
      {/* Ambient Lantern Warm Spotlight & Animated Satin Shine Overlay */}
      <div
        className="absolute top-0 right-1/4 w-[640px] h-[520px] rounded-full blur-[140px] pointer-events-none animate-satin-pulse"
        style={{ background: 'radial-gradient(circle, rgba(242,184,107,0.22) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[400px] rounded-full blur-[130px] pointer-events-none animate-satin-pulse"
        style={{
          background: 'radial-gradient(circle, rgba(19,106,82,0.5) 0%, transparent 70%)',
          animationDelay: '2s',
        }}
      />

      {/* Floating Shimmering Champagne Bokeh Dots */}
      <div className="absolute top-32 left-20 w-2 h-2 rounded-full bg-apricot-300/80 blur-[0.5px] pointer-events-none animate-bokeh-float" />
      <div
        className="absolute top-44 left-32 w-5 h-5 rounded-full bg-apricot-300/25 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '1.2s', animationDuration: '7s' }}
      />
      <div
        className="absolute top-56 right-1/3 w-3 h-3 rounded-full bg-apricot-300/45 blur-[1px] pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '2.5s', animationDuration: '5.5s' }}
      />
      <div
        className="hidden sm:block absolute bottom-48 left-1/3 w-2.5 h-2.5 rounded-full bg-apricot-200/60 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '0.7s', animationDuration: '6.5s' }}
      />
      <div
        className="hidden lg:block absolute top-28 right-24 w-4 h-4 rounded-full bg-apricot-300/25 pointer-events-none animate-bokeh-float"
        style={{ animationDelay: '3s', animationDuration: '8s' }}
      />

      {/* Background Giant Subtle Monogram Watermark (Just like the translucent emblem in Screenshot 1) */}
      <div className="hidden lg:flex absolute inset-0 items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-serif italic font-bold text-[340px] text-white/[0.03] leading-none">
          m
        </span>
      </div>

      {/* Main Hero Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* LEFT BOTTOM LUXURY SERIF HERO BLOCK (Matching "Arabic But With A Twist") */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
            className="lg:col-span-6 pb-8 lg:pb-16 pt-6"
          >
            {/* Subtle Monogram Mark beside Name */}
            <div className="flex items-center gap-3 mb-4">
              <span className="font-serif italic text-2xl font-bold text-apricot-300 leading-none">
                m
              </span>
              <span className="h-[1px] w-10 bg-apricot-400/50" />
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-apricot-200 uppercase">
                Dr. N.G.P Institute of Technology
              </span>
            </div>

            {/* Slim High-Contrast Title-Case Serif Headline */}
            <h1 className="font-serif font-normal text-5xl sm:text-6xl md:text-7xl leading-[1.06] tracking-tight text-white mb-5">
              {name},
              <br />
              <span className="text-shimmer-gold">Code With A Purpose</span>
            </h1>

            <p className="font-sans text-sm sm:text-base text-emeraldLuxe-100/95 font-light max-w-lg leading-relaxed">
              {role}. Crafting intuitive web platforms and intelligent digital experiences.
            </p>

            {/* Thin Luminous Gold Horizon Rule with Traveling Light Gleam */}
            <div className="my-6 h-[1.5px] w-full max-w-md bg-gradient-to-r from-apricot-300 via-apricot-400/60 to-transparent line-gold-shimmer" />

            {/* Action Buttons with Glossy Specular Sheen */}
            <div className="flex flex-wrap items-center gap-3.5 mb-7">
              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Midun_D_Resume.pdf"
                className="px-6 py-3 rounded-lg btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-xs tracking-[0.16em] uppercase flex items-center gap-2"
              >
                <FileDown size={15} />
                <span>Resume</span>
              </a>

              <a
                href="#projects"
                className="px-6 py-3 rounded-lg glass-emerald-panel text-white hover:border-apricot-300 font-sans font-semibold text-xs tracking-[0.16em] uppercase transition-all flex items-center gap-2"
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={15} className="text-apricot-300" />
              </a>
            </div>

            {/* Social Strip */}
            <div className="flex items-center gap-2.5">
              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass-emerald-panel text-apricot-200 hover:text-white flex items-center justify-center transition-colors"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg glass-emerald-panel text-apricot-200 hover:text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={socials.email}
                className="w-9 h-9 rounded-lg glass-emerald-panel text-apricot-200 hover:text-white flex items-center justify-center transition-colors"
                aria-label="Email Direct"
              >
                <Mail size={16} />
              </a>
              {socials.twitter && (
                <a
                  href={socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg glass-emerald-panel text-apricot-200 hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Twitter Profile"
                >
                  <Twitter size={16} />
                </a>
              )}
            </div>
          </motion.div>

          {/* RIGHT CENTER PORTRAIT CUTOUT */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-6 relative flex justify-center lg:justify-end items-end"
          >
            {/* Warm Champagne Backlight Glow behind portrait */}
            <div
              className="absolute bottom-12 w-80 h-80 rounded-full blur-3xl pointer-events-none animate-satin-pulse"
              style={{ background: 'radial-gradient(circle, rgba(242,184,107,0.28) 0%, transparent 70%)' }}
            />

            <img
              src={profileImage}
              alt={name}
              className="relative z-10 h-[360px] sm:h-[430px] lg:h-[490px] w-auto object-contain object-bottom drop-shadow-[0_18px_38px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* FLOATING SIGNATURE PANEL AT BOTTOM RIGHT (Matching "Signature Flavours" Box) */}
      {/* ===================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-20 -mt-4 lg:-mt-16">
        <div className="lg:ml-auto lg:max-w-2xl glass-emerald-panel rounded-t-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif font-normal text-xl sm:text-2xl text-white">
              Signature Innovations
            </h2>
            {/* Pagination Dots like Screenshot 1 */}
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-apricot-300" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {projectsData.map((proj) => (
              <a
                key={proj.id}
                href="#projects"
                className="group relative rounded-xl overflow-hidden border border-apricot-300/35 bg-emeraldLuxe-950/70 p-2 flex items-center gap-2.5 hover:border-apricot-300 transition-all"
              >
                <img
                  src={proj.thumbnail}
                  alt={proj.title}
                  className="w-12 h-12 rounded-lg object-cover shrink-0 border border-apricot-300/40"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-sm font-medium text-white truncate group-hover:text-apricot-200">
                    {proj.title}
                  </p>
                  <span className="text-[10px] font-sans text-apricot-300 flex items-center gap-0.5">
                    <span>{proj.category}</span>
                    <ChevronRight size={10} />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
