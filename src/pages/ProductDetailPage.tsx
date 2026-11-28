import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { ZoomableImage } from '../components/ZoomableImage';
import { useStore } from '../context/StoreContext';
import { productService } from '../services/productService';
import type { ProductReview } from '../types';
import { trackViewItem } from '../utils/analytics';
import { computeDiscountPercent, formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { products, addToCart, toggleWishlist, isInWishlist, showToast, t } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug),
    [products, slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string>('details');
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewLocation, setReviewLocation] = useState('Dhaka');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
    if (product) {
      trackViewItem(product);
      setReviews(productService.getReviewsForProduct(product.id));
    }
  }, [product]);

  const jsonLd = useMemo(() => {
    if (!product) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.images,
      description: product.description,
      sku: product.id,
      brand: {
        '@type': 'Brand',
        name: 'DESHI',
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BDT',
        price: product.price,
        availability:
          product.stock > 0
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount,
      },
    };
  }, [product]);

  useSEO({
    title: product ? `${product.name} | DESHI Bangladesh` : 'Product Not Found | DESHI',
    description: product?.description ?? 'Explore handcrafted Bangladeshi jute essentials.',
    ogImage: product?.images[0],
    jsonLd,
  });

  if (!product) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#3B2A1E]">Product not found</h1>
        <p className="text-sm text-[#7A6A5C]">
          The piece you are looking for may have moved or sold out.
        </p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px]"
        >
          Browse All Products
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const discount = computeDiscountPercent(product.price, product.compareAtPrice);
  const relatedProducts = productService.getRelatedProducts(product, 4);
  const uniqueImages = useMemo(
    () => Array.from(new Set(product.images.filter(Boolean))),
    [product.images]
  );
  const displayImage = uniqueImages[activeImageIdx] || uniqueImages[0] || product.images[0];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard.', 'success');
    } catch {
      showToast('Copy link from your browser address bar.', 'info');
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) {
      showToast('Please fill in your name and review comment.', 'error');
      return;
    }
    const created = productService.addReview({
      productId: product.id,
      author: reviewAuthor.trim(),
      location: reviewLocation.trim() || 'Bangladesh',
      rating: reviewRating,
      title: reviewTitle.trim() || 'Thoughtfully crafted',
      comment: reviewComment.trim(),
    });
    setReviews((prev) => [created, ...prev]);
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setShowReviewForm(false);
    showToast('Thank you! Your review has been published.', 'success');
  };

  const accordions = [
    {
      id: 'details',
      title: 'Product Details & Dimensions',
      content: `${product.description} Dimensions: ${product.details.dimensions}.`,
    },
    {
      id: 'care',
      title: 'Materials & Care',
      content: `Material: ${product.details.material}. Care: ${product.details.care}`,
    },
    {
      id: 'artisan',
      title: 'Artisan Story',
      content: product.artisanNote,
    },
    {
      id: 'shipping',
      title: 'Shipping & Returns',
      content:
        'Inside Dhaka delivery in 1–3 business days (৳70). Nationwide delivery across all 64 districts in 3–5 business days (৳130). Free delivery on orders over ৳3,000. 7-day easy exchange on unused items.',
    },
  ];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[#7A6A5C] flex items-center gap-2 mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#3B2A1E]">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#3B2A1E]">
          Shop
        </Link>
        <span>/</span>
        <Link to={`/category/${product.category}`} className="hover:text-[#3B2A1E] capitalize">
          {product.category.replace('-', ' ')}
        </Link>
        <span>/</span>
        <span className="text-[#3B2A1E] font-medium">{product.name}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          {uniqueImages.length > 1 && (
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible shrink-0">
              {uniqueImages.map((imgUrl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`w-20 h-24 rounded-[2px] overflow-hidden border transition-all shrink-0 bg-[#F3EDE2] ${
                    activeImageIdx === idx
                      ? 'border-[#3B2A1E] ring-1 ring-[#3B2A1E]'
                      : 'border-[#E8DFD0] opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          <div className="flex-1 relative aspect-[4/5] bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] overflow-hidden">
            <ZoomableImage
              src={displayImage}
              alt={product.name}
              eager
              fallbackLabel={product.name}
              resetKey={`${product.id}-${activeImageIdx}`}
              className="w-full h-full object-cover"
            />
            {discount && (
              <span className="pointer-events-none absolute top-4 left-4 bg-[#C2603A] text-white text-xs font-semibold px-2.5 py-1 rounded-[2px] tabular-nums z-10">
                -{discount}%
              </span>
            )}
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#7A6A5C]">
              <span className="uppercase tracking-wider">{product.category.replace('-', ' ')}</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B8935A] text-[#B8935A]" />
                <strong className="text-[#3B2A1E]">{product.rating.toFixed(1)}</strong>
                <span>({product.reviewCount + reviews.length} reviews)</span>
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E] mt-2 leading-tight">
              {product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold text-[#3B2A1E]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-base text-[#7A6A5C] line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  {discount && (
                    <span className="text-xs font-semibold text-[#C2603A]">
                      Save {discount}%
                    </span>
                  )}
                </>
              )}
            </div>

            <p className="mt-2 text-xs font-medium">
              {product.stock > 5 ? (
                <span className="text-[#2F5D50] inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> In stock ({product.stock} available)
                </span>
              ) : product.stock > 0 ? (
                <span className="text-[#C2603A]">
                  Low stock — only {product.stock} left
                </span>
              ) : (
                <span className="text-[#C2603A]">Currently out of stock</span>
              )}
            </p>
          </div>

          <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
            {product.description}
          </p>

          {/* Quantity & CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E8DFD0] bg-[#FFFFFF] rounded-[2px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 flex items-center justify-center hover:bg-[#FAF7F2]"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))
                  }
                  aria-label="Increase quantity"
                  className="w-11 h-11 flex items-center justify-center hover:bg-[#FAF7F2]"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => addToCart(product, quantity, true)}
                className="flex-1 h-11 px-5 bg-[#3B2A1E] hover:bg-[#2F5D50] disabled:bg-[#7A6A5C] text-[#FAF7F2] text-sm font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{product.stock <= 0 ? 'Out of Stock' : t('addToCart')}</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                aria-label="Toggle wishlist"
                className={`w-11 h-11 border border-[#E8DFD0] rounded-[2px] bg-[#FFFFFF] flex items-center justify-center transition-colors ${
                  wishlisted ? 'text-[#C2603A]' : 'text-[#3B2A1E] hover:text-[#C2603A]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => {
                addToCart(product, quantity, false);
                navigate('/checkout');
              }}
              className="w-full h-11 border border-[#3B2A1E] text-[#3B2A1E] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] disabled:opacity-50 text-sm font-semibold rounded-[2px] transition-colors"
            >
              {t('buyNow')}
            </button>
          </div>

          {/* Delivery Estimate Note */}
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-4 space-y-2 text-xs text-[#7A6A5C]">
            <p className="flex items-center gap-2 text-[#3B2A1E] font-medium">
              <Truck className="w-4 h-4 text-[#2F5D50] shrink-0" />
              <span>Inside Dhaka: 1–3 days (৳70) · Outside Dhaka: 3–5 days (৳130)</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#2F5D50] shrink-0" />
              <span>Free delivery on orders over {formatPrice(3000)} · Cash on Delivery available</span>
            </p>
          </div>

          {/* Expandable Accordions */}
          <div className="border-t border-[#E8DFD0] divide-y divide-[#E8DFD0]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? '' : acc.id)}
                    aria-expanded={isOpen}
                    className="w-full py-3.5 flex items-center justify-between text-left text-sm font-semibold text-[#3B2A1E]"
                  >
                    <span>{acc.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A6A5C] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-4 text-sm text-[#7A6A5C] leading-relaxed">
                      {acc.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Social Share */}
          <div className="pt-2 flex items-center justify-between text-xs text-[#7A6A5C]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#3B2A1E]">
              <Share2 className="w-3.5 h-3.5" />
              Share this piece
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#E8DFD0] bg-[#FFFFFF] rounded-[2px] hover:border-[#3B2A1E]"
              >
                <Copy className="w-3 h-3" />
                <span>Copy link</span>
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(
                  `${product.name} (${formatPrice(product.price)}) at DESHI: ${window.location.href}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 border border-[#E8DFD0] bg-[#FFFFFF] rounded-[2px] hover:border-[#2F5D50] text-[#2F5D50]"
              >
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  window.location.href
                )}`}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 border border-[#E8DFD0] bg-[#FFFFFF] rounded-[2px] hover:border-[#3B2A1E]"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-20 pt-14 border-t border-[#E8DFD0]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl font-medium text-[#3B2A1E]">
              Customer Reviews
            </h2>
            <p className="text-sm text-[#7A6A5C] mt-1 tabular-nums">
              Rated {product.rating.toFixed(1)} out of 5 based on{' '}
              {product.reviewCount + reviews.length} shoppers across Bangladesh
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowReviewForm((prev) => !prev)}
            className="px-5 py-2.5 border border-[#3B2A1E] text-xs font-semibold rounded-[2px] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] transition-colors self-start"
          >
            {showReviewForm ? 'Cancel' : 'Write a Review'}
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleReviewSubmit}
            className="mb-8 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 max-w-2xl space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#3B2A1E] mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={reviewAuthor}
                  onChange={(e) => setReviewAuthor(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]"
                  placeholder="e.g. Samira Rahman"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3B2A1E] mb-1">
                  City / Area
                </label>
                <input
                  type="text"
                  value={reviewLocation}
                  onChange={(e) => setReviewLocation(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]"
                  placeholder="e.g. Banani, Dhaka"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-[#3B2A1E] mb-1">
                  Rating
                </label>
                <select
                  value={reviewRating}
                  onChange={(e) => setReviewRating(Number(e.target.value))}
                  className="w-full px-3 py-2 text-sm border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]"
                >
                  <option value={5}>5 Stars — Loved it</option>
                  <option value={4}>4 Stars — Very good</option>
                  <option value={3}>3 Stars — Good</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#3B2A1E] mb-1">
                  Review Headline
                </label>
                <input
                  type="text"
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]"
                  placeholder="Short summary"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#3B2A1E] mb-1">
                Your Review *
              </label>
              <textarea
                rows={3}
                required
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]"
                placeholder="Tell others about the weave, size, or everyday use..."
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#2F5D50] text-[#FAF7F2] text-xs font-semibold rounded-[2px]"
            >
              Submit Review
            </button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p className="text-sm text-[#7A6A5C] bg-[#FFFFFF] border border-[#E8DFD0] p-6 rounded-[3px]">
            Be the first to share your thoughts on {product.name}.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs text-[#7A6A5C]">
                  <span className="inline-flex items-center gap-0.5 text-[#B8935A]">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </span>
                  <span>{rev.date}</span>
                </div>
                <h3 className="font-serif text-lg font-semibold text-[#3B2A1E]">
                  {rev.title}
                </h3>
                <p className="text-sm text-[#7A6A5C] leading-relaxed">{rev.comment}</p>
                <p className="text-xs text-[#3B2A1E] font-medium pt-1">
                  {rev.author} · <span className="text-[#7A6A5C] font-normal">{rev.location}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related Products */}
      <section className="mt-20 pt-14 border-t border-[#E8DFD0]">
        <h2 className="font-serif text-3xl font-medium text-[#3B2A1E] mb-8">
          You may also like
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>
    </div>
  );
}
