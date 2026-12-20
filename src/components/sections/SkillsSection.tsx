import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { personalInfo, skillsData } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import {
  Code,
  Layout,
  Sparkles,
  Wrench,
  CheckCircle2,
  Phone,
  FileDown,
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number | null>(null);
  const { competencyMeters, areasOfInterest, profileImage, resumeUrl, phone, name } =
    personalInfo;

  const toggleCategory = (idx: number) => {
    setSelectedCategoryIndex((prev) => (prev === idx ? null : idx));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming':
        return <Code size={18} className="text-apricot-600" />;
      case 'Web Development':
        return <Layout size={18} className="text-apricot-600" />;
      case 'AI & Emerging Tech':
        return <Sparkles size={18} className="text-apricot-600" />;
      default:
        return <Wrench size={18} className="text-apricot-600" />;
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-white border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* PART A: SCREENSHOT 4 INSPIRED SUNBURST QUALITY SPREAD          */}
        {/* ============================================================== */}
        <div id="competencies" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-24 scroll-mt-24">
          {/* Left Sunburst Emerald Showcase Card (Matching Screenshot 4 visual frame) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl overflow-hidden bg-radial-sunburst border border-cream-300/80 shadow-luxe-md pt-8 px-6 pb-0 card-auto-gleam">
              {/* Decorative concentric ray lines inspired by Screenshot 4 background */}
              <svg
                className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
                viewBox="0 0 600 420"
                fill="none"
              >
                <circle cx="80" cy="40" r="140" stroke="#C97E2B" strokeWidth="1" />
                <circle cx="80" cy="40" r="220" stroke="#C97E2B" strokeWidth="1" />
                <circle cx="80" cy="40" r="300" stroke="#C97E2B" strokeWidth="1" />
                <circle cx="80" cy="40" r="380" stroke="#C97E2B" strokeWidth="1" />
              </svg>

              {/* Top Left Emblem Seal */}
              <div className="relative z-10 flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-emeraldLuxe-800 text-apricot-300 font-serif italic font-bold flex items-center justify-center text-sm shadow-sm">
                    m
                  </span>
                  <span className="font-serif text-sm font-medium text-emeraldLuxe-900">
                    Midun D
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full bg-white/85 backdrop-blur-sm border border-cream-300 font-sans text-[11px] font-semibold text-emeraldLuxe-800">
                  Coimbatore, India
                </span>
              </div>

              {/* Clean Cutout Portrait + Bottom Emerald Banner Bar (Matches green collared team ribbon) */}
              <div className="relative z-10 flex flex-col items-center">
                <img
                  src={profileImage}
                  alt={name}
                  className="h-72 sm:h-80 w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(6,44,34,0.22)]"
                />
                <div className="w-[115%] bg-emerald-satin py-3.5 px-6 flex items-center justify-around text-apricot-200/80 font-serif italic text-lg border-t border-apricot-300/40">
                  <span>m</span>
                  <span>Python</span>
                  <span>•</span>
                  <span>React</span>
                  <span>•</span>
                  <span>Gen AI</span>
                  <span>m</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative + Meters + Glossy Dual CTA matching Screenshot 4 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-sans font-semibold tracking-[0.22em] text-apricot-600 uppercase mb-2">
              WHAT MAKES MY WORK SPECIAL
            </p>
            <h2 className="font-serif font-normal text-4xl sm:text-5xl text-charcoal-900 leading-[1.1] mb-4">
              Code Quality, Craft &amp; Reliability
            </h2>
            <p className="font-sans text-sm sm:text-base text-charcoal-600 leading-relaxed mb-6">
              With strong core fundamentals in C, Python, Java with Data Structures, and modern
              full-stack engineering, every application balances clear architecture with speed.
            </p>

            {/* Clean Competency Meters */}
            <div className="space-y-4 mb-6">
              {competencyMeters.map((meter, mIdx) => (
                <div key={meter.label}>
                  <div className="flex items-baseline justify-between mb-1">
                    <span className="font-sans text-sm font-semibold text-charcoal-900">
                      {meter.label}
                    </span>
                    <span className="font-mono text-xs font-semibold text-apricot-600">
                      {meter.percentage}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-cream-150 overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${meter.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: mIdx * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-emeraldLuxe-800 via-emeraldLuxe-600 to-apricot-400 progress-bar-shine"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Area of Interest Chips */}
            <div className="flex flex-wrap gap-2 mb-7">
              {areasOfInterest.map((area) => (
                <span
                  key={area}
                  className="px-3 py-1 rounded-full bg-cream-150 border border-cream-200 text-emeraldLuxe-900 font-sans text-xs font-medium"
                >
                  {area}
                </span>
              ))}
            </div>

            {/* Screenshot 4 Twin Rounded CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`tel:${phone?.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-cream-150 border border-cream-200 hover:border-apricot-400 shadow-luxe-sm transition-all"
              >
                <span className="w-8 h-8 rounded-lg btn-gold-sheen text-white flex items-center justify-center">
                  <Phone size={14} />
                </span>
                <span className="font-sans text-sm font-medium text-charcoal-900">
                  {phone}
                </span>
              </a>

              <a
                href={resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Midun_D_Resume.pdf"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cream-150 to-white border border-cream-300 hover:border-emeraldLuxe-700 text-charcoal-900 font-sans font-bold text-xs tracking-[0.12em] uppercase shadow-luxe-sm transition-all flex items-center gap-2"
              >
                <FileDown size={14} className="text-emeraldLuxe-800" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* ============================================================== */}
        {/* PART B: 4-PILLAR TECHNICAL REPERTOIRE                          */}
        {/* ============================================================== */}
        <SectionHeading
          eyebrow="VERIFIED SKILLS & TOOLS"
          title="Technical Stack"
          subtitle="Hands-on capabilities across programming languages, full-stack frameworks, generative AI concepts, and leadership."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillsData.map((categoryGroup, idx) => {
            const isSelected = selectedCategoryIndex === idx;

            return (
              <motion.div
                key={categoryGroup.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <EditorialCard
                  variant="cream"
                  onClick={() => toggleCategory(idx)}
                  className={`p-6 sm:p-8 h-full flex flex-col justify-between cursor-pointer ${
                    isSelected ? 'ring-2 ring-apricot-400' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-cream-300">
                      <div className="flex items-center gap-3">
                        <span className="p-2.5 rounded-xl bg-white border border-cream-200 shadow-sm">
                          {getCategoryIcon(categoryGroup.category)}
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-medium text-charcoal-900">
                            {categoryGroup.category}
                          </h3>
                          {categoryGroup.tamilCategoryName && (
                            <p className="font-tamil text-xs text-emeraldLuxe-700">
                              {categoryGroup.tamilCategoryName}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="font-sans text-xs font-semibold px-3 py-1 rounded-full bg-emeraldLuxe-800 text-apricot-200">
                        {categoryGroup.skills.length} Tech
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-charcoal-600 mb-5 leading-relaxed">
                      {categoryGroup.description}
                    </p>

                    <div className="space-y-3">
                      {categoryGroup.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="p-3.5 rounded-xl bg-white border border-cream-200 hover:border-apricot-400 transition-colors flex items-center justify-between gap-3 shadow-sm"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={16}
                              className="text-emeraldLuxe-700 shrink-0 mt-0.5"
                            />
                            <div>
                              <p className="font-mono text-sm font-semibold text-charcoal-900">
                                {skill.name}
                              </p>
                              {skill.experienceNote && (
                                <p className="font-sans text-[11px] text-charcoal-500 mt-0.5">
                                  {skill.experienceNote}
                                </p>
                              )}
                            </div>
                          </div>

                          <span className="shrink-0 font-sans text-[11px] font-semibold px-3 py-1 rounded-full btn-gold-sheen text-emeraldLuxe-950">
                            {skill.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </EditorialCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
