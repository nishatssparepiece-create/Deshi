import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  Tag,
  Truck,
  X,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { FREE_DELIVERY_THRESHOLD, useStore } from '../context/StoreContext';
import { BANGLADESH_DIVISIONS, DHAKA_CITY_AREAS } from '../data/bangladeshLocations';
import { orderService } from '../services/orderService';
import type { PaymentMethod } from '../types';
import { trackBeginCheckout, trackPurchase } from '../utils/analytics';
import {
  formatPrice,
  normalizeBDPhone,
  validateBDPhone,
  validateEmail,
} from '../utils/format';
import { useSEO } from '../utils/seo';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  area?: string;
  fullAddress?: string;
}

export default function CheckoutPage() {
  const { state, cartSubtotal, clearCart, addOrderToState, showToast } = useStore();
  const navigate = useNavigate();

  const [name, setName] = useState(state.user?.name ?? '');
  const [phone, setPhone] = useState(state.user?.phone ?? '');
  const [email, setEmail] = useState(state.user?.email ?? '');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [area, setArea] = useState('Banani');
  const [fullAddress, setFullAddress] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState(state.orderNotes ?? '');

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    label: string;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});

  // SSLCommerz simulated payment modal state
  const [sslModalOpen, setSslModalOpen] = useState(false);
  const [sslChannel, setSslChannel] = useState<'bKash' | 'Nagad' | 'Visa / Mastercard'>('bKash');
  const [isProcessing, setIsProcessing] = useState(false);

  useSEO({
    title: 'Checkout | DESHI',
    description: 'Complete your DESHI order with Cash on Delivery or SSLCommerz online payment.',
  });

  useEffect(() => {
    if (state.cart.length > 0) {
      trackBeginCheckout(
        cartSubtotal,
        state.cart.reduce((sum, i) => sum + i.quantity, 0)
      );
    }
  }, [cartSubtotal, state.cart]);

  const districtOptions = useMemo(() => {
    return (
      BANGLADESH_DIVISIONS.find((d) => d.division === division)?.districts ?? ['Dhaka']
    );
  }, [division]);

  const isInsideDhaka = division === 'Dhaka' && district === 'Dhaka';
  const baseDeliveryCharge = isInsideDhaka ? 70 : 130;
  const deliveryCharge = cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : baseDeliveryCharge;

  // Recalculate percentage coupon if subtotal changes
  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.code === 'DESHI10') {
      return Math.round(cartSubtotal * 0.1);
    }
    if (appliedCoupon.code === 'WELCOME100') {
      return Math.min(100, cartSubtotal);
    }
    return appliedCoupon.discount;
  }, [appliedCoupon, cartSubtotal]);

  const totalPayable = Math.max(0, cartSubtotal - discountAmount + deliveryCharge);

  const handleDivisionChange = (newDiv: string) => {
    setDivision(newDiv);
    const firstDist =
      BANGLADESH_DIVISIONS.find((d) => d.division === newDiv)?.districts[0] ?? '';
    setDistrict(firstDist);
    if (newDiv === 'Dhaka' && firstDist === 'Dhaka') {
      setArea(DHAKA_CITY_AREAS[0]);
    } else {
      setArea('');
    }
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError('Enter a coupon code.');
      return;
    }
    if (code === 'DESHI10') {
      setAppliedCoupon({
        code,
        discount: Math.round(cartSubtotal * 0.1),
        label: '10% off order',
      });
      setCouponError('');
      showToast('Coupon DESHI10 applied (10% off).', 'success');
    } else if (code === 'WELCOME100') {
      setAppliedCoupon({
        code,
        discount: Math.min(100, cartSubtotal),
        label: '৳100 off welcome gift',
      });
      setCouponError('');
      showToast('Coupon WELCOME100 applied (৳100 off).', 'success');
    } else {
      setCouponError('Invalid code. Try DESHI10 or WELCOME100.');
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter the recipient’s full name.';
    }
    if (!validateBDPhone(phone)) {
      nextErrors.phone = 'Enter a valid Bangladesh mobile number (e.g. 01712345678).';
    }
    if (email.trim() && !validateEmail(email)) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (!area.trim()) {
      nextErrors.area = 'Please select or enter your Area / Thana.';
    }
    if (!fullAddress.trim() || fullAddress.trim().length < 8) {
      nextErrors.fullAddress = 'Please enter house, road, and flat/landmark details.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const finalizeOrder = (paymentStatus: 'Pending' | 'Paid', transactionId?: string) => {
    const order = orderService.createOrder({
      customer: {
        name: name.trim(),
        phone: normalizeBDPhone(phone),
        email: email.trim() || undefined,
      },
      address: {
        division,
        district,
        area: area.trim(),
        fullAddress: fullAddress.trim(),
        deliveryNotes: deliveryNotes.trim() || undefined,
      },
      items: state.cart.map((c) => ({
        productId: c.product.id,
        slug: c.product.slug,
        name: c.product.name,
        price: c.product.price,
        quantity: c.quantity,
        image: c.product.images[0],
      })),
      subtotal: cartSubtotal,
      deliveryCharge,
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      total: totalPayable,
      paymentMethod,
      paymentStatus,
      transactionId,
      orderNotes: state.orderNotes || undefined,
      expectedDelivery: isInsideDhaka
        ? '1–3 business days (Inside Dhaka)'
        : '3–5 business days (Outside Dhaka)',
      userId: state.user?.id,
    });

    addOrderToState(order);
    trackPurchase(order);
    clearCart();
    navigate(`/order-confirmation/${order.id}`);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please fix the highlighted fields before placing your order.', 'error');
      return;
    }

    if (paymentMethod === 'sslcommerz') {
      /**
       * SSLCOMMERZ API PLUG-IN POINT:
       * In production, send order draft to your Express/Firebase backend route `/api/sslcommerz/init`
       * and redirect window.location.href to the GatewayPageURL returned by SSLCommerz.
       * Here we open an interactive simulated SSLCommerz payment sheet.
       */
      setSslModalOpen(true);
      return;
    }

    finalizeOrder('Pending');
  };

  const handleSimulatedSSLSuccess = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setSslModalOpen(false);
      const txId = `SSL-${sslChannel.slice(0, 3).toUpperCase()}-${Math.floor(
        100000 + Math.random() * 900000
      )}`;
      finalizeOrder('Paid', txId);
    }, 900);
  };

  if (state.cart.length === 0) {
    return (
      <div className="max-w-[820px] mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#3B2A1E]">Your bag is empty</h1>
        <p className="text-sm text-[#7A6A5C]">
          Add handcrafted jute products to your shopping bag before checking out.
        </p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-semibold rounded-[2px]"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <div className="mb-8 pb-5 border-b border-[#E8DFD0] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
            Checkout
          </h1>
          <p className="text-xs sm:text-sm text-[#7A6A5C] mt-1">
            Guest checkout — no account required. Fast delivery across all 64 districts.
          </p>
        </div>
        <Link to="/cart" className="text-xs font-semibold text-[#2F5D50] hover:underline">
          Edit Shopping Bag
        </Link>
      </div>

      <form
        onSubmit={handleCheckoutSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left: Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Contact Information */}
          <section className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#3B2A1E]">
              1. Contact Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label htmlFor="chk-name" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="chk-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="e.g. Nafisa Rahman"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                />
                {errors.name && <p className="text-xs text-[#C2603A] mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  Bangladesh Mobile Number *
                </label>
                <input
                  id="chk-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: undefined });
                  }}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                />
                {errors.phone && <p className="text-xs text-[#C2603A] mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="chk-email" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  Email (Optional)
                </label>
                <input
                  id="chk-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                />
                {errors.email && <p className="text-xs text-[#C2603A] mt-1">{errors.email}</p>}
              </div>
            </div>
          </section>

          {/* Delivery Address */}
          <section className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif text-2xl font-medium text-[#3B2A1E]">
                2. Delivery Address
              </h2>
              <span className="text-xs font-medium text-[#2F5D50]">
                {deliveryCharge === 0
                  ? 'Free Delivery Unlocked'
                  : isInsideDhaka
                    ? 'Inside Dhaka Zone · ৳70'
                    : 'Outside Dhaka Zone · ৳130'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="chk-division" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  Division *
                </label>
                <select
                  id="chk-division"
                  value={division}
                  onChange={(e) => handleDivisionChange(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                >
                  {BANGLADESH_DIVISIONS.map((d) => (
                    <option key={d.division} value={d.division}>
                      {d.division}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-district" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  District *
                </label>
                <select
                  id="chk-district"
                  value={district}
                  onChange={(e) => {
                    const nextDistrict = e.target.value;
                    setDistrict(nextDistrict);
                    if (division === 'Dhaka' && nextDistrict === 'Dhaka') {
                      setArea(DHAKA_CITY_AREAS[0]);
                    } else {
                      setArea('');
                    }
                  }}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                >
                  {districtOptions.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-area" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                  Area / Thana *
                </label>
                {isInsideDhaka ? (
                  <select
                    id="chk-area"
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      if (errors.area) setErrors({ ...errors, area: undefined });
                    }}
                    className="w-full px-3 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                  >
                    {DHAKA_CITY_AREAS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="chk-area"
                    type="text"
                    value={area}
                    onChange={(e) => {
                      setArea(e.target.value);
                      if (errors.area) setErrors({ ...errors, area: undefined });
                    }}
                    placeholder="Upazila / Thana"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                  />
                )}
                {errors.area && <p className="text-xs text-[#C2603A] mt-1">{errors.area}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="chk-address" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                Full Street Address (House, Road, Flat) *
              </label>
              <textarea
                id="chk-address"
                rows={2}
                value={fullAddress}
                onChange={(e) => {
                  setFullAddress(e.target.value);
                  if (errors.fullAddress) setErrors({ ...errors, fullAddress: undefined });
                }}
                placeholder="House 14, Road 7, Flat 3A..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
              />
              {errors.fullAddress && (
                <p className="text-xs text-[#C2603A] mt-1">{errors.fullAddress}</p>
              )}
            </div>

            <div>
              <label htmlFor="chk-notes" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
                Delivery Notes (Optional)
              </label>
              <input
                id="chk-notes"
                type="text"
                value={deliveryNotes}
                onChange={(e) => setDeliveryNotes(e.target.value)}
                placeholder="e.g. Call 15 mins before delivery"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
              />
            </div>
          </section>

          {/* Payment Method */}
          <section className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#3B2A1E]">
              3. Payment Method
            </h2>

            <div className="space-y-3">
              <label
                className={`flex items-start gap-3.5 p-4 border rounded-[3px] cursor-pointer transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#2F5D50] bg-[#FAF7F2]'
                    : 'border-[#E8DFD0] bg-[#FFFFFF]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#2F5D50]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#3B2A1E]">
                      Cash on Delivery (COD)
                    </span>
                    <Truck className="w-4 h-4 text-[#2F5D50]" />
                  </div>
                  <p className="text-xs text-[#7A6A5C] mt-1">
                    Pay in cash directly to our rider when your package arrives at your door.
                  </p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3.5 p-4 border rounded-[3px] cursor-pointer transition-colors ${
                  paymentMethod === 'sslcommerz'
                    ? 'border-[#2F5D50] bg-[#FAF7F2]'
                    : 'border-[#E8DFD0] bg-[#FFFFFF]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="sslcommerz"
                  checked={paymentMethod === 'sslcommerz'}
                  onChange={() => setPaymentMethod('sslcommerz')}
                  className="mt-1 accent-[#2F5D50]"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-[#3B2A1E]">
                      Pay Online (bKash / Nagad / Card via SSLCommerz)
                    </span>
                    <CreditCard className="w-4 h-4 text-[#2F5D50]" />
                  </div>
                  <p className="text-xs text-[#7A6A5C] mt-1">
                    Instant payment via bKash, Nagad, Visa, or Mastercard through SSLCommerz.
                  </p>
                </div>
              </label>
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-5 lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl font-medium text-[#3B2A1E] pb-3 border-b border-[#E8DFD0]">
            Order Summary
          </h2>

          {/* Items */}
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {state.cart.map((item) => (
              <div key={item.product.id} className="flex items-center gap-3">
                <div className="w-14 h-16 bg-[#F3EDE2] rounded-[2px] overflow-hidden shrink-0 border border-[#E8DFD0]">
                  <SafeImage
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm font-semibold text-[#3B2A1E] truncate">
                    {item.product.name}
                  </p>
                  <p className="text-xs text-[#7A6A5C] tabular-nums">
                    Qty: {item.quantity} × {formatPrice(item.product.price)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#3B2A1E] tabular-nums shrink-0">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {/* Coupon Field */}
          <div className="pt-4 border-t border-[#E8DFD0] space-y-2">
            {appliedCoupon ? (
              <div className="flex items-center justify-between px-3 py-2 bg-[#FAF7F2] border border-[#2F5D50]/30 rounded-[2px] text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#2F5D50] font-semibold">
                  <Tag className="w-3.5 h-3.5" />
                  <span>
                    {appliedCoupon.code} ({appliedCoupon.label})
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setAppliedCoupon(null)}
                  className="text-[#7A6A5C] hover:text-[#C2603A]"
                  aria-label="Remove coupon"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => {
                      setCouponInput(e.target.value);
                      if (couponError) setCouponError('');
                    }}
                    placeholder="Coupon code (DESHI10 or WELCOME100)"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] uppercase focus:outline-none focus:border-[#2F5D50]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-[#3B2A1E] text-[#FAF7F2] text-xs font-semibold rounded-[2px] hover:bg-[#2F5D50] transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {couponError && <p className="text-xs text-[#C2603A] mt-1">{couponError}</p>}
              </div>
            )}
          </div>

          {/* Totals */}
          <div className="pt-4 border-t border-[#E8DFD0] space-y-2.5 text-sm">
            <div className="flex justify-between">
              <span className="text-[#7A6A5C]">Subtotal</span>
              <span className="font-medium text-[#3B2A1E] tabular-nums">
                {formatPrice(cartSubtotal)}
              </span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[#2F5D50]">
                <span>Discount ({appliedCoupon?.code})</span>
                <span className="font-medium tabular-nums">-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[#7A6A5C]">
                Delivery ({isInsideDhaka ? 'Inside Dhaka' : 'Outside Dhaka'})
              </span>
              <span className="font-medium text-[#3B2A1E] tabular-nums">
                {deliveryCharge === 0 ? 'FREE' : formatPrice(deliveryCharge)}
              </span>
            </div>

            <div className="pt-3 border-t border-[#E8DFD0] flex items-baseline justify-between">
              <span className="font-serif text-xl font-semibold text-[#3B2A1E]">Total</span>
              <span className="text-2xl font-semibold text-[#3B2A1E] tabular-nums">
                {formatPrice(totalPayable)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors"
          >
            <Lock className="w-4 h-4" />
            <span>
              {paymentMethod === 'sslcommerz'
                ? `Continue to Pay ${formatPrice(totalPayable)}`
                : `Place Order · ${formatPrice(totalPayable)}`}
            </span>
          </button>

          <p className="text-[11px] text-[#7A6A5C] flex items-center justify-center gap-1.5 text-center">
            <ShieldCheck className="w-3.5 h-3.5 text-[#2F5D50]" />
            <span>100% authentic artisan-crafted jute · 7-day easy return</span>
          </p>
        </aside>
      </form>

      {/* Simulated SSLCommerz Payment Gateway Modal */}
      {sslModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2A1E]/55 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="SSLCommerz Payment Gateway"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8DFD0] pb-3">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#2F5D50] font-semibold">
                  SSLCommerz Sandbox Checkout
                </p>
                <h3 className="font-serif text-2xl font-semibold text-[#3B2A1E]">
                  Pay {formatPrice(totalPayable)}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSslModalOpen(false)}
                aria-label="Cancel payment"
                className="p-1.5 text-[#7A6A5C] hover:text-[#3B2A1E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#7A6A5C]">
              Select your preferred digital payment channel below to simulate a verified
              SSLCommerz transaction.
            </p>

            <div className="grid grid-cols-3 gap-2.5">
              {(['bKash', 'Nagad', 'Visa / Mastercard'] as const).map((channel) => (
                <button
                  key={channel}
                  type="button"
                  onClick={() => setSslChannel(channel)}
                  className={`py-2.5 px-2 text-xs font-semibold border rounded-[2px] transition-colors ${
                    sslChannel === channel
                      ? 'border-[#2F5D50] bg-[#FAF7F2] text-[#2F5D50]'
                      : 'border-[#E8DFD0] text-[#3B2A1E]'
                  }`}
                >
                  {channel}
                </button>
              ))}
            </div>

            <div className="bg-[#FAF7F2] border border-[#E8DFD0] p-3.5 rounded-[2px] text-xs text-[#7A6A5C] space-y-1">
              <p>
                Merchant: <strong className="text-[#3B2A1E]">DESHI Lifestyle Bangladesh</strong>
              </p>
              <p>
                Channel: <strong className="text-[#3B2A1E]">{sslChannel}</strong>
              </p>
              <p>
                Amount: <strong className="text-[#3B2A1E] tabular-nums">{formatPrice(totalPayable)}</strong>
              </p>
            </div>

            <button
              type="button"
              disabled={isProcessing}
              onClick={handleSimulatedSSLSuccess}
              className="w-full py-3 bg-[#2F5D50] hover:bg-[#3B2A1E] text-[#FAF7F2] text-sm font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors disabled:opacity-70"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isProcessing ? 'Authorizing Payment...' : `Confirm ${sslChannel} Payment`}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
