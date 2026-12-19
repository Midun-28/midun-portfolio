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
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState<number | null>(null);
  const { competencyMeters, areasOfInterest, editorialPortrait, socials, name } = personalInfo;

  const toggleCategory = (idx: number) => {
    setSelectedCategoryIndex((prev) => (prev === idx ? null : idx));
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming':
        return <Code size={18} className="text-olive-600" />;
      case 'Web Development':
        return <Layout size={18} className="text-olive-600" />;
      case 'AI & Emerging Tech':
        return <Sparkles size={18} className="text-olive-600" />;
      default:
        return <Wrench size={18} className="text-olive-600" />;
    }
  };

  return (
    <section
      id="skills"
      className="relative py-24 bg-canvas-50 border-b border-canvas-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ============================================================== */}
        {/* PART A: "BEHIND OUR WORKS" COMPETENCY METERS (SLIDE 23 STYLE)  */}
        {/* ============================================================== */}
        <div id="competencies" className="mb-20 scroll-mt-24">
          <div className="bg-canvas-100 border border-canvas-300 shadow-editorial-md overflow-hidden">
            {/* Top Olive Corner Diagonal Header Bar */}
            <div className="relative flex items-center justify-between px-6 sm:px-10 py-4 bg-canvas-50 border-b border-canvas-300">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.24em] text-olive-600 uppercase">
                  02 • COMPETENCY PROFILE
                </span>
              </div>
              <div className="flex items-center gap-2 text-ink-600">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-olive-600 transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={15} />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-olive-600 transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href={socials.email}
                  className="hover:text-olive-600 transition-colors"
                  aria-label="Email"
                >
                  <Mail size={15} />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Monochrome/Editorial Portrait Column */}
              <div className="lg:col-span-4 relative bg-canvas-150 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-canvas-300">
                <div className="relative overflow-hidden border border-canvas-300 bg-white">
                  <img
                    src={editorialPortrait}
                    alt={name}
                    className="w-full h-72 object-cover object-top scale-[1.03] filter grayscale contrast-110 hover:grayscale-0 transition-all duration-700"
                  />
                  {/* Diagonal olive accent corner */}
                  <div
                    className="absolute bottom-0 right-0 w-16 h-16 bg-olive-500/90 pointer-events-none"
                    style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
                  />
                </div>
                <div className="mt-4 pt-3 border-t border-canvas-300 flex items-baseline justify-between">
                  <div>
                    <p className="font-serif italic text-xl font-semibold text-ink-900">
                      {name}
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.2em] text-olive-600 uppercase">
                      Full Stack & AI Engineer
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-400">2024—2028</span>
                </div>
              </div>

              {/* Right Progress Meters & Area of Interest */}
              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between bg-canvas-50">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.28em] text-olive-600 uppercase mb-1">
                    CORE CAPABILITIES
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold text-ink-900 uppercase tracking-wider mb-6">
                    BEHIND THE WORKS
                  </h3>

                  {/* Horizontal Progress Bars matching Slide 23 */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-8">
                    {competencyMeters.map((meter, mIdx) => (
                      <motion.div
                        key={meter.label}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: mIdx * 0.08 }}
                      >
                        <div className="flex items-baseline justify-between mb-1">
                          <span className="font-serif font-bold text-sm text-ink-900">
                            {meter.label}
                          </span>
                          <span className="font-mono text-xs font-semibold text-olive-600">
                            {meter.percentage}%
                          </span>
                        </div>
                        <p className="font-sans text-[11px] text-ink-500 mb-2">
                          {meter.subtitle}
                        </p>
                        <div className="w-full h-2 bg-canvas-200 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${meter.percentage}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: 'easeOut' }}
                            className="h-full bg-olive-500"
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Area of Interest Strip (Direct from Resume Page 2) */}
                <div className="pt-5 border-t border-canvas-300">
                  <span className="block font-mono text-[10px] tracking-[0.24em] text-ink-500 uppercase mb-3">
                    Areas of Interest
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {areasOfInterest.map((area) => (
                      <span
                        key={area}
                        className="px-3 py-1 bg-olive-50 border border-olive-200 text-olive-800 font-sans text-xs font-medium"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* PART B: STRUCTURED TECHNICAL SKILL MATRIX                      */}
        {/* ============================================================== */}
        <SectionHeading
          number="03"
          eyebrow="TECHNICAL REPERTOIRE"
          title="SKILLS & STACK"
          subtitle="Hands-on proficiency across programming languages, full-stack frameworks, generative AI workflows, and collaborative discipline."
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
                  onClick={() => toggleCategory(idx)}
                  accentPosition="top"
                  className={`p-6 sm:p-8 h-full flex flex-col justify-between cursor-pointer ${
                    isSelected ? 'ring-2 ring-olive-500/50' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-4 border-b border-canvas-300">
                      <div className="flex items-center gap-3">
                        <span className="p-2.5 bg-olive-50 border border-olive-200">
                          {getCategoryIcon(categoryGroup.category)}
                        </span>
                        <div>
                          <h3 className="font-serif text-lg sm:text-xl font-bold text-ink-900 uppercase tracking-wide">
                            {categoryGroup.category}
                          </h3>
                          {categoryGroup.tamilCategoryName && (
                            <p className="font-tamil text-xs text-olive-600">
                              {categoryGroup.tamilCategoryName}
                            </p>
                          )}
                        </div>
                      </div>

                      <span className="font-mono text-[11px] px-2.5 py-1 bg-canvas-150 border border-canvas-300 text-ink-700">
                        {categoryGroup.skills.length} Skills
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-ink-500 mb-5 leading-relaxed">
                      {categoryGroup.description}
                    </p>

                    <div className="space-y-3">
                      {categoryGroup.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="p-3.5 bg-canvas-100 border border-canvas-300 hover:border-olive-400 transition-colors flex items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-2.5">
                            <CheckCircle2 size={16} className="text-olive-600 shrink-0 mt-0.5" />
                            <div>
                              <p className="font-mono text-sm font-semibold text-ink-900">
                                {skill.name}
                              </p>
                              {skill.experienceNote && (
                                <p className="font-sans text-[11px] text-ink-500 mt-0.5">
                                  {skill.experienceNote}
                                </p>
                              )}
                            </div>
                          </div>

                          <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 bg-white border border-canvas-300 text-olive-700 font-semibold">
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
