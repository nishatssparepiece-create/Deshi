import React from 'react';
import { ArrowRight, Compass, HandHeart, Leaf, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ZoomableImage } from '../components/ZoomableImage';
import { SITE_IMAGES } from '../data/siteContent';
import { useSEO } from '../utils/seo';

export default function AboutPage() {
  useSEO({
    title: 'About DESHI — Our Story, Mission & Values',
    description:
      'Learn how DESHI brings Bangladeshi golden jute craftsmanship into modern, sustainable everyday living.',
    ogImage: SITE_IMAGES.editorialBanner,
  });

  const values = [
    {
      icon: HandHeart,
      title: 'Dignified Craft',
      text: 'Every weave represents real time, mastery, and fair compensation for rural women artisans across Bangladesh.',
    },
    {
      icon: Compass,
      title: 'Modern Restraint',
      text: 'We design quiet, enduring silhouettes that belong naturally in contemporary homes and workdays.',
    },
    {
      icon: Leaf,
      title: 'Earth-First Fibre',
      text: 'Natural, rainwater-fed Bangladeshi jute that returns cleanly to the earth without synthetic residue.',
    },
    {
      icon: ShieldCheck,
      title: 'Honest Quality',
      text: 'No corners cut on linings, stitching, or hardware—crafted to be used daily for years.',
    },
  ];

  return (
    <div className="w-full">
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
              About DESHI · Dhaka, Bangladesh
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#3B2A1E] leading-tight">
              Woven by hands. Made for life.
            </h1>
            <p className="text-base text-[#7A6A5C] leading-relaxed">
              DESHI was born in Dhaka with a simple conviction: Bangladesh’s iconic golden fibre
              deserves to be experienced not as a disposable sack, but as thoughtful, enduring
              design for modern living.
            </p>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
              Working closely with skilled artisan groups across rural Bangladesh—especially women
              weavers—we co-develop everyday bags, home storage, rugs, and accessories that honour
              traditional handloom skills while meeting contemporary standards of finish and utility.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] overflow-hidden">
            <ZoomableImage
              src={SITE_IMAGES.editorialBanner}
              alt="DESHI living collection crafted in Bangladesh"
              eager
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FFFFFF] border-y border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[3px] space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              Our Mission
            </h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
              Connect Bangladeshi craftsmanship with modern consumers through thoughtfully designed,
              sustainable jute products, ensuring fair opportunities and long-term value for local
              artisans.
            </p>
          </div>
          <div className="p-8 bg-[#FAF7F2] border border-[#E8DFD0] rounded-[3px] space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#3B2A1E]">
              Our Vision
            </h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
              Become a leading Bangladeshi sustainable lifestyle brand, recognized for quality,
              design, ethical sourcing, and contribution to local artisan communities.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E] mb-10">
          What Guides Us
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val) => {
            const Icon = val.icon;
            return (
              <div
                key={val.title}
                className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-3"
              >
                <Icon className="w-5 h-5 text-[#2F5D50]" />
                <h3 className="font-serif text-xl font-semibold text-[#3B2A1E]">{val.title}</h3>
                <p className="text-sm text-[#7A6A5C] leading-relaxed">{val.text}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-semibold rounded-[2px] transition-colors"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/artisans"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#3B2A1E] text-[#3B2A1E] hover:bg-[#FFFFFF] text-sm font-semibold rounded-[2px] transition-colors"
          >
            <span>Meet Our Artisans</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
