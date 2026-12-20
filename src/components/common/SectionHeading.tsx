import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isLight = tone === 'light';

  return (
    <div className={`mb-10 sm:mb-12 ${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <p
          className={`text-[11px] sm:text-xs font-sans font-semibold tracking-[0.22em] uppercase mb-2.5 ${
            isLight ? 'text-apricot-300' : 'text-apricot-600'
          }`}
        >
          {eyebrow}
        </p>
      )}

      {/* Slim Title-Case High-Contrast Serif matching Screenshots 2, 3, 4 */}
      <h2
        className={`text-4xl sm:text-5xl font-serif font-normal tracking-tight leading-[1.1] ${
          isLight ? 'text-white' : 'text-charcoal-900'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`font-sans text-sm sm:text-base max-w-2xl font-normal leading-relaxed mt-3.5 ${
            isLight ? 'text-emeraldLuxe-100/90' : 'text-charcoal-600'
          } ${isCenter ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}

      {/* Subtle warm underline divider with traveling light gleam */}
      <div
        className={`mt-5 h-[1.5px] w-32 line-gold-shimmer ${
          isCenter ? 'mx-auto' : ''
        }`}
        style={{
          background: isCenter
            ? 'linear-gradient(90deg, transparent, #F2B86B, transparent)'
            : 'linear-gradient(90deg, #F2B86B, transparent)',
        }}
      />
    </div>
  );
};
