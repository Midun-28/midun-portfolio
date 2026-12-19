import React from 'react';

interface MonogramBadgeProps {
  letter?: string;
  size?: 'sm' | 'md';
  tone?: 'dark' | 'light' | 'emerald';
  withRule?: boolean;
  className?: string;
}

export const MonogramBadge: React.FC<MonogramBadgeProps> = ({
  letter = 'M',
  size = 'sm',
  tone = 'emerald',
  withRule = false,
  className = '',
}) => {
  const dimensions = size === 'sm' ? 'w-8 h-8 text-sm' : 'w-10 h-10 text-base';
  const colors =
    tone === 'light'
      ? 'border-apricot-300/60 text-apricot-200 bg-white/10'
      : tone === 'emerald'
      ? 'border-apricot-400/50 text-apricot-200 bg-emeraldLuxe-800 shadow-gold-soft'
      : 'border-emeraldLuxe-800/30 text-emeraldLuxe-800 bg-cream-50';

  const badge = (
    <span
      className={`inline-flex items-center justify-center rounded-xl border font-serif italic font-semibold tracking-tight select-none shrink-0 ${dimensions} ${colors} ${
        !withRule ? className : ''
      }`}
    >
      {letter}
    </span>
  );

  if (!withRule) return badge;

  const lineColor =
    tone === 'light'
      ? 'bg-gradient-to-r from-transparent via-apricot-300/50 to-transparent'
      : 'bg-gradient-to-r from-transparent via-apricot-400/60 to-transparent';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`h-[1px] flex-1 ${lineColor}`} />
      {badge}
      <div className={`h-[1px] flex-1 ${lineColor}`} />
    </div>
  );
};
