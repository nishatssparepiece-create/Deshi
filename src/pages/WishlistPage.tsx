import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function WishlistPage() {
  const { state, products, addToCart, toggleWishlist } = useStore();

  useSEO({
    title: 'Saved Wishlist | DESHI',
    description: 'Your saved sustainable jute bags, home decor, and accessories at DESHI.',
  });

  const savedProducts = products.filter((p) => state.wishlist.includes(p.id));

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
      <div className="pb-6 border-b border-[#E8DFD0] mb-8 flex items-end justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#3B2A1E]">
            Saved Wishlist
          </h1>
          <p className="text-sm text-[#7A6A5C] mt-1 tabular-nums">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        <Link to="/shop" className="text-xs font-semibold text-[#2F5D50] hover:underline">
          Continue browsing
        </Link>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] py-20 px-6 text-center space-y-4">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF7F2] border border-[#E8DFD0] flex items-center justify-center text-[#7A6A5C]">
            <Heart className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl text-[#3B2A1E]">Your wishlist is empty</h2>
          <p className="text-sm text-[#7A6A5C] max-w-md mx-auto">
            Tap the heart icon on any handcrafted jute product to save it for later.
          </p>
          <Link
            to="/shop"
            className="inline-block px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-semibold rounded-[2px] hover:bg-[#2F5D50] transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-[4/5] bg-[#F3EDE2] overflow-hidden"
                >
                  <SafeImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-4 space-y-1.5">
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-serif text-lg font-semibold text-[#3B2A1E] hover:text-[#2F5D50] block line-clamp-1"
                  >
                    {product.name}
                  </Link>
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-base font-semibold text-[#3B2A1E]">
                      {formatPrice(product.price)}
                    </span>
                    {product.compareAtPrice && (
                      <span className="text-xs text-[#7A6A5C] line-through">
                        {formatPrice(product.compareAtPrice)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0 flex items-center gap-2">
                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() => addToCart(product, 1, true)}
                  className="flex-1 py-2.5 px-3 bg-[#3B2A1E] hover:bg-[#2F5D50] disabled:bg-[#7A6A5C] text-[#FAF7F2] text-xs font-semibold rounded-[2px] inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{product.stock <= 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="w-9 h-9 border border-[#E8DFD0] rounded-[2px] flex items-center justify-center text-[#7A6A5C] hover:text-[#C2603A]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
