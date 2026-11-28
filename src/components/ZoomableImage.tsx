import React, { useEffect, useState } from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface ZoomableImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  fallbackLabel?: string;
  zoomScale?: number;
  showHint?: boolean;
  resetKey?: string | number;
}

export function ZoomableImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  eager = false,
  fallbackLabel,
  zoomScale = 1.35,
  showHint = true,
  resetKey,
}: ZoomableImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [origin, setOrigin] = useState<{ x: number; y: number }>({ x: 50, y: 50 });

  useEffect(() => {
    setIsZoomed(false);
    setOrigin({ x: 50, y: 50 });
  }, [src, resetKey]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
  };

  const handleToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x, y });
    setIsZoomed((prev) => !prev);
  };

  const currentScale = isZoomed ? zoomScale : isHovered ? 1.06 : 1;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={isZoomed ? `Zoom out ${alt}` : `Zoom in on ${alt}`}
      aria-pressed={isZoomed}
      onClick={handleToggle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovered(false);
        if (isZoomed) setOrigin({ x: 50, y: 50 });
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setIsZoomed((prev) => !prev);
        } else if (e.key === 'Escape' && isZoomed) {
          setIsZoomed(false);
        }
      }}
      className={`relative w-full h-full overflow-hidden select-none group ${
        isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
      }`}
    >
      <div
        className="w-full h-full transition-transform duration-300 ease-out"
        style={{
          transform: `scale(${currentScale})`,
          transformOrigin: isZoomed ? `${origin.x}% ${origin.y}%` : '50% 50%',
        }}
      >
        <SafeImage
          src={src}
          alt={alt}
          eager={eager}
          fallbackLabel={fallbackLabel}
          className={className}
        />
      </div>

      {showHint && (
        <span
          className={`pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] text-[11px] font-medium border transition-opacity duration-200 ${
            isZoomed
              ? 'bg-[#3B2A1E]/90 text-[#FAF7F2] border-[#3B2A1E] opacity-100'
              : 'bg-[#FAF7F2]/90 text-[#3B2A1E] border-[#E8DFD0] opacity-85 group-hover:opacity-100'
          }`}
        >
          {isZoomed ? (
            <>
              <ZoomOut className="w-3.5 h-3.5" />
              <span>Zoomed · Click to reset</span>
            </>
          ) : (
            <>
              <ZoomIn className="w-3.5 h-3.5" />
              <span>Click to zoom</span>
            </>
          )}
        </span>
      )}
    </div>
  );
}
