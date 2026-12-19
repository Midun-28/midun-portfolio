import React from 'react';
import { MonogramBadge } from './MonogramBadge';

interface SectionHeadingProps {
  eyebrow?: string;
  number?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  tone?: 'dark' | 'light';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  number,
  title,
  subtitle,
  align = 'center',
  tone = 'dark',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isLight = tone === 'light';

  return (
    <div className={`mb-12 sm:mb-14 ${isCenter ? 'text-center' : 'text-left'} ${className}`}>
      {(eyebrow || number) && (
        <div
          className={`inline-flex items-center gap-2.5 text-[11px] font-sans font-semibold tracking-[0.26em] uppercase mb-3 ${
            isLight ? 'text-olive-100' : 'text-olive-600'
          }`}
        >
          {number && (
            <span className="font-mono text-[10px] px-1.5 py-0.5 border border-current opacity-80">
              {number}
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </div>
      )}

      <h2
        className={`text-3xl sm:text-4xl md:text-5xl font-serif font-bold tracking-[0.06em] uppercase leading-tight ${
          isLight ? 'text-white' : 'text-ink-900'
        }`}
      >
        {title}
      </h2>

      {/* Template Signature Divider: thin rule with [M] monogram */}
      <MonogramBadge
        withRule
        tone={isLight ? 'light' : 'olive'}
        className={`my-4 max-w-[200px] ${isCenter ? 'mx-auto' : ''}`}
      />

      {subtitle && (
        <p
          className={`font-sans text-sm sm:text-base max-w-2xl font-normal leading-relaxed ${
            isLight ? 'text-olive-100/90' : 'text-ink-600'
          } ${isCenter ? 'mx-auto' : ''}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
