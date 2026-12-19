import React from 'react';

interface MonogramBadgeProps {
  letter?: string;
  size?: 'sm' | 'md';
  tone?: 'dark' | 'light' | 'olive';
  withRule?: boolean;
  className?: string;
}

export const MonogramBadge: React.FC<MonogramBadgeProps> = ({
  letter = 'M',
  size = 'sm',
  tone = 'dark',
  withRule = false,
  className = '',
}) => {
  const dimensions = size === 'sm' ? 'w-7 h-7 text-xs' : 'w-9 h-9 text-sm';
  const colors =
    tone === 'light'
      ? 'border-white/70 text-white bg-white/10'
      : tone === 'olive'
      ? 'border-olive-500 text-olive-600 bg-olive-50'
      : 'border-ink-800/40 text-ink-900 bg-canvas-50';

  const badge = (
    <span
      className={`inline-flex items-center justify-center border font-serif font-bold tracking-tight select-none shrink-0 ${dimensions} ${colors} ${
        !withRule ? className : ''
      }`}
    >
      {letter}
    </span>
  );

  if (!withRule) return badge;

  const lineColor =
    tone === 'light'
      ? 'bg-white/30'
      : tone === 'olive'
      ? 'bg-olive-400/50'
      : 'bg-canvas-400/80';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`h-[1px] flex-1 ${lineColor}`} />
      {badge}
      <div className={`h-[1px] flex-1 ${lineColor}`} />
    </div>
  );
};
