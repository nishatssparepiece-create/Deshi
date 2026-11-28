import React, { useEffect, useState } from 'react';
import { CheckCircle2, Package, Search, Truck } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { orderService } from '../services/orderService';
import type { Order, OrderStatus } from '../types';
import { formatDateBD, formatPrice } from '../utils/format';
import { useSEO } from '../utils/seo';

const TIMELINE_STEPS: OrderStatus[] = [
  'Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
];

export default function TrackOrderPage() {
  const [searchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('id') ?? '');
  const [phone, setPhone] = useState(searchParams.get('phone') ?? '');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useSEO({
    title: 'Track Your Order | DESHI',
    description: 'Check real-time fulfillment and delivery status for your DESHI Bangladesh order.',
  });

  useEffect(() => {
    const qId = searchParams.get('id');
    const qPhone = searchParams.get('phone');
    if (qId && qPhone) {
      const matched = orderService.trackOrder(qId, qPhone);
      if (matched) {
        setFoundOrder(matched);
      }
    }
  }, [searchParams]);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim() || !phone.trim()) {
      setErrorMsg('Please enter both your Order ID and mobile phone number.');
      setFoundOrder(null);
      return;
    }
    const matched = orderService.trackOrder(orderId, phone);
    if (!matched) {
      setErrorMsg('No matching order found. Please check your Order ID (e.g. DS-240001) and phone number.');
      setFoundOrder(null);
    } else {
      setErrorMsg('');
      setFoundOrder(matched);
    }
  };

  const currentStepIdx = foundOrder
    ? TIMELINE_STEPS.indexOf(foundOrder.status)
    : -1;

  return (
    <div className="max-w-[920px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#3B2A1E]">
          Track Your Order
        </h1>
        <p className="text-sm text-[#7A6A5C]">
          Enter your order number and phone number to view live fulfillment progress.
        </p>
      </div>

      {/* Lookup Form */}
      <form
        onSubmit={handleTrack}
        className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sm:p-8 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="track-id" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
              Order ID *
            </label>
            <input
              id="track-id"
              type="text"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              placeholder="e.g. DS-240001"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] uppercase focus:outline-none focus:border-[#2F5D50]"
            />
          </div>

          <div>
            <label htmlFor="track-phone" className="block text-xs font-semibold text-[#3B2A1E] mb-1.5">
              Phone Number *
            </label>
            <input
              id="track-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="01712345678"
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
            />
          </div>
        </div>

        {errorMsg && <p className="text-xs text-[#C2603A]">{errorMsg}</p>}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setOrderId('DS-240001');
              setPhone('01712345678');
              const sample = orderService.trackOrder('DS-240001', '01712345678');
              if (sample) {
                setFoundOrder(sample);
                setErrorMsg('');
              }
            }}
            className="text-xs text-[#2F5D50] hover:underline text-left"
          >
            Try demo order: DS-240001 · 01712345678
          </button>

          <button
            type="submit"
            className="px-6 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] inline-flex items-center justify-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Track Status</span>
          </button>
        </div>
      </form>

      {/* Result Timeline */}
      {foundOrder && (
        <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sm:p-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#E8DFD0]">
            <div>
              <p className="text-xs text-[#7A6A5C]">Order #{foundOrder.id}</p>
              <h2 className="font-serif text-2xl font-semibold text-[#3B2A1E]">
                Status: {foundOrder.status}
              </h2>
            </div>
            <div className="text-sm text-[#7A6A5C] sm:text-right">
              <p>Placed {formatDateBD(foundOrder.createdAt)}</p>
              <p className="font-semibold text-[#3B2A1E] tabular-nums">
                Total: {formatPrice(foundOrder.total)}
              </p>
            </div>
          </div>

          {foundOrder.status === 'Cancelled' ? (
            <div className="p-4 bg-[#C2603A]/10 border border-[#C2603A]/30 rounded-[2px] text-sm text-[#C2603A]">
              This order has been cancelled. Contact our Dhaka support desk if you need assistance.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
              {TIMELINE_STEPS.map((step, idx) => {
                const completed = idx <= currentStepIdx;
                const active = idx === currentStepIdx;
                return (
                  <div
                    key={step}
                    className={`p-3.5 border rounded-[2px] flex sm:flex-col items-center sm:items-start gap-3 sm:gap-2 ${
                      completed
                        ? 'border-[#2F5D50] bg-[#FAF7F2]'
                        : 'border-[#E8DFD0] opacity-55'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        completed
                          ? 'bg-[#2F5D50] text-[#FAF7F2]'
                          : 'bg-[#E8DFD0] text-[#7A6A5C]'
                      }`}
                    >
                      {step === 'Shipped' ? (
                        <Truck className="w-3.5 h-3.5" />
                      ) : step === 'Delivered' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <Package className="w-3.5 h-3.5" />
                      )}
                    </div>
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          active ? 'text-[#2F5D50]' : 'text-[#3B2A1E]'
                        }`}
                      >
                        {step}
                      </p>
                      <p className="text-[11px] text-[#7A6A5C]">
                        {completed ? 'Completed' : 'Pending'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="pt-4 border-t border-[#E8DFD0] text-sm space-y-2">
            <p className="font-semibold text-[#3B2A1E]">
              Delivering to: {foundOrder.address.fullAddress}, {foundOrder.address.area},{' '}
              {foundOrder.address.district}
            </p>
            <ul className="text-xs text-[#7A6A5C] space-y-1">
              {foundOrder.items.map((item) => (
                <li key={item.productId} className="tabular-nums">
                  {item.quantity}× {item.name} — {formatPrice(item.price * item.quantity)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
