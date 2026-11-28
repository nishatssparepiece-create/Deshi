import React from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSEO } from '../utils/seo';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found | DESHI',
    description: 'The page you were looking for could not be found on DESHI.',
    noindex: true,
  });

  return (
    <div className="min-h-[65vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-lg text-center space-y-5">
        <p className="text-xs uppercase tracking-[0.25em] text-[#B8935A] font-semibold">404</p>
        <h1 className="font-serif text-4xl md:text-5xl text-[#3B2A1E]">
          This thread leads somewhere quiet.
        </h1>
        <p className="text-sm text-[#7A6A5C] leading-relaxed">
          The page you are looking for may have moved or no longer exists. Explore our latest
          handwoven jute bags, home pieces, and everyday essentials instead.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 border border-[#E8DFD0] bg-[#FFFFFF] text-sm font-medium text-[#3B2A1E] hover:border-[#3B2A1E] rounded-[2px] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
