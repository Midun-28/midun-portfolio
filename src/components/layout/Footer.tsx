import React from 'react';
import { personalInfo, navLinks } from '../../data/portfolioData';
import { MonogramBadge } from '../common/MonogramBadge';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-olive-800 text-white border-t border-olive-700 pt-14 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MonogramBadge letter="M" tone="light" withRule className="max-w-xs mx-auto mb-6" />

        <div className="text-center mb-8">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-[0.14em] uppercase text-white">
            {personalInfo.name}
          </h3>
          <p className="font-mono text-[11px] text-olive-200 mt-2 tracking-[0.22em] uppercase">
            {personalInfo.role}
          </p>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 mb-8 text-[11px] font-sans tracking-[0.2em] uppercase text-olive-100">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="h-[1px] bg-white/15 max-w-md mx-auto mb-8" />

        {/* Centered Back To Top Button */}
        <div className="flex items-center justify-center">
          <button
            onClick={scrollToTop}
            className="p-2.5 bg-white/10 hover:bg-white text-white hover:text-olive-800 border border-white/30 transition-all"
            title="Return to top"
            aria-label="Return to top"
          >
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
};
