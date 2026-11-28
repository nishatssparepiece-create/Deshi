import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/format';
import { SafeImage } from './SafeImage';

export function CartDrawer() {
  const {
    state,
    cartSubtotal,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    setOrderNotes,
    t,
  } = useStore();

  const navigate = useNavigate();

  if (!isCartDrawerOpen) return null;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-[#3B2A1E]/45 backdrop-blur-xs transition-opacity"
        onClick={() => setCartDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl border-l border-[#E8DFD0] flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 bg-[#FFFFFF] border-b border-[#E8DFD0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#2F5D50]" />
            <h2 className="font-serif text-xl font-semibold text-[#3B2A1E]">
              {t('cartTitle')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-[#7A6A5C] hover:text-[#3B2A1E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-5 py-3.5 bg-[#F3EDE2] border-b border-[#E8DFD0]">
          <div className="flex items-center gap-2 text-xs text-[#3B2A1E]">
            <Truck className="w-4 h-4 text-[#2F5D50] shrink-0" />
            {remainingForFree === 0 ? (
              <span className="font-medium text-[#2F5D50]">
                You’ve unlocked free delivery anywhere in Bangladesh!
              </span>
            ) : (
              <span>
                Add <strong className="tabular-nums">{formatPrice(remainingForFree)}</strong> more for{' '}
                <strong>free delivery</strong>
              </span>
            )}
          </div>
          <div className="mt-2 h-1.5 w-full bg-[#E8DFD0] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#2F5D50] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {state.cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#E8DFD0]/50 flex items-center justify-center text-[#7A6A5C]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="text-sm text-[#7A6A5C]">{t('emptyCart')}</p>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/shop');
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-[#3B2A1E] text-[#FAF7F2] text-xs font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
              >
                Explore Products
              </button>
            </div>
          ) : (
            <>
              {state.cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-3.5 bg-[#FFFFFF] p-3 border border-[#E8DFD0] rounded-[3px]"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-20 h-24 bg-[#F3EDE2] rounded-[2px] overflow-hidden shrink-0"
                  >
                    <SafeImage
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="font-serif text-base font-semibold text-[#3B2A1E] hover:text-[#2F5D50] line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#7A6A5C] tabular-nums mt-0.5">
                          {formatPrice(item.product.price)} each
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label={`Remove ${item.product.name}`}
                        className="p-1 text-[#7A6A5C] hover:text-[#C2603A]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#E8DFD0] rounded-[2px] bg-[#FAF7F2]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(item.product.id, item.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#3B2A1E] hover:bg-[#E8DFD0]/50"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold tabular-nums">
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
                          className="w-7 h-7 flex items-center justify-center text-[#3B2A1E] hover:bg-[#E8DFD0]/50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#3B2A1E] tabular-nums">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div className="pt-2">
                <label
                  htmlFor="drawer-order-notes"
                  className="block text-xs font-medium text-[#7A6A5C] mb-1.5"
                >
                  Order / Gift Note (Optional)
                </label>
                <textarea
                  id="drawer-order-notes"
                  rows={2}
                  value={state.orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Add a handwritten card note or delivery timing preference..."
                  className="w-full px-3 py-2 text-xs bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] text-[#3B2A1E] placeholder:text-[#7A6A5C]/70 focus:outline-none focus:border-[#2F5D50]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {state.cart.length > 0 && (
          <div className="p-5 bg-[#FFFFFF] border-t border-[#E8DFD0] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#7A6A5C]">{t('subtotal')}</span>
              <span className="text-lg font-semibold text-[#3B2A1E] tabular-nums">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            <p className="text-[11px] text-[#7A6A5C]">
              Delivery charge (Dhaka ৳70 / Outside ৳130) calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/cart');
                }}
                className="py-2.5 px-4 border border-[#3B2A1E] text-[#3B2A1E] hover:bg-[#FAF7F2] text-xs font-semibold rounded-[2px] transition-colors"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  setCartDrawerOpen(false);
                  navigate('/checkout');
                }}
                className="py-2.5 px-4 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-xs font-semibold rounded-[2px] transition-colors"
              >
                {t('checkout')}
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
