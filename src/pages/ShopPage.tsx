import React, { useEffect, useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { ProductSkeleton } from '../components/ProductSkeleton';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import type { CategorySlug } from '../types';
import { formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'best-selling';

const PAGE_SIZE = 12;

export default function ShopPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();

  const initialQuery = searchParams.get('q') ?? '';
  const initialSort = (searchParams.get('sort') as SortOption) ?? 'featured';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | 'all'>(
    (slug as CategorySlug) || 'all'
  );
  const [maxPrice, setMaxPrice] = useState<number>(4500);
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [isFiltering, setIsFiltering] = useState<boolean>(false);

  useEffect(() => {
    setSelectedCategory((slug as CategorySlug) || 'all');
    setVisibleCount(PAGE_SIZE);
  }, [slug]);

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    setSearchQuery(q);
    const s = searchParams.get('sort') as SortOption | null;
    if (s) setSortBy(s);
  }, [searchParams]);

  const activeCategoryInfo = useMemo(
    () => CATEGORIES.find((c) => c.slug === selectedCategory),
    [selectedCategory]
  );

  useSEO({
    title: activeCategoryInfo
      ? `${activeCategoryInfo.name} — Sustainable Jute | DESHI`
      : 'Shop All Sustainable Jute Products | DESHI Bangladesh',
    description:
      activeCategoryInfo?.description ??
      'Browse handwoven Bangladeshi jute bags, storage baskets, rugs, and everyday eco-friendly essentials with transparent BDT pricing.',
  });

  const triggerFilterTransition = () => {
    setIsFiltering(true);
    setTimeout(() => setIsFiltering(false), 180);
  };

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    list = list.filter((p) => p.price <= maxPrice);

    if (inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      case 'best-selling':
        list.sort(
          (a, b) =>
            Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewCount - a.reviewCount
        );
        break;
      case 'featured':
      default:
        list.sort(
          (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || b.rating - a.rating
        );
        break;
    }

    return list;
  }, [products, selectedCategory, searchQuery, maxPrice, inStockOnly, sortBy]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  const resetFilters = () => {
    setSelectedCategory('all');
    setMaxPrice(4500);
    setInStockOnly(false);
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({});
    setVisibleCount(PAGE_SIZE);
    triggerFilterTransition();
  };

  const FilterPanel = (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-[#E8DFD0]">
        <h2 className="font-serif text-xl font-semibold text-[#3B2A1E]">Filters</h2>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-medium text-[#2F5D50] hover:underline"
        >
          Reset all
        </button>
      </div>

      {/* Category */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5C]">
          Category
        </h3>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setVisibleCount(PAGE_SIZE);
              triggerFilterTransition();
            }}
            className={`text-left px-3 py-2 text-sm rounded-[2px] transition-colors flex items-center justify-between ${
              selectedCategory === 'all'
                ? 'bg-[#3B2A1E] text-[#FAF7F2] font-medium'
                : 'text-[#3B2A1E] hover:bg-[#E8DFD0]/40'
            }`}
          >
            <span>All Collections</span>
            <span className="text-xs opacity-80 tabular-nums">{products.length}</span>
          </button>

          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.category === cat.slug).length;
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat.slug);
                  setVisibleCount(PAGE_SIZE);
                  triggerFilterTransition();
                }}
                className={`text-left px-3 py-2 text-sm rounded-[2px] transition-colors flex items-center justify-between ${
                  active
                    ? 'bg-[#3B2A1E] text-[#FAF7F2] font-medium'
                    : 'text-[#3B2A1E] hover:bg-[#E8DFD0]/40'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs opacity-80 tabular-nums">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-3 pt-4 border-t border-[#E8DFD0]">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-[#7A6A5C]">
            Max Price
          </span>
          <span className="font-semibold text-[#3B2A1E] tabular-nums">
            Up to {formatPrice(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={300}
          max={4500}
          step={100}
          value={maxPrice}
          onChange={(e) => {
            setMaxPrice(Number(e.target.value));
            setVisibleCount(PAGE_SIZE);
          }}
          aria-label="Maximum price in Taka"
          className="w-full accent-[#2F5D50] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-[#7A6A5C] tabular-nums">
          <span>{formatPrice(300)}</span>
          <span>{formatPrice(4500)}</span>
        </div>
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-[#E8DFD0]">
        <label className="flex items-center justify-between cursor-pointer text-sm text-[#3B2A1E]">
          <span>In stock only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => {
              setInStockOnly(e.target.checked);
              triggerFilterTransition();
            }}
            className="w-4 h-4 accent-[#2F5D50] rounded-[2px]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      {/* Header Banner */}
      <div className="pb-8 border-b border-[#E8DFD0]">
        <nav aria-label="Breadcrumb" className="text-xs text-[#7A6A5C] flex items-center gap-2 mb-3">
          <Link to="/" className="hover:text-[#3B2A1E]">
            Home
          </Link>
          <span>/</span>
          <span className="text-[#3B2A1E] font-medium">
            {activeCategoryInfo ? activeCategoryInfo.name : 'Shop All'}
          </span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#3B2A1E]">
              {activeCategoryInfo ? activeCategoryInfo.name : 'All Jute Essentials'}
            </h1>
            <p className="text-sm sm:text-base text-[#7A6A5C] mt-2 max-w-2xl">
              {activeCategoryInfo
                ? activeCategoryInfo.description
                : 'Thoughtfully crafted sustainable jute bags, homeware, and everyday goods made in Bangladesh.'}
            </p>
          </div>
          <p className="text-xs font-medium text-[#7A6A5C] tabular-nums shrink-0">
            Showing {displayedProducts.length} of {filteredProducts.length} products
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sticky top-24">
          {FilterPanel}
        </aside>

        {/* Product Grid Area */}
        <div className="lg:col-span-9 space-y-6">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] px-4 py-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E8DFD0] rounded-[2px] text-xs font-medium text-[#3B2A1E]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>

              {searchQuery && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAF7F2] border border-[#E8DFD0] text-xs rounded-[2px]">
                  <span>Search: “{searchQuery}”</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchParams({});
                    }}
                    aria-label="Clear search query"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <label htmlFor="sort-select" className="text-xs text-[#7A6A5C]">
                Sort by:
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as SortOption);
                  triggerFilterTransition();
                }}
                className="text-xs font-medium text-[#3B2A1E] bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] px-3 py-1.5 focus:outline-none focus:border-[#2F5D50]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="best-selling">Best selling</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {isFiltering ? (
            <ProductSkeleton count={6} />
          ) : filteredProducts.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] py-16 px-6 text-center space-y-4">
              <h2 className="font-serif text-2xl text-[#3B2A1E]">No products found</h2>
              <p className="text-sm text-[#7A6A5C] max-w-md mx-auto">
                No handcrafted jute items matched your selected filters. Try adjusting your price
                range or viewing all collections.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#3B2A1E] text-[#FAF7F2] text-xs font-semibold rounded-[2px] hover:bg-[#2F5D50] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {hasMore && (
                <div className="pt-6 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="px-7 py-3 border border-[#3B2A1E] text-[#3B2A1E] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] text-sm font-medium rounded-[2px] transition-colors"
                  >
                    Load More ({filteredProducts.length - displayedProducts.length} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#3B2A1E]/45 backdrop-blur-xs"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF7F2] h-full p-6 overflow-y-auto shadow-2xl border-r border-[#E8DFD0]">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1.5 text-[#3B2A1E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-6 w-full py-3 bg-[#3B2A1E] text-[#FAF7F2] text-xs font-semibold rounded-[2px]"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
