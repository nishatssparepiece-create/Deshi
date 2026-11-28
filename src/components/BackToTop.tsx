import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-5 left-5 z-40 w-10 h-10 rounded-full bg-[#FFFFFF] border border-[#E8DFD0] text-[#3B2A1E] shadow-md hover:bg-[#3B2A1E] hover:text-[#FAF7F2] transition-colors flex items-center justify-center"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
