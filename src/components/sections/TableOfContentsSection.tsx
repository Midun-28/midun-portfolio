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
      desc: 'Career objective, academic path, and engineering discipline.',
      href: '#about',
      icon: <User size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '02',
      title: 'Core Strengths',
      desc: 'Competency metrics across Full Stack, Python, AI, and algorithms.',
      href: '#competencies',
      icon: <BarChart3 size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '03',
      title: 'Technical Stack',
      desc: 'Verified languages, web frameworks, and Gen AI workflows.',
      href: '#skills',
      icon: <Cpu size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '04',
      title: 'Signature Works',
      desc: 'Ai-Campus Assist, Alumni Management System, and Vaanga Bro.',
      href: '#projects',
      icon: <FolderKanban size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '05',
      title: 'Our History',
      desc: 'Journey from Karaikudi schooling to B.E. CSE (2024–2028).',
      href: '#experience',
      icon: <Clock size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '06',
      title: 'Honors & Certs',
      desc: 'MSME Hackathon Top 40, NPTEL Elite Silver & IIT Bombay.',
      href: '#experience',
      icon: <Award size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '07',
      title: 'My Roots',
      desc: 'Tamil cultural heritage and Chettinad structural craft.',
      href: '#roots',
      icon: <Landmark size={18} className="text-emeraldLuxe-800" />,
    },
    {
      num: '08',
      title: 'Contact Info',
      desc: 'Direct personal mail dispatch, Coimbatore base, and Resume.',
      href: '#contact',
      icon: <Mail size={18} className="text-emeraldLuxe-800" />,
    },
  ];

  const handleJump = (href: string) => {
    const el = document.getElementById(href.replace('#', ''));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="contents"
      className="relative py-20 bg-white border-b border-cream-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="PORTFOLIO DIRECTORY"
          title="Explore Chapters"
          subtitle="Structured highlights showcasing engineering capability, featured builds, milestones, and heritage."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {chapters.map((item, idx) => (
            <motion.button
              key={item.num}
              type="button"
              onClick={() => handleJump(item.href)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="group text-left rounded-2xl bg-cream-150/80 hover:bg-emerald-satin border border-cream-300/70 hover:border-apricot-400/50 p-6 transition-all duration-300 shadow-luxe-sm hover:shadow-luxe-md flex flex-col justify-between card-gloss-shine"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="p-2.5 rounded-xl bg-white group-hover:bg-apricot-300 transition-colors shadow-sm">
                    {item.icon}
                  </span>
                  <span className="font-mono text-xs text-apricot-600 group-hover:text-apricot-300 font-semibold">
                    {item.num}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-medium text-charcoal-900 group-hover:text-white transition-colors">
                  {item.title}
                </h3>
                <p className="font-sans text-xs text-charcoal-600 group-hover:text-emeraldLuxe-100 mt-1.5 leading-relaxed transition-colors">
                  {item.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-cream-300/70 group-hover:border-white/15 flex items-center justify-between text-[11px] font-sans font-semibold text-apricot-600 group-hover:text-apricot-300 uppercase tracking-wider">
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
