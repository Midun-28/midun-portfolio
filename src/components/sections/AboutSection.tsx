import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import { EditorialCard } from '../common/EditorialCard';
import { ChevronRight, Languages, Activity, FileDown } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const {
    bioParagraphs,
    careerObjective,
    editorialPortrait,
    languages,
    extracurriculars,
    resumeUrl,
    name,
  } = personalInfo;

  // 4 concise bullet highlights matching Screenshot 2's 2x2 apricot chevron grid
  const quickHighlights = [
    'B.E. CSE at Dr. N.G.P. iTech (CGPA 7.7)',
    'Java Full Stack Internship Trained',
    'Top 40 Teams – MSME Hackathon 2025',
    'Full Stack Web & Generative AI',
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-cream-150 border-b border-cream-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* MAIN WELCOME SPREAD MATCHING SCREENSHOT 2 ("Welcome To...")    */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-16">
          {/* Left Fluted Emerald Arch Portrait Card (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-luxe-lg bg-fluted-emerald border border-apricot-400/35 p-6 sm:p-7 card-auto-gleam">
              {/* Warm ambient top lantern glow */}
              <div
                className="absolute -top-12 right-6 w-44 h-44 rounded-full blur-2xl pointer-events-none animate-satin-pulse"
                style={{ background: 'radial-gradient(circle, rgba(242,184,107,0.38) 0%, transparent 70%)' }}
              />

              {/* Rounded Portrait Frame */}
              <div className="relative rounded-xl overflow-hidden bg-cream-100 border border-apricot-300/40 shadow-md">
                <img
                  src={editorialPortrait}
                  alt={name}
                  className="w-full h-80 sm:h-96 object-cover object-top scale-[1.03]"
                />
                {/* Bottom subtle cursive signature seal matching "Majlis" wall signature */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emeraldLuxe-950/90 via-emeraldLuxe-900/50 to-transparent p-5 flex items-end justify-between">
                  <div>
                    <p className="font-serif italic text-2xl text-apricot-300 leading-none">
                      Midun D
                    </p>
                    <p className="font-sans text-[10px] tracking-[0.2em] text-white/85 uppercase mt-1">
                      B.E. Computer Science Engineering
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-full border border-apricot-300/60 bg-emeraldLuxe-900/80 flex items-center justify-center font-serif italic text-apricot-200 font-bold text-base">
                    m
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Welcome Content matching Screenshot 2 Right Column (7 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-sans font-semibold tracking-[0.22em] text-apricot-600 uppercase mb-2">
              A LEGACY OF ENGINEERING
            </p>

            <h2 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal-900 leading-[1.1] mb-5">
              Welcome To Midun's Portfolio
            </h2>

            <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed mb-4">
              {careerObjective}
            </p>

            <p className="font-sans text-sm text-charcoal-600/90 leading-relaxed">
              {bioParagraphs[1]}
            </p>

            {/* Hairline Divider */}
            <div className="h-[1px] bg-cream-300 my-6" />

            {/* 2x2 Apricot Circular Chevron Bullets (Exact replica of Screenshot 2 bullets!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 mb-7">
              {quickHighlights.map((text) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full btn-gold-sheen text-white flex items-center justify-center shrink-0">
                    <ChevronRight size={14} strokeWidth={2.5} />
                  </span>
                  <span className="font-sans text-sm font-medium text-charcoal-800">
                    {text}
                  </span>
                </div>
              ))}
            </div>

            {/* Signature Rounded Emerald Action Bar with Glossy Apricot Button (Screenshot 2 signature element!) */}
            <div className="rounded-xl bg-emerald-satin p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-luxe-md card-gloss-shine">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="#skills"
                  className="px-6 py-3 rounded-lg btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-xs tracking-[0.14em] uppercase"
                >
                  Know More About Me
                </a>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Midun_D_Resume.pdf"
                  className="px-5 py-3 rounded-lg border border-apricot-300/45 text-white hover:bg-white/10 font-sans font-semibold text-xs tracking-[0.14em] uppercase transition-colors flex items-center gap-1.5"
                >
                  <FileDown size={14} className="text-apricot-300" />
                  <span>Resume</span>
                </a>
              </div>

              <span className="hidden sm:inline-block font-serif italic text-lg text-apricot-200/90 pr-2">
                Full Stack & AI
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Clean Bio Story + Languages & Extra-Curricular Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <EditorialCard variant="white" className="lg:col-span-6 p-7">
            <h3 className="font-serif text-2xl font-medium text-charcoal-900 mb-4">
              The Craft Behind The Code
            </h3>
            <div className="space-y-3 font-sans text-sm text-charcoal-600 leading-relaxed">
              {bioParagraphs.map((paragraph, idx) => (
                <p key={idx} className="pl-3.5 border-l-2 border-apricot-400">
                  {paragraph}
                </p>
              ))}
            </div>
          </EditorialCard>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <EditorialCard variant="white" className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="p-2 rounded-lg bg-cream-150 text-apricot-600">
                    <Languages size={18} />
                  </span>
                  <h4 className="font-serif text-xl font-medium text-charcoal-900">
                    Languages
                  </h4>
                </div>
                <div className="space-y-3">
                  {languages.map((item) => (
                    <div
                      key={item.language}
                      className="p-3 rounded-xl bg-cream-150 border border-cream-200 flex items-center justify-between"
                    >
                      <span className="font-sans text-sm font-semibold text-charcoal-900">
                        {item.language}
                      </span>
                      <span className="text-[11px] font-sans font-semibold px-2.5 py-0.5 rounded-full bg-emeraldLuxe-800 text-apricot-200">
                        {item.proficiency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="font-tamil text-xs text-emeraldLuxe-700 mt-4 pt-3 border-t border-cream-200">
                தமிழ் • English Communication
              </p>
            </EditorialCard>

            <EditorialCard variant="emerald" className="p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-4">
                  <span className="p-2 rounded-lg bg-white/10 text-apricot-300">
                    <Activity size={18} />
                  </span>
                  <h4 className="font-serif text-xl font-medium text-white">
                    Extra-Curricular
                  </h4>
                </div>
                <ul className="space-y-2.5">
                  {extracurriculars.map((activity) => (
                    <li
                      key={activity}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-emeraldLuxe-100 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-apricot-300 mt-2 shrink-0" />
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-white/15 text-[11px] font-sans text-apricot-200">
                Campus Athletics & Community Service
              </div>
            </EditorialCard>
          </div>
        </div>
      </div>
    </section>
  );
};
