import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { FAQS } from '../data/siteContent';
import { validateBDPhone, validateEmail } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  useSEO({
    title: 'Contact & FAQ | DESHI Dhaka Studio',
    description:
      'Reach the DESHI studio in Banani, Dhaka via email, phone, or WhatsApp, or browse answers to frequently asked questions.',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!validateEmail(email)) next.email = 'Please enter a valid email address.';
    if (phone.trim() && !validateBDPhone(phone)) {
      next.phone = 'Enter a valid Bangladesh phone number (e.g. 017XXXXXXXX).';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }

    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    }
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-16">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
          Get in Touch
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3B2A1E] mt-2">
          Contact DESHI
        </h1>
        <p className="text-sm sm:text-base text-[#7A6A5C] mt-3">
          Questions about an order, product care, or sizing? Our Dhaka team responds within a few
          hours, Saturday through Thursday (10 AM – 8 PM BST).
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 sm:p-8">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#2F5D50]/10 text-[#2F5D50] flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h2 className="font-serif text-2xl text-[#3B2A1E]">Message Received</h2>
              <p className="text-sm text-[#7A6A5C] max-w-md mx-auto">
                Thank you for writing to DESHI. Our customer care team in Dhaka will get back to you
                shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-5 py-2.5 border border-[#3B2A1E] text-xs font-semibold rounded-[2px]"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-serif text-2xl font-medium text-[#3B2A1E] mb-2">
                Send Us a Note
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    placeholder="Full name"
                  />
                  {errors.name && <p className="text-xs text-[#C2603A] mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold mb-1.5">
                    Phone Number (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    placeholder="01XXXXXXXXX"
                  />
                  {errors.phone && <p className="text-xs text-[#C2603A] mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-semibold mb-1.5">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-[#C2603A] mt-1">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                  placeholder="How can we help?"
                />
                {errors.message && (
                  <p className="text-xs text-[#C2603A] mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="px-7 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-[#3B2A1E]">Dhaka Studio</h2>
            <div className="space-y-3 text-sm text-[#7A6A5C]">
              <p className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#2F5D50] mt-0.5 shrink-0" />
                <span>House 24, Road 11, Block F, Banani, Dhaka 1213, Bangladesh</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <a href="tel:+8801711000000" className="hover:text-[#3B2A1E]">
                  +880 1711-000000
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <a href="mailto:hello@deshibd.com" className="hover:text-[#3B2A1E]">
                  hello@deshibd.com
                </a>
              </p>
            </div>

            <a
              href="https://wa.me/8801711000000"
              target="_blank"
              rel="noreferrer"
              className="mt-2 w-full py-3 px-4 bg-[#2F5D50] hover:bg-[#3B2A1E] text-[#FAF7F2] text-xs font-semibold rounded-[2px] flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] p-6 space-y-3">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#2F5D50]">
              Organizations &amp; Events
            </p>
            <h3 className="font-serif text-xl font-medium text-[#3B2A1E]">
              Corporate Gifting &amp; Custom Quotes
            </h3>
            <p className="text-xs text-[#7A6A5C] leading-relaxed">
              Looking for branded conference totes, Eid gift hampers, or bespoke bulk jute orders?
            </p>
            <Link
              to="/corporate"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2F5D50] hover:text-[#3B2A1E] transition-colors"
            >
              <span>Request a Corporate Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section id="faq" className="pt-8 border-t border-[#E8DFD0] max-w-3xl">
        <h2 className="font-serif text-3xl font-medium text-[#3B2A1E] mb-6">
          Frequently Asked Questions
        </h2>
        <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] divide-y divide-[#E8DFD0]">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="px-6">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between text-left text-sm sm:text-base font-semibold text-[#3B2A1E]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#7A6A5C] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#7A6A5C] leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
