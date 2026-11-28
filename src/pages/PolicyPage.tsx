import React from 'react';
import { Link } from 'react-router-dom';
import { useSEO } from '../utils/seo';

type PolicyType = 'shipping' | 'returns' | 'privacy' | 'terms';

const POLICY_CONTENT: Record<
  PolicyType,
  {
    title: string;
    subtitle: string;
    sections: { heading: string; body: string }[];
  }
> = {
  shipping: {
    title: 'Shipping & Delivery',
    subtitle: 'Reliable doorstep delivery across Dhaka and all 64 districts of Bangladesh.',
    sections: [
      {
        heading: 'Delivery Zones & Fees',
        body: 'Inside Dhaka Metropolitan areas: flat ৳70 delivery charge (1–3 business days). Outside Dhaka across all 64 districts: flat ৳130 delivery charge (3–5 business days) via our nationwide courier partners (Pathao, Steadfast, and RedX).',
      },
      {
        heading: 'Free Delivery Threshold',
        body: 'Orders with a product subtotal of ৳3,000 or more automatically qualify for free delivery anywhere in Bangladesh.',
      },
      {
        heading: 'Plastic-Free Packaging',
        body: 'All orders are dispatched from our Banani studio wrapped in unbleached kraft paper and biodegradable cotton twine—never bubble wrap or single-use polybags.',
      },
    ],
  },
  returns: {
    title: 'Returns & Exchange Policy',
    subtitle: '7-day straightforward returns and exchanges on unused DESHI items.',
    sections: [
      {
        heading: '7-Day Return Window',
        body: 'If an item does not fit your space or arrives with a manufacturing defect, you may request an exchange or return within 7 days of delivery. Items must be unused, unwashed, and in original tags and packaging.',
      },
      {
        heading: 'Damaged or Incorrect Items',
        body: 'If you receive a damaged or wrong piece, DESHI covers 100% of pickup and replacement courier charges. Please share a photo with our Dhaka support desk within 48 hours of delivery.',
      },
      {
        heading: 'Refunds',
        body: 'Approved refunds for online payments (bKash, Nagad, or card) are processed back to your original payment method within 5–7 working days.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How DESHI Bangladesh handles your personal contact and delivery information.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you place an order or contact us, we collect only the details needed to fulfill and deliver your parcel: your name, Bangladesh mobile number, optional email address, and delivery address.',
      },
      {
        heading: 'How We Use Your Data',
        body: 'Your information is used strictly to confirm orders, coordinate courier dispatch, and send updates if you choose to subscribe to our journal. We never sell or rent customer lists.',
      },
      {
        heading: 'Payment Security',
        body: 'Online payments are processed through SSLCommerz’s encrypted gateway. DESHI never stores your bKash PIN, Nagad PIN, or card details on our servers.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Guidelines governing orders placed on the DESHI Bangladesh online store.',
    sections: [
      {
        heading: 'Handcrafted Natural Variations',
        body: 'Because DESHI goods are hand-braided and hand-loomed from natural Bangladeshi golden jute, slight variations in weave tone, fibre grain, and exact dimensions (±1 cm) are inherent marks of authentic artisan work.',
      },
      {
        heading: 'Pricing & Currency',
        body: 'All listed prices are in Bangladeshi Taka (BDT ৳) and include applicable local VAT. Delivery charges are clearly shown at checkout before order confirmation.',
      },
      {
        heading: 'Governing Law',
        body: 'These terms are governed by the applicable e-commerce and consumer protection laws of the People’s Republic of Bangladesh.',
      },
    ],
  },
};

export default function PolicyPage({ type }: { type: PolicyType }) {
  const doc = POLICY_CONTENT[type];

  useSEO({
    title: `${doc.title} | DESHI Bangladesh`,
    description: doc.subtitle,
  });

  return (
    <div className="max-w-[860px] mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
      <div className="pb-6 border-b border-[#E8DFD0] space-y-2">
        <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#3B2A1E]">
          {doc.title}
        </h1>
        <p className="text-sm sm:text-base text-[#7A6A5C]">{doc.subtitle}</p>
      </div>

      <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sm:p-10 space-y-7">
        {doc.sections.map((sec) => (
          <section key={sec.heading} className="space-y-2">
            <h2 className="font-serif text-2xl font-medium text-[#3B2A1E]">{sec.heading}</h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>

      <div className="text-sm text-[#7A6A5C]">
        Need further help?{' '}
        <Link to="/contact" className="text-[#2F5D50] font-semibold hover:underline">
          Contact our Dhaka studio
        </Link>
        .
      </div>
    </div>
  );
}
