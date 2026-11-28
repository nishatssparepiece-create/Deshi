import React from 'react';

export function ProductSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/5] bg-[#E8DFD0]/50" />
          <div className="p-4 space-y-2.5">
            <div className="h-3 w-1/2 bg-[#E8DFD0]/70 rounded-[2px]" />
            <div className="h-5 w-4/5 bg-[#E8DFD0]/80 rounded-[2px]" />
            <div className="h-4 w-1/3 bg-[#E8DFD0]/60 rounded-[2px] pt-1" />
          </div>
        </div>
      ))}
    </div>
  );
}
