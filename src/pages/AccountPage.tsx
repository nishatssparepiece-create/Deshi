import React, { useState } from 'react';
import { ArrowRight, LogOut, Package, ShieldCheck, User as UserIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';
import { orderService } from '../services/orderService';
import type { OrderStatus } from '../types';
import { formatDateBD, formatPrice, validateBDPhone, validateEmail } from '../utils/format';
import { useSEO } from '../utils/seo';

function statusStyle(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-[#2F5D50]/12 text-[#2F5D50] border-[#2F5D50]/25';
    case 'Shipped':
      return 'bg-[#B8935A]/15 text-[#3B2A1E] border-[#B8935A]/35';
    case 'Cancelled':
      return 'bg-[#C2603A]/12 text-[#C2603A] border-[#C2603A]/30';
    default:
      return 'bg-[#F3EDE2] text-[#3B2A1E] border-[#E8DFD0]';
  }
}

export default function AccountPage() {
  useSEO({
    title: 'My Account | DESHI',
    description: 'Manage your DESHI profile, saved wishlist items, and Bangladesh order history.',
  });

  const { state, loginUser, logoutUser, showToast } = useStore();
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedId = identifier.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    const isEmail = trimmedId.includes('@');
    if (isEmail) {
      if (!validateEmail(trimmedId)) {
        setError('Please enter a valid email address.');
        return;
      }
    } else if (!validateBDPhone(trimmedId)) {
      setError('Please enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX) or email.');
      return;
    }

    setError('');
    loginUser(trimmedName, trimmedId);
    showToast(`Welcome back, ${trimmedName}.`, 'success');
  };

  const userOrders = state.user ? orderService.getOrdersByUser(state.user) : [];

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 md:py-16">
      <div className="mb-10 pb-6 border-b border-[#E8DFD0] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6A5C] font-semibold mb-2">
            DESHI Member
          </p>
          <h1 className="font-serif text-3xl md:text-4xl text-[#3B2A1E]">
            {state.user ? `Hello, ${state.user.name}` : 'Your DESHI Account'}
          </h1>
        </div>
        {state.user && (
          <button
            type="button"
            onClick={logoutUser}
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E8DFD0] bg-[#FFFFFF] text-xs font-medium text-[#3B2A1E] hover:border-[#3B2A1E] rounded-[2px] transition-colors self-start sm:self-auto"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        )}
      </div>

      {!state.user ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 bg-[#FFFFFF] border border-[#E8DFD0] p-6 sm:p-8 rounded-[2px]">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-full bg-[#F3EDE2] flex items-center justify-center text-[#2F5D50]">
                <UserIcon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#3B2A1E]">Sign In or Join</h2>
                <p className="text-xs text-[#7A6A5C]">
                  Use your phone number or email to view past orders and save favourites.
                </p>
              </div>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label
                  htmlFor="account-name"
                  className="block text-xs font-medium text-[#3B2A1E] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="account-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nafisa Rahman"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                />
              </div>

              <div>
                <label
                  htmlFor="account-identifier"
                  className="block text-xs font-medium text-[#3B2A1E] mb-1.5"
                >
                  Bangladesh Mobile Number or Email
                </label>
                <input
                  id="account-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="01712345678 or name@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                />
              </div>

              {error && <p className="text-xs text-[#C2603A]">{error}</p>}

              <button
                type="submit"
                className="w-full py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
              >
                Continue to Account
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-[#E8DFD0] flex items-start gap-2.5 text-xs text-[#7A6A5C]">
              <ShieldCheck className="w-4 h-4 text-[#2F5D50] shrink-0 mt-0.5" />
              <p>
                Quick demo profile stored locally in your browser. Tip: try phone{' '}
                <button
                  type="button"
                  onClick={() => {
                    setName('Nafisa Rahman');
                    setIdentifier('01712345678');
                    setError('');
                  }}
                  className="underline text-[#3B2A1E] font-medium hover:text-[#2F5D50]"
                >
                  01712345678
                </button>{' '}
                to preview a sample Dhaka order history.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="bg-[#F3EDE2] border border-[#E8DFD0] p-6 sm:p-8 rounded-[2px]">
              <h3 className="font-serif text-2xl text-[#3B2A1E] mb-3">
                Looking for a recent order?
              </h3>
              <p className="text-sm text-[#7A6A5C] leading-relaxed mb-5">
                You do not need an account to check delivery status. Enter your DESHI order number
                and phone number on our parcel tracker anytime.
              </p>
              <Link
                to="/track-order"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2F5D50] hover:text-[#3B2A1E]"
              >
                <span>Track an Order</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-6 sm:p-8 rounded-[2px]">
              <h3 className="font-serif text-xl text-[#3B2A1E] mb-2">Saved Wishlist</h3>
              <p className="text-sm text-[#7A6A5C] mb-4">
                You currently have {state.wishlist.length}{' '}
                {state.wishlist.length === 1 ? 'item' : 'items'} saved in your wishlist.
              </p>
              <Link
                to="/wishlist"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#3B2A1E] underline underline-offset-4 hover:text-[#2F5D50]"
              >
                View Wishlist
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Profile Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-6 rounded-[2px] space-y-4">
              <h2 className="font-serif text-2xl text-[#3B2A1E]">Profile Details</h2>
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-xs text-[#7A6A5C]">Name</p>
                  <p className="font-medium text-[#3B2A1E]">{state.user.name}</p>
                </div>
                {state.user.phone && (
                  <div>
                    <p className="text-xs text-[#7A6A5C]">Mobile Number</p>
                    <p className="font-medium text-[#3B2A1E]">{state.user.phone}</p>
                  </div>
                )}
                {state.user.email && (
                  <div>
                    <p className="text-xs text-[#7A6A5C]">Email</p>
                    <p className="font-medium text-[#3B2A1E]">{state.user.email}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-[#7A6A5C]">Member Since</p>
                  <p className="font-medium text-[#3B2A1E]">{formatDateBD(state.user.createdAt)}</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F3EDE2] border border-[#E8DFD0] p-6 rounded-[2px] space-y-3">
              <h3 className="font-serif text-xl text-[#3B2A1E]">Quick Shortcuts</h3>
              <div className="flex flex-col gap-2 text-sm">
                <Link to="/wishlist" className="text-[#3B2A1E] hover:text-[#2F5D50] underline underline-offset-4">
                  Saved Wishlist ({state.wishlist.length})
                </Link>
                <Link to="/track-order" className="text-[#3B2A1E] hover:text-[#2F5D50] underline underline-offset-4">
                  Track a Parcel
                </Link>
                <Link to="/shop" className="text-[#3B2A1E] hover:text-[#2F5D50] underline underline-offset-4">
                  Browse Jute Collection
                </Link>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="lg:col-span-8">
            <h2 className="font-serif text-2xl text-[#3B2A1E] mb-5">Order History</h2>

            {userOrders.length === 0 ? (
              <div className="bg-[#FFFFFF] border border-[#E8DFD0] p-10 text-center rounded-[2px]">
                <Package className="w-8 h-8 text-[#B8935A] mx-auto mb-3" />
                <p className="font-serif text-xl text-[#3B2A1E] mb-2">No orders placed yet</p>
                <p className="text-sm text-[#7A6A5C] mb-6 max-w-md mx-auto">
                  Orders placed using this phone number or email will automatically appear here.
                </p>
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
                >
                  Explore Handwoven Jute
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="space-y-5">
                {userOrders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E8DFD0]">
                      <div>
                        <p className="text-xs text-[#7A6A5C]">
                          Order <span className="font-semibold text-[#3B2A1E]">{order.id}</span> ·{' '}
                          {formatDateBD(order.createdAt)}
                        </p>
                        <p className="text-xs text-[#7A6A5C] mt-0.5">
                          Deliver to: {order.address.area}, {order.address.district}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-2.5 py-1 text-xs font-medium border rounded-[2px] ${statusStyle(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                        <span className="text-base font-semibold text-[#3B2A1E] tabular-nums">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>

                    <div className="py-4 space-y-3">
                      {order.items.map((item) => (
                        <div key={item.productId} className="flex items-center gap-3.5">
                          <Link
                            to={`/product/${item.slug}`}
                            className="w-12 h-14 bg-[#F3EDE2] border border-[#E8DFD0] shrink-0 overflow-hidden rounded-[2px]"
                          >
                            <SafeImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </Link>
                          <div className="flex-1 min-w-0">
                            <Link
                              to={`/product/${item.slug}`}
                              className="text-sm font-medium text-[#3B2A1E] hover:text-[#2F5D50] truncate block"
                            >
                              {item.name}
                            </Link>
                            <p className="text-xs text-[#7A6A5C]">
                              Qty: {item.quantity} × {formatPrice(item.price)}
                            </p>
                          </div>
                          <p className="text-sm font-medium text-[#3B2A1E] tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-[#E8DFD0] flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-[#7A6A5C]">
                        Payment:{' '}
                        <strong className="text-[#3B2A1E] font-medium">
                          {order.paymentMethod === 'cod' ? 'Cash on Delivery' : 'Online (SSLCommerz)'}
                        </strong>{' '}
                        ({order.paymentStatus})
                      </span>
                      <Link
                        to={`/order-confirmation/${order.id}`}
                        className="text-[#2F5D50] font-medium hover:underline underline-offset-4"
                      >
                        View Receipt &amp; Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
