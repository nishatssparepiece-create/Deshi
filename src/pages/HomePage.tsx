import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  HandHeart,
  Instagram,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { SafeImage } from '../components/SafeImage';
import { ZoomableImage } from '../components/ZoomableImage';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/products';
import { SITE_IMAGES, TESTIMONIALS } from '../data/siteContent';
import { formatPrice, validateEmail } from '../utils/format';
import { useSEO } from '../utils/seo';

export default function HomePage() {
  const { products, t } = useStore();
  const carouselRef = useRef<HTMLDivElement>(null);

  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  useSEO({
    title: 'DESHI — Woven by hands. Made for life. | Sustainable Jute Lifestyle',
    description:
      'Discover thoughtfully designed, biodegradable jute bags, baskets, rugs, and everyday essentials handcrafted by artisans across Bangladesh.',
    ogImage: SITE_IMAGES.heroBanner,
  });

  const newArrivals = products.filter((p) => p.isNew).slice(0, 8);
  const displayNewArrivals =
    newArrivals.length >= 8 ? newArrivals : products.slice(0, 8);
  const bestSellers = products.filter((p) => p.isBestSeller);

  const scrollCarousel = (dir: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = carouselRef.current.clientWidth * 0.75;
    carouselRef.current.scrollBy({
      left: dir === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateEmail(newsletterEmail)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  const whyItems = [
    {
      icon: HandHeart,
      title: 'Fair pay to artisans',
      desc: 'Direct partnerships with rural cooperatives in Rangpur, Jashore, and Jamalpur — zero middlemen.',
    },
    {
      icon: Leaf,
      title: 'Sustainable natural jute',
      desc: 'Rainwater-fed Bangladeshi golden fibre that is 100% biodegradable, plastic-free, and carbon-negative.',
    },
    {
      icon: ShieldCheck,
      title: 'Quality checked',
      desc: 'Every stitch, braid, and lining is inspected at our Dhaka studio for lasting everyday durability.',
    },
    {
      icon: Compass,
      title: 'Thoughtfully designed',
      desc: 'Traditional weaving reimagined in calm, architectural forms made for contemporary Bangladeshi homes.',
    },
  ];

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="w-full">
      {/* 3. Full-Width Lifestyle Hero */}
      <section className="relative w-full min-h-[76vh] lg:min-h-[82vh] flex items-center bg-[#3B2A1E] overflow-hidden">
        <SafeImage
          src={SITE_IMAGES.heroBanner}
          alt="Sunlit living room styled with handwoven Bangladeshi jute rugs and storage baskets"
          eager
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3B2A1E]/80 via-[#3B2A1E]/55 to-[#3B2A1E]/20" />

        <div className="relative z-10 max-w-[1360px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl text-[#FAF7F2]"
          >
            <p className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#D9C6A5] font-medium mb-4">
              {t('heroKicker')}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] tracking-tight">
              {t('heroHeadline')}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-[#FAF7F2]/90 leading-relaxed max-w-lg">
              {t('heroSubtext')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#FAF7F2] text-[#3B2A1E] hover:bg-[#D9C6A5] text-sm font-semibold tracking-wide rounded-[2px] transition-colors"
              >
                <span>{t('heroCtaPrimary')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/artisans"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#FAF7F2]/60 text-[#FAF7F2] hover:bg-[#FAF7F2]/10 text-sm font-medium tracking-wide rounded-[2px] transition-colors"
              >
                <span>{t('heroCtaSecondary')}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4. Category Tiles (4) */}
      <section className="py-16 lg:py-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
              {t('categoriesTitle')}
            </h2>
            <p className="text-sm text-[#7A6A5C] mt-1.5">{t('categoriesSubtitle')}</p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F5D50] hover:underline"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <Link
                to={`/category/${cat.slug}`}
                className="group block relative aspect-[4/5] bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] overflow-hidden"
              >
                <SafeImage
                  src={cat.image}
                  alt={`${cat.name} — DESHI sustainable jute collection`}
                  fallbackLabel={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B2A1E]/80 via-[#3B2A1E]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#FAF7F2]">
                      {cat.name}
                    </h3>
                    <span className="text-xs text-[#D9C6A5] inline-flex items-center gap-1 mt-1 group-hover:translate-x-1 transition-transform">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. New Arrivals Grid (8 products) */}
      <section className="py-16 lg:py-24 bg-[#FFFFFF] border-y border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
                {t('newArrivalsTitle')}
              </h2>
              <p className="text-sm text-[#7A6A5C] mt-1.5">{t('newArrivalsSubtitle')}</p>
            </div>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2F5D50] hover:underline"
            >
              <span>{t('viewAll')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {displayNewArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Large Split-Section Editorial Banner */}
      <section className="py-16 lg:py-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] overflow-hidden items-stretch">
          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-[480px] bg-[#F3EDE2]">
            <ZoomableImage
              src={SITE_IMAGES.editorialBanner}
              alt="The Natural Living Collection 2025 styled in a Dhaka residence"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-12 lg:p-14 flex flex-col justify-center bg-jute-weave">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
              Featured Collection
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E] mt-3 leading-tight">
              The Natural Living Edit
            </h2>
            <p className="text-sm sm:text-base text-[#7A6A5C] mt-4 leading-relaxed">
              Calm, tactile essentials for dining tables, living rooms, and quiet corners. Braided
              from golden monsoon jute without synthetic dyes or plastic stiffeners.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/category/home-living"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3B2A1E] hover:bg-[#2F5D50] text-[#FAF7F2] text-sm font-medium rounded-[2px] transition-colors"
              >
                <span>Shop Home &amp; Living</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Best Sellers Horizontal Carousel */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-y border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
                {t('bestSellersTitle')}
              </h2>
              <p className="text-sm text-[#7A6A5C] mt-1.5">{t('bestSellersSubtitle')}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                aria-label="Scroll best sellers left"
                className="w-10 h-10 rounded-full border border-[#E8DFD0] bg-[#FAF7F2] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                aria-label="Scroll best sellers right"
                className="w-10 h-10 rounded-full border border-[#E8DFD0] bg-[#FAF7F2] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-4 sm:gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-2"
          >
            {bestSellers.map((product) => (
              <div
                key={product.id}
                className="w-[240px] sm:w-[275px] shrink-0"
              >
                <ProductCard product={product} compact />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. "Made by hands across Bangladesh" Artisan Story Strip */}
      <section className="py-16 lg:py-24 bg-jute-weave border-b border-[#E8DFD0]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 aspect-[4/3] bg-[#F3EDE2] border border-[#E8DFD0] rounded-[3px] overflow-hidden">
              <ZoomableImage
                src={SITE_IMAGES.artisanHero}
                alt="Bangladeshi rural woman artisan weaving golden jute fibre in a sunlit courtyard"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#2F5D50]">
                Woven by hands · Made for life
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E] leading-tight">
                {t('artisanStripTitle')}
              </h2>
              <p className="text-sm sm:text-base text-[#7A6A5C] leading-relaxed">
                Every DESHI piece is crafted directly by skilled rural artisans—predominantly
                women—across Rangpur, Jashore, Jamalpur, and Faridpur. By removing commercial
                middlemen, we protect generational craft while ensuring dignified, steady income.
              </p>

              <div className="grid grid-cols-3 gap-4 py-5 border-y border-[#E8DFD0]">
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2A1E] block tabular-nums">
                    50+
                  </span>
                  <span className="text-xs text-[#7A6A5C] mt-0.5 block">Artisan families</span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#2F5D50] block tabular-nums">
                    100%
                  </span>
                  <span className="text-xs text-[#7A6A5C] mt-0.5 block">Natural jute</span>
                </div>
                <div>
                  <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2A1E] block">
                    Fair pay
                  </span>
                  <span className="text-xs text-[#7A6A5C] mt-0.5 block">Always, upfront</span>
                </div>
              </div>

              <Link
                to="/artisans"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2F5D50] hover:bg-[#3B2A1E] text-[#FAF7F2] text-sm font-medium rounded-[2px] transition-colors"
              >
                <span>Meet Our Artisans</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why DESHI (4 Icon Blocks) */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
              {t('whyDeshiTitle')}
            </h2>
            <p className="text-sm text-[#7A6A5C] mt-2">
              Honest materials, respectful partnerships, and objects built for real everyday use.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#FFFFFF] border border-[#E8DFD0] rounded-[3px] p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-[2px] bg-[#FAF7F2] border border-[#E8DFD0] flex items-center justify-center text-[#2F5D50]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#3B2A1E]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#7A6A5C] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Customer Reviews / Testimonials Slider */}
      <section className="py-16 lg:py-20 bg-[#FFFFFF] border-y border-[#E8DFD0]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A6A5C]">
            {t('testimonialsTitle')}
          </span>
          <div className="mt-6 min-h-[160px] flex flex-col justify-center">
            <blockquote className="font-serif text-2xl sm:text-3xl text-[#3B2A1E] leading-relaxed">
              “{activeTestimonial.quote}”
            </blockquote>
            <div className="mt-5 text-sm text-[#7A6A5C]">
              <span className="font-semibold text-[#3B2A1E]">{activeTestimonial.name}</span>
              <span className="mx-2">·</span>
              <span>{activeTestimonial.location}</span>
              <span className="mx-2">·</span>
              <span className="text-[#2F5D50]">{activeTestimonial.product}</span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
              }
              aria-label="Previous testimonial"
              className="w-9 h-9 rounded-full border border-[#E8DFD0] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTestimonialIdx(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === testimonialIdx ? 'w-6 bg-[#2F5D50]' : 'w-2 bg-[#D9C6A5]'
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-9 h-9 rounded-full border border-[#E8DFD0] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 11. Instagram-style Photo Grid (6 images) */}
      <section className="py-16 lg:py-20 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#3B2A1E]">
              {t('instagramTitle')}
            </h2>
            <p className="text-sm text-[#7A6A5C] mt-1">
              Everyday moments from Dhaka apartments and village weaving courtyards.
            </p>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2F5D50] hover:underline"
          >
            <Instagram className="w-4 h-4" />
            <span>{t('followInsta')}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {SITE_IMAGES.instagramGallery.map((post, idx) => (
            <div
              key={idx}
              title={post.caption}
              className="relative aspect-square bg-[#F3EDE2] border border-[#E8DFD0] rounded-[2px] overflow-hidden"
            >
              <ZoomableImage
                src={post.url}
                alt={post.caption}
                showHint={false}
                zoomScale={1.35}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 12. Newsletter Signup */}
      <section className="pb-16 lg:pb-24 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-[#3B2A1E] text-[#FAF7F2] rounded-[3px] p-8 sm:p-12 lg:p-14 bg-jute-weave-dark">
          <div className="max-w-xl mx-auto text-center">
            <Sparkles className="w-5 h-5 text-[#D9C6A5] mx-auto mb-3" />
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">
              {t('newsletterTitle')}
            </h2>
            <p className="text-sm sm:text-base text-[#D9C6A5] mt-2.5">
              {t('newsletterSub')}
            </p>

            {newsletterSuccess ? (
              <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-[#2F5D50] text-[#FAF7F2] text-sm rounded-[2px]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for joining the DESHI journal. Welcome!</span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletterSubmit}
                noValidate
                className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
              >
                <div className="flex-1 text-left">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError('');
                    }}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-[#FAF7F2] text-[#3B2A1E] placeholder:text-[#7A6A5C] text-sm rounded-[2px] focus:outline-none"
                  />
                  {newsletterError && (
                    <p className="text-xs text-[#F3B09A] mt-1.5">{newsletterError}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#B8935A] hover:bg-[#D9C6A5] text-[#3B2A1E] text-sm font-semibold rounded-[2px] transition-colors whitespace-nowrap self-start sm:self-stretch"
                >
                  {t('newsletterBtn')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
