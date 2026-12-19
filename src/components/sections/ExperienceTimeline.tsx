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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'education':
        return <GraduationCap size={18} className="text-apricot-600" />;
      case 'achievement':
        return <Trophy size={18} className="text-apricot-600" />;
      case 'workshop':
        return <Compass size={18} className="text-apricot-600" />;
      case 'certification':
        return <Award size={18} className="text-apricot-600" />;
      default:
        return <Briefcase size={18} className="text-apricot-600" />;
    }
  };

  return (
    <section
      id="experience"
      className="relative py-24 bg-cream-150 border-b border-cream-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="OUR CHRONOLOGICAL JOURNEY"
          title="Milestones & Education"
          subtitle="A transparent path across university engineering, Java full-stack training, national hackathons, and technical certifications."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs font-semibold tracking-wider uppercase transition-all ${
                filter === cat.id
                  ? 'btn-gold-sheen text-emeraldLuxe-950'
                  : 'bg-white border border-cream-300 text-charcoal-700 hover:border-emeraldLuxe-700 hover:text-emeraldLuxe-800 shadow-sm'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Left Emerald Rule Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-emeraldLuxe-700/25 space-y-6 max-w-5xl mx-auto">
          {filteredItems.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative"
            >
              {/* Glossy Apricot Node */}
              <div className="absolute -left-[33px] sm:-left-[49px] top-6 w-4 h-4 rounded-full bg-white border-2 border-apricot-500 flex items-center justify-center shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emeraldLuxe-800" />
              </div>

              <EditorialCard variant="white" className="p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="p-2.5 rounded-xl bg-cream-150 border border-cream-200 shrink-0">
                      {getCategoryIcon(item.category)}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-normal text-charcoal-900">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-emeraldLuxe-800 font-medium">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {item.highlight && (
                      <span className="px-3 py-1 rounded-full btn-gold-sheen text-emeraldLuxe-950 font-sans font-bold text-[11px] tracking-wide">
                        {item.highlight}
                      </span>
                    )}
                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emeraldLuxe-800 text-white font-mono text-xs">
                      <Calendar size={12} className="text-apricot-300" />
                      <span>{item.period}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 mt-4 pt-3 border-t border-cream-200">
                  {item.description.map((desc, dIdx) => (
                    <div
                      key={dIdx}
                      className="flex items-start gap-2.5 font-sans text-xs sm:text-sm text-charcoal-600 leading-relaxed"
                    >
                      <CheckCircle2 size={15} className="text-emeraldLuxe-700 shrink-0 mt-0.5" />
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
