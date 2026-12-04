import React from 'react';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'header' | 'lg' | 'hero';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-10'
      : size === 'header'
        ? 'h-16 sm:h-20'
        : size === 'lg'
          ? 'h-16'
          : size === 'hero'
            ? 'h-20 sm:h-24'
            : 'h-12';

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="./assets/aistudio/Transparent_794a6518.png"
        alt="argabright Education ERP"
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none`}
      />
      <span className="sr-only">argabright</span>
    </span>
  );
};
