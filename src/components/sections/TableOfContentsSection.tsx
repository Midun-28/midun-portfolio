import React from 'react';
import { motion } from 'framer-motion';
import { SectionHeading } from '../common/SectionHeading';
import {
  User,
  BarChart3,
  Cpu,
  FolderKanban,
  Clock,
  Award,
  Landmark,
  Mail,
} from 'lucide-react';

export const TableOfContentsSection: React.FC = () => {
  const chapters = [
    {
      num: '01',
      title: 'About Me',
      desc: 'Career objective, academic path, and craft behind clean software.',
      href: '#about',
      icon: <User size={18} className="text-olive-600" />,
    },
    {
      num: '02',
      title: 'Behind The Works',
      desc: 'Core competency breakdown across full stack, AI, and algorithms.',
      href: '#competencies',
      icon: <BarChart3 size={18} className="text-olive-600" />,
    },
    {
      num: '03',
      title: 'Technical Skills',
      desc: 'Verified programming languages, web stacks, and AI workflows.',
      href: '#skills',
      icon: <Cpu size={18} className="text-olive-600" />,
    },
    {
      num: '04',
      title: 'Latest Projects',
      desc: 'Ai-Campus Assist, Alumni Management System, and Vaanga Bro.',
      href: '#projects',
      icon: <FolderKanban size={18} className="text-olive-600" />,
    },
    {
      num: '05',
      title: 'Our History',
      desc: 'Chronological progression from schooling in Karaikudi to B.E. CSE.',
      href: '#experience',
      icon: <Clock size={18} className="text-olive-600" />,
    },
    {
      num: '06',
      title: 'Honors & Certs',
      desc: 'MSME Hackathon Top 40, NPTEL Elite Silver, and IIT Bombay.',
      href: '#experience',
      icon: <Award size={18} className="text-olive-600" />,
    },
    {
      num: '07',
      title: 'My Roots',
      desc: 'Chettinad heritage, Jallikattu spirit, and architectural discipline.',
      href: '#roots',
      icon: <Landmark size={18} className="text-olive-600" />,
    },
    {
      num: '08',
      title: 'Contact Info',
      desc: 'Direct inbox dispatch, Coimbatore base, and downloadable resume.',
      href: '#contact',
      icon: <Mail size={18} className="text-olive-600" />,
    },
  ];

  const handleJump = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="contents"
      className="relative py-20 bg-canvas-50 border-y border-canvas-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="PORTFOLIO INDEX"
          title="TABLE OF CONTENT"
          subtitle="Structured chapters summarizing academic background, engineering works, milestones, and heritage."
        />

        {/* 4x2 Clean Grid matching Slide 2 of the Furniturism Template */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {chapters.map((item, idx) => (
            <motion.button
              key={item.num}
              type="button"
              onClick={() => handleJump(item.href)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className="group text-left bg-canvas-100 border border-canvas-300 hover:border-olive-500 hover:bg-canvas-50 p-6 transition-all duration-300 shadow-editorial-sm hover:shadow-editorial-md flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2 bg-canvas-50 border border-canvas-300 group-hover:border-olive-400 transition-colors">
                    {item.icon}
                  </span>
                  <span className="font-mono text-xs text-ink-400 group-hover:text-olive-600 transition-colors">
                    {item.num}
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-ink-900 uppercase tracking-wider group-hover:text-olive-700 transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-ink-500 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-canvas-300/70 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] text-olive-600 uppercase">
                <span>View Section</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};
