import React from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types';
import { computeDiscountPercent, formatPrice } from '../utils/format';
import { SafeImage } from './SafeImage';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

const CATEGORY_LABELS: Record<string, string> = {
  bags: 'Bags',
  'home-living': 'Home & Living',
  accessories: 'Accessories',
  'everyday-essentials': 'Everyday Essentials',
};

export function ProductCard({ product, compact = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, t } = useStore();
  const wishlisted = isInWishlist(product.id);
  const discount = computeDiscountPercent(product.price, product.compareAtPrice);
  const outOfStock = product.stock <= 0;

  return (
    <article className="group flex flex-col bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] overflow-hidden transition-all duration-300 hover:shadow-[0_10px_28px_-6px_rgba(59,42,30,0.08)]">
      <div className="relative aspect-[4/5] bg-[#F3EDE2] overflow-hidden">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.images[0]}
            alt={`${product.name} — handwoven Bangladeshi jute`}
            fallbackLabel={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
          />
        </Link>

        {/* Minimal single status marker */}
        {discount ? (
          <span className="absolute top-3 left-3 bg-[#C2603A] text-white text-[11px] font-semibold px-2 py-0.5 rounded-[2px] tracking-wide tabular-nums">
            -{discount}%
          </span>
        ) : product.isNew ? (
          <span className="absolute top-3 left-3 bg-[#FAF7F2]/95 text-[#2F5D50] border border-[#E8DFD0] text-[11px] font-medium px-2 py-0.5 rounded-[2px] tracking-wide">
            New
          </span>
        ) : outOfStock ? (
          <span className="absolute top-3 left-3 bg-[#3B2A1E]/90 text-[#FAF7F2] text-[11px] font-medium px-2 py-0.5 rounded-[2px]">
            Sold Out
          </span>
        ) : null}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-sm ${
            wishlisted
              ? 'bg-[#FFFFFF] text-[#C2603A]'
              : 'bg-[#FFFFFF]/90 text-[#3B2A1E] hover:text-[#C2603A]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Add Button */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200 hidden sm:block">
          <button
            type="button"
            disabled={outOfStock}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product, 1, true);
            }}
            className="w-full py-2.5 px-3 bg-[#3B2A1E] hover:bg-[#2F5D50] disabled:bg-[#7A6A5C] text-[#FAF7F2] text-xs font-medium tracking-wide rounded-[2px] flex items-center justify-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{outOfStock ? 'Out of Stock' : t('quickAdd')}</span>
          </button>
        </div>
      </div>

      <div className={`${compact ? 'p-3.5' : 'p-4'} flex flex-col flex-1 justify-between gap-2.5`}>
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#7A6A5C]">
            <span>{CATEGORY_LABELS[product.category] ?? product.category}</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3 h-3 fill-[#B8935A] text-[#B8935A]" />
              <span className="font-medium text-[#3B2A1E]">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount})</span>
            </span>
          </div>

          <Link to={`/product/${product.slug}`} className="block mt-1">
            <h3 className="font-serif text-lg font-semibold text-[#3B2A1E] group-hover:text-[#2F5D50] transition-colors leading-snug line-clamp-1">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 border-t border-[#E8DFD0]/60">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#3B2A1E]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs text-[#7A6A5C] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Mobile quick add button */}
          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addToCart(product, 1, true)}
            aria-label={`Add ${product.name} to bag`}
            className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#3B2A1E] text-[#FAF7F2] text-xs rounded-[2px] disabled:opacity-50"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
