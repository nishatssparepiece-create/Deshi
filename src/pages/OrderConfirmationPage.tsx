import React from 'react';
import { ArrowRight, CheckCircle2, PackageCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { SafeImage } from '../components/SafeImage';
import { orderService } from '../services/orderService';
import { formatDateBD, formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function OrderConfirmationPage() {
  const { orderId } = useParams<{ orderId: string }>();
  const order = orderId ? orderService.getOrderById(orderId) : undefined;

  useSEO({
    title: order ? `Order ${order.id} Confirmed | DESHI` : 'Order Confirmation | DESHI',
    description: 'Thank you for supporting Bangladeshi rural jute artisans with DESHI.',
  });

  if (!order) {
    return (
      <div className="max-w-[800px] mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-4xl text-[#3B2A1E]">Order not found</h1>
        <p className="text-sm text-[#7A6A5C]">
          We couldn’t locate order {orderId}. You can check your status on our Order Tracking page.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/track-order"
            className="px-6 py-3 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-semibold rounded-[2px]"
          >
            Track Order
          </Link>
          <Link
            to="/shop"
            className="px-6 py-3 border border-[#3B2A1E] text-[#3B2A1E] text-sm font-semibold rounded-[2px]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sm:p-10 space-y-8">
        <div className="text-center space-y-3 pb-6 border-b border-[#E8DFD0]">
          <div className="w-14 h-14 mx-auto rounded-full bg-[#2F5D50]/10 text-[#2F5D50] flex items-center justify-center">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
            Thank you for your order
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
            Order #{order.id} Confirmed
          </h1>
          <p className="text-sm text-[#7A6A5C] max-w-lg mx-auto">
            We’ve received your order and begun preparing your handwoven jute pieces at our Dhaka
            studio. Expected delivery: <strong className="text-[#3B2A1E]">{order.expectedDelivery}</strong>.
          </p>
        </div>

        {/* Order Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5C]">
              Customer &amp; Delivery
            </h2>
            <p className="font-semibold text-[#3B2A1E]">{order.customer.name}</p>
            <p className="text-[#7A6A5C]">{order.customer.phone}</p>
            <p className="text-[#7A6A5C]">
              {order.address.fullAddress}, {order.address.area}, {order.address.district},{' '}
              {order.address.division}
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-[#7A6A5C]">
              Payment &amp; Status
            </h2>
            <p className="text-[#3B2A1E]">
              Placed on: <strong>{formatDateBD(order.createdAt)}</strong>
            </p>
            <p className="text-[#3B2A1E]">
              Method:{' '}
              <strong>
                {order.paymentMethod === 'cod'
                  ? 'Cash on Delivery'
                  : 'Online Payment (SSLCommerz)'}
              </strong>
            </p>
            <p className="text-[#3B2A1E]">
              Payment Status:{' '}
              <strong className={order.paymentStatus === 'Paid' ? 'text-[#2F5D50]' : ''}>
                {order.paymentStatus}
              </strong>
              {order.transactionId && (
                <span className="text-xs text-[#7A6A5C] ml-1.5">({order.transactionId})</span>
              )}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="border-t border-[#E8DFD0] pt-6 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-[#3B2A1E]">Items Ordered</h2>
          <div className="divide-y divide-[#E8DFD0]">
            {order.items.map((item) => (
              <div key={item.productId} className="py-3 flex items-center gap-4">
                <div className="w-14 h-16 bg-[#F3EDE2] border border-[#E8DFD0] rounded-[2px] overflow-hidden shrink-0">
                  <SafeImage src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/product/${item.slug}`}
                    className="font-serif text-base font-semibold text-[#3B2A1E] hover:text-[#2F5D50]"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-[#7A6A5C] tabular-nums">
                    Qty: {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <span className="text-sm font-semibold text-[#3B2A1E] tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E8DFD0] space-y-2 text-sm max-w-xs ml-auto">
            <div className="flex justify-between text-[#7A6A5C]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPrice(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-[#2F5D50]">
                <span>Discount ({order.couponCode})</span>
                <span className="tabular-nums">-{formatPrice(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#7A6A5C]">
              <span>Delivery</span>
              <span className="tabular-nums">
                {order.deliveryCharge === 0 ? 'FREE' : formatPrice(order.deliveryCharge)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#E8DFD0] text-base font-semibold text-[#3B2A1E]">
              <span>Total</span>
              <span className="tabular-nums">{formatPrice(order.total)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-[#E8DFD0] flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to={`/track-order?id=${encodeURIComponent(order.id)}&phone=${encodeURIComponent(
              order.customer.phone
            )}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#3B2A1E] text-[#3B2A1E] hover:bg-[#FAF7F2] text-sm font-semibold rounded-[2px] transition-colors"
          >
            <PackageCheck className="w-4 h-4" />
            <span>Track Order</span>
          </Link>
          <Link
            to="/shop"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
