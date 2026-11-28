import React, { useState } from 'react';
import { Logo } from './Logo';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  eager?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  eager = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#D9C6A5]/45 text-[#3B2A1E] p-4 text-center select-none bg-jute-weave ${className}`}
        role="img"
        aria-label={alt}
      >
        <Logo size="sm" />
        {fallbackLabel && (
          <span className="mt-2 text-xs text-[#7A6A5C] max-w-[180px] truncate">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
