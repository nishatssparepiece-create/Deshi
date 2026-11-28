import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { SafeImage } from './SafeImage';

export function SearchOverlay() {
  const { isSearchOpen, setSearchOpen, products, t } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isSearchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.filter((p) => p.isBestSeller).slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((tag) => tag.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [query, products]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#3B2A1E]/40 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search store"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full bg-[#FAF7F2] border-b border-[#E8DFD0] shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-6">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSearchOpen(false);
              navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
            }}
            className="flex items-center gap-3 border-b border-[#3B2A1E]/30 pb-3"
          >
            <Search className="w-5 h-5 text-[#7A6A5C] shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              className="flex-1 bg-transparent text-base sm:text-lg text-[#3B2A1E] placeholder:text-[#7A6A5C] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs text-[#7A6A5C] hover:text-[#3B2A1E]"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
              className="p-1.5 text-[#3B2A1E] hover:bg-[#E8DFD0]/50 rounded-[2px]"
            >
              <X className="w-5 h-5" />
            </button>
          </form>

          {/* Live Results */}
          <div className="mt-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-medium text-[#7A6A5C]">
                {query.trim()
                  ? `${results.length} matching products`
                  : 'Popular Jute Essentials'}
              </span>
              {query.trim() && results.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/shop?q=${encodeURIComponent(query.trim())}`);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#2F5D50] hover:underline"
                >
                  <span>View all in Shop</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#7A6A5C]">
                No jute products matched “{query}”. Try searching for tote, basket, rug, or laptop.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 max-h-[60vh] overflow-y-auto pb-2">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-3 p-2.5 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] hover:border-[#B8935A] transition-colors"
                  >
                    <div className="w-14 h-16 bg-[#F3EDE2] rounded-[2px] overflow-hidden shrink-0">
                      <SafeImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="font-serif text-sm font-semibold text-[#3B2A1E] truncate">
                        {product.name}
                      </h4>
                      <div className="flex items-baseline gap-2 mt-1 tabular-nums">
                        <span className="text-sm font-semibold text-[#2F5D50]">
                          {formatPrice(product.price)}
                        </span>
                        {product.compareAtPrice && (
                          <span className="text-xs text-[#7A6A5C] line-through">
                            {formatPrice(product.compareAtPrice)}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
