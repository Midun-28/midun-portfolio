import React, { useState, useEffect } from 'react';
import { personalInfo, navLinks } from '../../data/portfolioData';
import { Menu, X, Phone, FileDown } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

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
          ? 'bg-white/95 backdrop-blur-md border-b border-cream-200 py-3 shadow-luxe-sm'
          : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Left Emblem Logo matching Screenshot 1 & 2 */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-serif italic text-xl font-bold transition-all ${
                isScrolled
                  ? 'bg-emeraldLuxe-800 text-apricot-300 shadow-luxe-sm'
                  : 'bg-emeraldLuxe-900/80 border border-apricot-400/50 text-apricot-300 backdrop-blur-md'
              }`}
            >
              M
            </div>
            <div className="flex flex-col">
              <span
                className={`font-serif text-lg sm:text-xl font-semibold tracking-wide leading-none transition-colors ${
                  isScrolled ? 'text-emeraldLuxe-900' : 'text-white'
                }`}
              >
                Midun D
              </span>
              <span
                className={`text-[9px] font-sans tracking-[0.22em] uppercase mt-1 ${
                  isScrolled ? 'text-apricot-600' : 'text-apricot-300'
                }`}
              >
                Full Stack & AI
              </span>
            </div>
          </a>

          {/* Center Navigation Links (Screenshots 1, 2, 3 clean medium sans) */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-5">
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
                  className={`relative px-2 py-1.5 font-sans text-xs xl:text-[13px] font-medium transition-colors ${
                    isScrolled
                      ? isActive
                        ? 'text-emeraldLuxe-800 font-semibold'
                        : 'text-charcoal-700 hover:text-emeraldLuxe-800'
                      : isActive
                      ? 'text-apricot-300 font-semibold'
                      : 'text-white/90 hover:text-apricot-200'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-2 right-2 h-[2px] rounded-full ${
                        isScrolled ? 'bg-apricot-500' : 'bg-apricot-300'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Top-Right Phone Badge & Resume Action matching Screenshots 1 & 2 */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${personalInfo.phone?.replace(/\s+/g, '')}`}
              className="flex items-center gap-2.5 group"
            >
              <span className="w-8 h-8 rounded-lg btn-gold-sheen text-emeraldLuxe-950 flex items-center justify-center shrink-0">
                <Phone size={14} />
              </span>
              <span
                className={`font-sans text-xs font-semibold tracking-wide transition-colors ${
                  isScrolled ? 'text-apricot-600' : 'text-apricot-200'
                }`}
              >
                {personalInfo.phone}
              </span>
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Midun_D_Resume.pdf"
              className={`px-4 py-2 rounded-lg font-sans font-semibold text-xs tracking-wider uppercase transition-all flex items-center gap-1.5 ${
                isScrolled
                  ? 'bg-emeraldLuxe-800 hover:bg-emeraldLuxe-900 text-white shadow-luxe-sm'
                  : 'glass-emerald-panel text-apricot-200 hover:text-white'
              }`}
            >
              <FileDown size={14} className="text-apricot-300" />
              <span>Resume</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-lg lg:hidden transition-colors ${
              isScrolled
                ? 'bg-cream-150 text-emeraldLuxe-900'
                : 'bg-emeraldLuxe-900/70 border border-apricot-400/40 text-white'
            }`}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-cream-200 px-6 py-5 shadow-luxe-lg">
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
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-sans transition-colors ${
                    isActive
                      ? 'bg-cream-150 text-emeraldLuxe-800 font-semibold'
                      : 'text-charcoal-700 hover:bg-cream-100'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-apricot-600 text-xs">→</span>
                </a>
              );
            })}

            <div className="mt-4 pt-4 border-t border-cream-200 grid grid-cols-2 gap-3">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Midun_D_Resume.pdf"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emeraldLuxe-800 text-white font-sans font-semibold text-xs uppercase tracking-wider"
              >
                <FileDown size={15} className="text-apricot-300" />
                <span>Resume</span>
              </a>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('#contact');
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg btn-gold-sheen text-emeraldLuxe-950 font-sans font-semibold text-xs uppercase tracking-wider"
              >
                <span>Connect</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
