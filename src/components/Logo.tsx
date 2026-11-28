import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  inverted?: boolean;
}

export function Logo({ className = '', size = 'md', inverted = false }: LogoProps) {
  const heightClass =
    size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
        ? 'h-12 sm:h-14'
        : 'h-10 sm:h-11';

  return (
    <span
      className={`inline-flex items-center select-none shrink-0 ${
        inverted ? 'bg-[#FAF7F2] px-2.5 py-1 rounded-[2px]' : ''
      } ${className}`}
    >
      <img
        src="/assets/aistudio/logo_3112a84d.png"
        alt="DESHI Bangladesh — Traditional craftsmanship. Contemporary design. Meaningful impact."
        className={`${heightClass} w-auto object-contain ${
          inverted ? '' : 'mix-blend-multiply'
        }`}
      />
    </span>
  );
}
