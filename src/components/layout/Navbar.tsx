import React, { useState, useEffect } from 'react';
import { personalInfo, navLinks } from '../../data/portfolioData';
import { MonogramBadge } from '../common/MonogramBadge';
import { Menu, X, FileDown, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = navLinks.map((link) => link.href.replace('#', ''));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-canvas-100/95 backdrop-blur-md border-b border-canvas-300 py-3 shadow-editorial-sm'
          : 'bg-canvas-100/80 backdrop-blur-sm border-b border-canvas-300/60 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo: [M] Monogram + Midun D */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <MonogramBadge
              letter="M"
              size="md"
              tone="olive"
              className="group-hover:bg-olive-500 group-hover:text-white transition-colors"
            />
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-bold tracking-[0.14em] text-ink-900 uppercase leading-none">
                {personalInfo.name}
              </span>
              <span className="text-[9px] font-mono tracking-[0.24em] text-olive-600 uppercase mt-1">
                ENGINEER • FULL STACK & AI
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`relative px-3 py-1.5 font-sans text-[11px] tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? 'text-olive-700 font-semibold'
                      : 'text-ink-600 hover:text-ink-950'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-olive-500" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Header Actions */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Midun_D_Resume.pdf"
              className="px-4 py-2 border border-ink-800/30 bg-canvas-50 text-ink-900 hover:border-olive-500 hover:text-olive-700 font-sans font-semibold text-[11px] tracking-[0.18em] uppercase transition-all flex items-center gap-1.5"
            >
              <FileDown size={14} className="text-olive-600" />
              <span>Resume</span>
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact');
              }}
              className="px-5 py-2 bg-olive-500 hover:bg-olive-600 text-white font-sans font-semibold text-[11px] tracking-[0.2em] uppercase transition-all flex items-center gap-1.5 shadow-olive-sm"
            >
              <span>Connect</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 border border-canvas-300 bg-canvas-50 text-ink-900 hover:border-olive-500 lg:hidden transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-canvas-50 border-t border-canvas-300 px-6 py-5 shadow-editorial-lg">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-xs tracking-[0.18em] uppercase transition-colors ${
                    isActive
                      ? 'bg-olive-50 border-l-2 border-olive-500 text-olive-700 font-semibold'
                      : 'text-ink-700 hover:bg-canvas-150'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-[10px] font-mono text-olive-500">→</span>
                </a>
              );
            })}

            <div className="mt-4 pt-4 border-t border-canvas-300 grid grid-cols-2 gap-3">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Midun_D_Resume.pdf"
                className="flex items-center justify-center gap-2 px-4 py-2.5 border border-ink-800/30 text-ink-900 font-sans font-semibold text-xs tracking-[0.15em] uppercase"
              >
                <FileDown size={15} className="text-olive-600" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 bg-olive-500 text-white font-sans font-semibold text-xs tracking-[0.15em] uppercase"
              >
                <span>Connect</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
