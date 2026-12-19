import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import {
  GraduationCap,
  Compass,
  BrainCircuit,
  Target,
  Languages,
  Activity,
  Quote,
} from 'lucide-react';

export const AboutSection: React.FC = () => {
  const { bioParagraphs, careerObjective, editorialPortrait, languages, extracurriculars, name } =
    personalInfo;

  const editorialPillars = [
    {
      icon: <GraduationCap size={19} className="text-olive-600" />,
      title: 'Foundational Education',
      description:
        'Pursuing B.E. Computer Science Engineering at Dr. N.G.P Institute of Technology, Coimbatore (CGPA: 7.7), grounded in algorithms and systems design.',
    },
    {
      icon: <Compass size={19} className="text-olive-600" />,
      title: 'Development Journey',
      description:
        'Trained in Java Full Stack at Live Stream Technologies, certified in Python, Django, and Cloud Computing. Top 40 finalist at MSME Hackathon 2025.',
    },
    {
      icon: <BrainCircuit size={19} className="text-olive-600" />,
      title: 'Full Stack & AI Focus',
      description:
        'Connecting responsive React and Django applications with practical Generative AI capabilities and workflow automation.',
    },
    {
      icon: <Target size={19} className="text-olive-600" />,
      title: 'Problem-Solving Mindset',
      description:
        'Engineering software that is structurally clean, durable, modular, and directly resolves real community needs.',
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 bg-canvas-100 border-b border-canvas-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          number="01"
          eyebrow="ABOUT THE STORY OF"
          title="ENGINEERING WITH PURPOSE"
          subtitle="A balanced commitment to software engineering fundamentals, architectural clarity, and continuous technological growth."
        />

        {/* Slide 11 & 12 Style Editorial Story Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Left Olive Architectural Visual & Career Objective Panel (5 Cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col bg-olive-600 text-white shadow-editorial-md overflow-hidden"
          >
            {/* Top Portrait with Diagonal Cut */}
            <div className="relative h-72 sm:h-80 overflow-hidden bg-olive-800">
              <img
                src={editorialPortrait}
                alt={name}
                className="w-full h-full object-cover object-top scale-[1.03] filter contrast-105"
              />
              <div
                className="absolute bottom-0 left-0 right-0 h-16 bg-olive-600 pointer-events-none"
                style={{ clipPath: 'polygon(0 75%, 100% 0, 100% 100%, 0% 100%)' }}
              />
            </div>

            {/* Career Objective Box from Resume */}
            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-olive-100 font-mono text-[10px] tracking-[0.26em] uppercase mb-3">
                  <Quote size={13} />
                  <span>Career Objective</span>
                </div>
                <p className="font-serif italic text-base sm:text-lg leading-relaxed text-white/95">
                  "{careerObjective}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-[11px] font-mono text-olive-100 uppercase tracking-widest">
                <span>Midun D</span>
                <span>B.E. CSE • Dr. N.G.P. iTech</span>
              </div>
            </div>
          </motion.div>

          {/* Right White Editorial Narrative & 4 Pillars (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <EditorialCard className="p-7 sm:p-9" accentPosition="top">
              <h3 className="font-serif text-2xl font-bold text-ink-900 uppercase tracking-wide mb-4">
                The Craft Behind The Code
              </h3>
              <div className="space-y-4 font-sans text-sm sm:text-base text-ink-600 leading-relaxed">
                {bioParagraphs.map((paragraph, index) => (
                  <p key={index} className="pl-4 border-l-2 border-olive-400">
                    {paragraph}
                  </p>
                ))}
              </div>
            </EditorialCard>

            {/* 2x2 Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {editorialPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <EditorialCard className="p-5 h-full" accentPosition="left">
                    <div className="flex items-start gap-3">
                      <span className="p-2 bg-olive-50 border border-olive-200 shrink-0">
                        {pillar.icon}
                      </span>
                      <div>
                        <h4 className="font-serif font-bold text-ink-900 text-sm uppercase tracking-wider">
                          {pillar.title}
                        </h4>
                        <p className="font-sans text-xs text-ink-500 mt-1.5 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </EditorialCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Profile Details Strip: Languages & Extra-Curriculars (Exact from Resume) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <EditorialCard className="p-6" accentPosition="corner">
            <div className="flex items-center gap-2.5 mb-4">
              <Languages size={18} className="text-olive-600" />
              <h4 className="font-serif text-base font-bold text-ink-900 uppercase tracking-wider">
                Languages Spoken
              </h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {languages.map((item) => (
                <div
                  key={item.language}
                  className="p-3.5 bg-canvas-100 border border-canvas-300 flex items-center justify-between"
                >
                  <span className="font-sans text-sm font-semibold text-ink-900">
                    {item.language}
                  </span>
                  <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 bg-olive-50 text-olive-700 border border-olive-200">
                    {item.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </EditorialCard>

          <EditorialCard className="p-6" accentPosition="corner">
            <div className="flex items-center gap-2.5 mb-4">
              <Activity size={18} className="text-olive-600" />
              <h4 className="font-serif text-base font-bold text-ink-900 uppercase tracking-wider">
                Extra-Curricular Activities
              </h4>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {extracurriculars.map((activity) => (
                <span
                  key={activity}
                  className="px-3.5 py-2 bg-canvas-100 border border-canvas-300 font-sans text-xs font-medium text-ink-700"
                >
                  • {activity}
                </span>
              ))}
            </div>
          </EditorialCard>
        </div>
      </div>
    </section>
  );
};
