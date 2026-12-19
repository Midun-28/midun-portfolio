import React from 'react';
import { personalInfo, navLinks } from '../../data/portfolioData';
import { MonogramBadge } from '../common/MonogramBadge';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-emerald-satin text-white border-t border-apricot-400/25 pt-14 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MonogramBadge letter="M" tone="light" withRule className="max-w-xs mx-auto mb-6" />

        <div className="text-center mb-8">
          <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white">
            {personalInfo.name}
          </h3>
          <p className="font-sans text-xs text-apricot-300 mt-2 tracking-widest uppercase">
            {personalInfo.role}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 mb-8 text-xs font-sans tracking-wider uppercase text-emeraldLuxe-100">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-apricot-300 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="h-[1px] bg-white/15 max-w-md mx-auto mb-8" />

        <div className="flex items-center justify-center">
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl btn-gold-sheen text-emeraldLuxe-950 transition-all"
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
