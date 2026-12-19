import React, { ReactNode } from 'react';

interface EditorialCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  accentPosition?: 'none' | 'top' | 'left' | 'corner';
}

export const EditorialCard: React.FC<EditorialCardProps> = ({
  children,
  className = '',
  onClick,
  accentPosition = 'top',
}) => {
  return (
    <div
      onClick={onClick}
      className={`relative bg-canvas-50 border border-canvas-300 shadow-editorial-sm transition-all duration-300 hover:shadow-editorial-md hover:border-olive-400/70 ${className}`}
    >
      {/* Top olive strip inspired by Furniturism slide headers */}
      {accentPosition === 'top' && (
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-olive-600 via-olive-500 to-olive-300 pointer-events-none" />
      )}

      {/* Left vertical olive strip inspired by project detail slides */}
      {accentPosition === 'left' && (
        <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-olive-500 pointer-events-none" />
      )}

      {/* Diagonal triangle corner fold accent */}
      {accentPosition === 'corner' && (
        <div
          className="absolute top-0 right-0 w-8 h-8 bg-olive-500/85 pointer-events-none"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
        />
      )}

      {children}
    </div>
  );
};
