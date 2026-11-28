import React from 'react';
import { ArrowRight, CheckCircle2, HandHeart, Leaf, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ZoomableImage } from '../components/ZoomableImage';
import { ARTISAN_GROUPS, SITE_IMAGES } from '../data/siteContent';
import { useSEO } from '../utils/seo';

export default function ArtisansPage() {
  useSEO({
    title: 'Our Artisans & Fair Craftsmanship | DESHI Bangladesh',
    description:
      'Meet the rural Bangladeshi women artisans and cooperatives behind DESHI’s handwoven, biodegradable jute lifestyle products.',
    ogImage: SITE_IMAGES.artisanHero,
  });

  const steps = [
    {
      num: '01',
      title: 'Artisans',
      desc: 'Rural cooperatives in Rangpur, Jashore, Jamalpur, and Faridpur spin, braid, and weave sun-dried golden jute.',
    },
    {
      num: '02',
      title: 'Quality Check',
      desc: 'Each piece is inspected at our Dhaka atelier for stitch strength, clean edges, and consistent sizing.',
    },
    {
      num: '03',
      title: 'DESHI',
      desc: 'Packaged cleanly without plastic, accompanied by the origin story of the hands that crafted it.',
    },
    {
      num: '04',
      title: 'You',
      desc: 'Delivered straight to your home anywhere in Bangladesh — durable, biodegradable, and made for daily life.',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#FFFFFF] border-b border-[#E8DFD0] py-14 lg:py-20">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
              Our Artisans
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3B2A1E] leading-tight">
              Woven by skilled hands across Bangladesh.
            </h1>
            <p className="text-base text-[#7A6A5C] leading-relaxed">
              Every DESHI bag, basket, and table runner begins in rural village courtyards where
              craftsmanship is passed from mother to daughter. We partner directly with women-led
              artisan groups so value stays in the communities that create it.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[4/3] bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] overflow-hidden">
            <ZoomableImage
              src={SITE_IMAGES.artisanHero}
              alt="Bangladeshi rural women artisans working with golden jute"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-8 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2F5D50]">
              Our Mission
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              Connecting heritage craft with modern life
            </h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
              Connect Bangladeshi craftsmanship with modern consumers through thoughtfully designed,
              sustainable jute products, ensuring fair opportunities and long-term value for local
              artisans.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-8 space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B8935A]">
              Our Vision
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              A proud Bangladeshi lifestyle standard
            </h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
              Become a leading Bangladeshi sustainable lifestyle brand, recognized for quality,
              design, ethical sourcing, and meaningful contribution to local artisan communities.
            </p>
          </div>
        </div>
      </section>

      {/* How DESHI Works */}
      <section className="py-16 bg-[#FFFFFF] border-y border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#2F5D50]">
              Direct Model
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E] mt-2">
              How DESHI Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div
                key={s.num}
                className="p-6 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[3px] space-y-3"
              >
                <span className="font-serif text-2xl font-semibold text-[#B8935A] block">
                  {s.num}
                </span>
                <h3 className="font-serif text-xl font-semibold text-[#3B2A1E]">{s.title}</h3>
                <p className="text-sm text-[#7A6A5C] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan Group Profiles */}
      <section className="py-16 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
            Our Partner Artisan Collectives
          </h2>
          <p className="text-sm sm:text-base text-[#7A6A5C] mt-2">
            Finished products are sourced directly from regional cooperatives across Bangladesh and
            sold under one trusted brand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARTISAN_GROUPS.map((group) => (
            <article
              key={group.id}
              className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#F3EDE2]">
                <ZoomableImage
                  src={group.image}
                  alt={group.name}
                  showHint={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-3">
                <div>
                  <p className="text-xs text-[#2F5D50] font-semibold">
                    {group.region} · {group.artisansCount}
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-[#3B2A1E] mt-1">
                    {group.name}
                  </h3>
                  <p className="text-xs font-medium text-[#B8935A] mt-1">{group.specialty}</p>
                  <p className="text-sm text-[#7A6A5C] mt-3 leading-relaxed">{group.story}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Fair Pay & Jute Sustainability */}
      <section className="py-16 bg-jute-weave border-t border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-8 space-y-4">
            <HandHeart className="w-6 h-6 text-[#2F5D50]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              Our Fair-Pay Commitment
            </h2>
            <p className="text-sm text-[#7A6A5C] leading-relaxed">
              We agree on transparent piece rates together with collective leaders before production
              begins, pay advances for raw materials so families never take high-interest loans,
              and invest in safer, ergonomic weaving tools.
            </p>
            <ul className="space-y-2 text-sm text-[#3B2A1E]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>Direct contracts with zero middlemen</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>Upfront material stipends and timely final settlement</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>Year-round recurring production cycles</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-8 space-y-4">
            <Leaf className="w-6 h-6 text-[#2F5D50]" />
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              Why Jute, the Golden Fibre
            </h2>
            <p className="text-sm text-[#7A6A5C] leading-relaxed">
              Bangladesh’s delta soil and monsoon rains naturally nurture jute without artificial
              irrigation. A single hectare of jute plants absorbs up to 15 tonnes of CO₂ and
              releases 11 tonnes of oxygen during its 120-day growth cycle.
            </p>
            <ul className="space-y-2 text-sm text-[#3B2A1E]">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>100% biodegradable and compostable at end of life</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>Zero microplastics shed during daily use</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#2F5D50] shrink-0" />
                <span>Enriches soil fertility for subsequent rice crops</span>
              </li>
            </ul>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5D50] hover:underline"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
