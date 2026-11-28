import React, { useState } from 'react';
import { Award, CheckCircle2, Layers, Leaf, PackageCheck, Sparkles } from 'lucide-react';
import { ZoomableImage } from '../components/ZoomableImage';
import { SITE_IMAGES } from '../data/siteContent';
import { validateBDPhone, validateEmail } from '../utils/format';
import { useSEO } from '../utils/seo';

const GIFTING_PROGRAMS = [
  {
    title: 'Conference & Event Totes',
    subtitle: 'Minimum 50 pieces',
    description:
      'Structured natural jute totes and laptop sleeves with woven cotton tags, discreet blind debossing, or botanical dye accents for summits and team offsites.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuANjC0FiOJkQXWmHLRpFkjwRkmb41UkcnoXodBUkvW8qpYS9_sgo1rCDc4fnCWBFwt_JWnfCuxc0qQxhVaUxCj72s4x1saF30cUHxBoyHTw8umWvAv1IZGApwz_cXhfIORdKvK2d3aoBSyRwaY3o7IUe0h96tbJt7AvGkF77R33znQX3-nv8yNr3Xmnh7rHXpVxnvXEe9pJ7H5qGZmcepDd61Cgn0QhDTG1YIzEOn5l',
  },
  {
    title: 'Festive & Client Gift Hampers',
    subtitle: 'Minimum 25 sets',
    description:
      'Curated Eid, Pohela Boishakh, and year-end hampers featuring coiled storage baskets, table runners, and woven desk accessories presented plastic-free.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCuf4eHEOzdH_UOoRSKkXpBMAGt23sGa_H4SvJUkq46fz3jR61VE3ym9Aa78vr5MhNzWbYFoHtiPHQHzQspLxTZBM9JxMs7J5O0BNpN8wulCG-uDY_qvNMNE5dvvdLsRzOiqp8UUOhu23PIu9yeLBv5RisvESvBv1ftDy9La4DD0oJ8QLIW7fZ22rC2PNBuXNL_a8uxD9GVnNSz6d_qahzGldVhbpNg7372z-nJld_-',
  },
  {
    title: 'Hospitality & Dining Collections',
    subtitle: 'Custom sizing available',
    description:
      'Braided placemats, coasters, bottle totes, and acoustic wall pieces tailored for boutique hotels, cafés, and architectural interiors across Bangladesh and abroad.',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAifdfwp2C5TrKPin-VMH76ArYt8vAs4oG7wbgDN0PQXWljyT7ds65uIAMIsBoPAeOTdFe9PquBuAsqNxI5bI_HgBRmrtF5W6j7u776EI_t7zhb9JCe4pJfUnrqgir6YiXLKzkYKFblNNcWuWQqVqEnbEqhBKG8SZheGkhHWicnIu5NhANt0w_XxSlgVrkTI5m9SWdl6A-OgoYOwrvEXGxEIsPYrjXF70UazYDQfYwx',
  },
];

const PRODUCTION_STEPS = [
  {
    step: '01',
    title: 'Brief & Curation',
    desc: 'Share your quantity, budget per gift, timeline, and branding preferences.',
  },
  {
    step: '02',
    title: 'Sampling & Labelling',
    desc: 'We prepare a physical prototype with custom woven labels or natural tag inserts.',
  },
  {
    step: '03',
    title: 'Artisan Production',
    desc: 'Crafted by our partner women’s collectives in Rangpur, Jamalpur, and Jashore.',
  },
  {
    step: '04',
    title: 'Quality Check & Delivery',
    desc: 'Individually inspected in Dhaka and delivered on schedule in plastic-free packaging.',
  },
];

export default function CorporatePage() {
  useSEO({
    title: 'Corporate Gifting & Custom Quote | DESHI',
    description:
      'Thoughtful, custom-branded sustainable jute gifting and hospitality commissions handcrafted in Bangladesh.',
  });

  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState('50–150 pieces');
  const [interest, setInterest] = useState('Custom Jute Totes & Laptop Sleeves');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !contactPerson.trim()) {
      setFormError('Please provide your company name and contact person.');
      return;
    }
    if (!validateEmail(email)) {
      setFormError('Please provide a valid work email address.');
      return;
    }
    if (!validateBDPhone(phone)) {
      setFormError('Please enter a valid Bangladesh contact number (e.g. 017XXXXXXXX).');
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#FAF7F2]">
      {/* Hero Banner */}
      <section className="border-b border-[#E8DFD0] bg-[#F3EDE2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#2F5D50] font-semibold">
              Bespoke Commissions &amp; Gifting
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#3B2A1E] leading-[1.1]">
              Meaningful Bangladeshi craft, tailored for your organization.
            </h1>
            <p className="text-base text-[#7A6A5C] leading-relaxed max-w-xl">
              From executive conference totes to festive client hampers, every DESHI bespoke order
              pairs refined design with traceable rural women’s craftsmanship—delivered without
              single-use plastic.
            </p>
            <div className="pt-2 flex flex-wrap gap-6 text-xs text-[#3B2A1E] font-medium">
              <span className="inline-flex items-center gap-2">
                <Leaf className="w-4 h-4 text-[#2F5D50]" />
                100% Natural Golden Jute
              </span>
              <span className="inline-flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#2F5D50]" />
                Custom Woven Labels &amp; Packaging
              </span>
              <span className="inline-flex items-center gap-2">
                <Award className="w-4 h-4 text-[#2F5D50]" />
                Artisan Impact Story Card Included
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-[2px] border border-[#E8DFD0] bg-[#D9C6A5]">
              <ZoomableImage
                src={SITE_IMAGES.editorialBanner}
                alt="DESHI custom handcrafted jute gifting collection"
                eager
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Concepts */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="max-w-2xl mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6A5C] font-semibold mb-2">
            Curated Possibilities
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-[#3B2A1E]">
            Gifting &amp; Custom Programs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {GIFTING_PROGRAMS.map((program) => (
            <div
              key={program.title}
              className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/5] bg-[#F3EDE2] overflow-hidden">
                <ZoomableImage
                  src={program.image}
                  alt={program.title}
                  showHint={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-[#2F5D50] font-semibold mb-1">
                    {program.subtitle}
                  </p>
                  <h3 className="font-serif text-2xl text-[#3B2A1E] mb-2">{program.title}</h3>
                  <p className="text-sm text-[#7A6A5C] leading-relaxed">{program.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-[#E8DFD0] bg-[#F3EDE2] bg-jute-weave py-16">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-10">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7A6A5C] font-semibold mb-2">
              How It Works
            </p>
            <h2 className="font-serif text-3xl text-[#3B2A1E]">From Brief to Delivery</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTION_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#FFFFFF] border border-[#E8DFD0] p-6 rounded-[2px] space-y-2.5"
              >
                <span className="font-serif text-2xl text-[#B8935A] font-semibold block">
                  {item.step}
                </span>
                <h3 className="font-serif text-xl text-[#3B2A1E]">{item.title}</h3>
                <p className="text-sm text-[#7A6A5C] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#2F5D50] font-semibold">
              Start a Conversation
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-[#3B2A1E]">
              Request a Custom Quote &amp; Lookbook
            </h2>
            <p className="text-sm text-[#7A6A5C] leading-relaxed">
              Our Dhaka studio team responds within one business day with tiered Taka pricing,
              customization options, and realistic production lead times.
            </p>
            <div className="space-y-3 pt-2 text-sm text-[#3B2A1E]">
              <div className="flex items-start gap-3">
                <PackageCheck className="w-4 h-4 text-[#2F5D50] shrink-0 mt-1" />
                <p>Sample turnaround within 5–7 working days in Dhaka.</p>
              </div>
              <div className="flex items-start gap-3">
                <Sparkles className="w-4 h-4 text-[#2F5D50] shrink-0 mt-1" />
                <p>VAT invoice and corporate bank transfer supported.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E8DFD0] p-6 sm:p-8 rounded-[2px]">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#2F5D50] mx-auto" />
                <h3 className="font-serif text-2xl text-[#3B2A1E]">
                  Thank you, {contactPerson}.
                </h3>
                <p className="text-sm text-[#7A6A5C] max-w-md mx-auto leading-relaxed">
                  Your bespoke gifting inquiry for <strong>{companyName}</strong> ({quantity}) has
                  been received. Our Dhaka team will reach out via {phone} or {email} within one
                  business day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setCompanyName('');
                    setContactPerson('');
                    setEmail('');
                    setPhone('');
                    setNotes('');
                  }}
                  className="px-5 py-2.5 border border-[#E8DFD0] text-xs font-medium text-[#3B2A1E] hover:border-[#3B2A1E] rounded-[2px]"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Organization name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="017XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Estimated Quantity
                    </label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    >
                      <option value="25–50 pieces">25–50 pieces</option>
                      <option value="50–150 pieces">50–150 pieces</option>
                      <option value="150–500 pieces">150–500 pieces</option>
                      <option value="500+ pieces">500+ pieces</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                      Primary Interest
                    </label>
                    <select
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                    >
                      <option value="Custom Jute Totes & Laptop Sleeves">
                        Custom Jute Totes &amp; Laptop Sleeves
                      </option>
                      <option value="Festive & Client Gift Hampers">
                        Festive &amp; Client Gift Hampers
                      </option>
                      <option value="Hospitality & Tableware">Hospitality &amp; Tableware</option>
                      <option value="Mixed Curated Gift Box">Mixed Curated Gift Box</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#3B2A1E] mb-1.5">
                    Project Notes, Target Date &amp; Branding Ideas
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share preferred delivery date, custom logo placement, or target budget per piece..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD0] rounded-[2px] focus:outline-none focus:border-[#2F5D50]"
                  />
                </div>

                {formError && <p className="text-xs text-[#C2603A]">{formError}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] hover:bg-[#2F5D50] transition-colors"
                >
                  Submit Gifting Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
