import React from 'react';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function CartPage() {
  const {
    state,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    setOrderNotes,
    t,
  } = useStore();

  const navigate = useNavigate();

  useSEO({
    title: 'Shopping Bag | DESHI',
    description: 'Review your selected sustainable Bangladeshi jute essentials before checkout.',
  });

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-16">
      <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#3B2A1E] mb-8">
        {t('cartTitle')}
      </h1>

      {state.cart.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] py-20 px-6 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF7F2] border border-[#E8DFD0] flex items-center justify-center text-[#7A6A5C]">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h2 className="font-serif text-2xl text-[#3B2A1E]">{t('emptyCart')}</h2>
          <p className="text-sm text-[#7A6A5C] max-w-md mx-auto">
            Explore our collection of handwoven totes, storage baskets, and natural home decor.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] transition-colors"
          >
            <span>{t('continueShopping')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Line Items */}
          <div className="lg:col-span-8 space-y-5">
            {/* Free Delivery Progress */}
            <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-sm text-[#3B2A1E]">
                <Truck className="w-4 h-4 text-[#2F5D50] shrink-0" />
                {remaining === 0 ? (
                  <span className="font-medium text-[#2F5D50]">
                    You have unlocked FREE delivery anywhere in Bangladesh!
                  </span>
                ) : (
                  <span>
                    Add <strong className="tabular-nums">{formatPrice(remaining)}</strong> more to
                    unlock <strong>Free Delivery</strong> (orders over {formatPrice(FREE_DELIVERY_THRESHOLD)})
                  </span>
                )}
              </div>
              <div className="mt-2.5 h-2 w-full bg-[#E8DFD0]/70 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2F5D50] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] divide-y divide-[#E8DFD0]">
              {state.cart.map((item) => (
                <div key={item.product.id} className="p-4 sm:p-6 flex gap-4 sm:gap-6">
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="w-24 h-28 sm:w-28 sm:h-32 bg-[#F3EDE2] rounded-[2px] overflow-hidden shrink-0 border border-[#E8DFD0]"
                  >
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="font-serif text-xl font-semibold text-[#3B2A1E] hover:text-[#2F5D50]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#7A6A5C] mt-1 tabular-nums">
                          Unit price: {formatPrice(item.product.price)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1.5 text-[#7A6A5C] hover:text-[#C2603A]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <div className="inline-flex items-center border border-[#E8DFD0] bg-[#FAF7F2] rounded-[2px]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#E8DFD0]/50"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-10 text-center text-sm font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.product.id,
                              Math.min(item.product.stock, item.quantity + 1)
                            )
                          }
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#E8DFD0]/50"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-base font-semibold text-[#3B2A1E] tabular-nums">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-5">
              <label
                htmlFor="cart-notes"
                className="block text-sm font-medium text-[#3B2A1E] mb-2"
              >
                Order Notes / Gift Message
              </label>
              <textarea
                id="cart-notes"
                rows={3}
                value={state.orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
                placeholder="Write a personal note or special delivery instruction..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
              />
            </div>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-5 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-medium text-[#3B2A1E] pb-3 border-b border-[#E8DFD0]">
              Order Summary
            </h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#7A6A5C]">{t('subtotal')}</span>
                <span className="font-semibold text-[#3B2A1E] tabular-nums">
                  {formatPrice(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7A6A5C]">Estimated Delivery</span>
                <span className="text-[#3B2A1E] tabular-nums">
                  {cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 'FREE' : '৳70 – ৳130'}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E8DFD0] space-y-3">
              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-3.5 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors"
              >
                <span>Proceed to {t('checkout')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/shop"
                className="block text-center text-xs font-medium text-[#7A6A5C] hover:text-[#3B2A1E] py-1"
              >
                {t('continueShopping')}
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
