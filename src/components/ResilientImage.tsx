import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  fallbackTone?: 'lavender' | 'mint' | 'coral';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackTone = 'lavender',
}) => {
  const [hasError, setHasError] = useState(false);

  const fallbackBg =
    fallbackTone === 'mint'
      ? 'from-teal-50 via-white to-violet-50'
      : fallbackTone === 'coral'
        ? 'from-rose-50 via-white to-teal-50'
        : 'from-violet-50 via-white to-teal-50';

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br ${fallbackBg} p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700">
          <Building2 className="h-5 w-5" />
        </div>
        <p className="font-display text-sm font-semibold text-slate-950">
          {fallbackTitle}
        </p>
        <p className="mt-1 max-w-xs text-xs text-slate-900">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
