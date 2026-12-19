import React, { ReactNode } from 'react';

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  variant?: 'white' | 'emerald' | 'cream';
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  children,
  className = '',
  onClick,
  variant = 'white',
}) => {
  const surfaceStyles =
    variant === 'emerald'
      ? 'bg-emerald-satin text-white border border-apricot-400/35 shadow-luxe-lg'
      : variant === 'cream'
      ? 'bg-cream-150 border border-cream-300/80 shadow-luxe-sm hover:shadow-luxe-md'
      : 'bg-white border border-cream-300/70 shadow-luxe-sm hover:shadow-luxe-md';

  return (
    <div
      onClick={onClick}
      className={`relative rounded-2xl card-gloss-shine transition-all duration-300 ${surfaceStyles} ${className}`}
    >
      {children}
    </div>
  );
};
