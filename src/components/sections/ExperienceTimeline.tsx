import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { timelineData } from '../../data/portfolioData';
import { SectionHeading } from '../common/SectionHeading';
import { EditorialCard } from '../common/EditorialCard';
import {
  GraduationCap,
  Briefcase,
  Award,
  Trophy,
  Calendar,
  CheckCircle2,
  Compass,
} from 'lucide-react';

export const ExperienceTimeline: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Milestones' },
    { id: 'education', label: 'Education' },
    { id: 'experience', label: 'Experience' },
    { id: 'achievement', label: 'Achievements' },
    { id: 'certification', label: 'Certifications' },
  ];

  const filteredItems =
    filter === 'all'
      ? timelineData
      : timelineData.filter((item) => item.category === filter);

  // 4-step olive band overview modeled directly on Slide 14 ("OUR SHORT HISTORY")
  const historyHighlights = [
    {
      year: '2020 — 2024',
      title: 'Schooling Foundation',
      detail: 'HSC 76.8% & SSLC 69.2% at Alagappa Matriculation, Karaikudi.',
    },
    {
      year: '2024',
      title: 'Full Stack & Certifications',
      detail: 'Live Stream Java Full Stack Internship, NPTEL Elite Silver & IIT Bombay.',
    },
    {
      year: '2024 — 2028',
      title: 'B.E. Computer Science',
      detail: 'Dr. N.G.P Institute of Technology, Coimbatore (CGPA: 7.7).',
    },
    {
      year: '2025',
      title: 'National Hackathon Recognition',
      detail: 'Selected among Top 40 Teams at the national MSME Hackathon 2025.',
    },
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'education':
        return <GraduationCap size={18} className="text-olive-600" />;
      case 'achievement':
        return <Trophy size={18} className="text-olive-600" />;
      case 'workshop':
        return <Compass size={18} className="text-olive-600" />;
      case 'certification':
        return <Award size={18} className="text-olive-600" />;
      default:
        return <Briefcase size={18} className="text-olive-600" />;
    }
  };

  return (
    <section
      id="experience"
      className="relative py-24 bg-canvas-50 border-b border-canvas-300"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          number="05"
          eyebrow="OUR SHORT HISTORY"
          title="TIMELINE & MILESTONES"
          subtitle="A chronological record of academic education, internship training, national hackathons, and verified technical certifications."
        />

        {/* Slide 14 Signature Olive Horizontal Band ("OUR SHORT HISTORY") */}
        <div className="bg-olive-600 p-6 sm:p-8 mb-14 shadow-editorial-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {historyHighlights.map((h) => (
              <div
                key={h.title}
                className="bg-canvas-50 p-5 flex flex-col justify-between border border-canvas-300"
              >
                <div>
                  <span className="inline-block font-mono text-[10px] tracking-[0.2em] text-olive-700 bg-olive-50 border border-olive-200 px-2 py-0.5 uppercase mb-2.5">
                    {h.year}
                  </span>
                  <h3 className="font-serif text-base font-bold text-ink-900">
                    {h.title}
                  </h3>
                  <p className="font-sans text-xs text-ink-500 mt-1.5 leading-relaxed">
                    {h.detail}
                  </p>
                </div>
                <div className="mt-4 h-[2px] w-8 bg-olive-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 font-sans text-xs tracking-[0.18em] uppercase transition-all border ${
                filter === cat.id
                  ? 'bg-olive-500 border-olive-500 text-white font-semibold shadow-olive-sm'
                  : 'bg-canvas-100 border-canvas-300 text-ink-700 hover:border-olive-500 hover:text-olive-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Architectural Left-Rule Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-olive-300 space-y-6 max-w-5xl mx-auto">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Timeline Node Marker */}
              <div className="absolute -left-[33px] sm:-left-[49px] top-5 w-4 h-4 bg-canvas-50 border-2 border-olive-600 flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-olive-600" />
              </div>

              <EditorialCard accentPosition="left" className="p-6 sm:p-7 pl-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-olive-50 border border-olive-200 shrink-0">
                      {getCategoryIcon(item.category)}
                    </span>
                    <div>
                      <h3 className="font-serif text-base sm:text-lg font-bold text-ink-900 uppercase tracking-wide">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-olive-700 font-medium">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {item.highlight && (
                      <span className="px-2.5 py-1 bg-olive-50 border border-olive-200 text-olive-800 font-mono text-[11px] uppercase tracking-wider font-semibold">
                        {item.highlight}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 px-2.5 py-1 bg-canvas-100 border border-canvas-300 text-ink-600 font-mono text-xs">
                      <Calendar size={12} className="text-olive-600" />
                      <span>{item.period}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-4 pt-3 border-t border-canvas-300/70">
                  {item.description.map((desc, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-ink-600 leading-relaxed"
                    >
                      <CheckCircle2 size={14} className="text-olive-600 shrink-0 mt-0.5" />
                      <span>{desc}</span>
                    </div>
                  ))}
                </div>
              </EditorialCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
