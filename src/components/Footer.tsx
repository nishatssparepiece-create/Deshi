import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="bg-[#F3EDE2] border-t border-[#E8DFD0] text-[#3B2A1E] pt-16 pb-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#E8DFD0]">
          {/* Brand Blurb */}
          <div className="lg:col-span-4 space-y-4">
            <Logo size="md" />
            <p className="text-sm text-[#7A6A5C] leading-relaxed max-w-sm">
              Woven by hands. Made for life. A Bangladeshi sustainable jute lifestyle brand
              connecting rural women artisans with thoughtful everyday design.
            </p>
            <div className="space-y-1.5 text-xs text-[#7A6A5C]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#2F5D50] shrink-0" />
                <span>Road 11, Banani, Dhaka 1213, Bangladesh</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#2F5D50] shrink-0" />
                <a href="tel:+8801711000000" className="hover:text-[#3B2A1E]">
                  +880 1711-000000
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#2F5D50] shrink-0" />
                <a href="mailto:hello@deshibd.com" className="hover:text-[#3B2A1E]">
                  hello@deshibd.com
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                aria-label="DESHI on Instagram"
                className="w-9 h-9 rounded-full border border-[#E8DFD0] bg-[#FFFFFF] flex items-center justify-center text-[#3B2A1E] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="DESHI on Facebook"
                className="w-9 h-9 rounded-full border border-[#E8DFD0] bg-[#FFFFFF] flex items-center justify-center text-[#3B2A1E] hover:bg-[#3B2A1E] hover:text-[#FAF7F2] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-semibold text-[#3B2A1E] mb-4">Shop</h3>
            <ul className="space-y-2.5 text-sm text-[#7A6A5C]">
              <li>
                <Link to="/shop" className="hover:text-[#2F5D50] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/category/bags" className="hover:text-[#2F5D50] transition-colors">
                  Bags &amp; Totes
                </Link>
              </li>
              <li>
                <Link to="/category/home-living" className="hover:text-[#2F5D50] transition-colors">
                  Home &amp; Living
                </Link>
              </li>
              <li>
                <Link to="/category/accessories" className="hover:text-[#2F5D50] transition-colors">
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/category/everyday-essentials"
                  className="hover:text-[#2F5D50] transition-colors"
                >
                  Everyday Essentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#3B2A1E] mb-4">Help</h3>
            <ul className="space-y-2.5 text-sm text-[#7A6A5C]">
              <li>
                <Link to="/track-order" className="hover:text-[#2F5D50] transition-colors">
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-[#2F5D50] transition-colors">
                  Shipping &amp; Delivery
                </Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-[#2F5D50] transition-colors">
                  Returns &amp; Exchange
                </Link>
              </li>
              <li>
                <Link to="/contact#faq" className="hover:text-[#2F5D50] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#2F5D50] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/corporate" className="hover:text-[#2F5D50] transition-colors">
                  Get Corporate Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* About Links */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-semibold text-[#3B2A1E] mb-4">About</h3>
            <ul className="space-y-2.5 text-sm text-[#7A6A5C]">
              <li>
                <Link to="/artisans" className="hover:text-[#2F5D50] transition-colors">
                  Our Artisans
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#2F5D50] transition-colors">
                  Our Story &amp; Mission
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#2F5D50] transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#2F5D50] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#2F5D50] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Payment Badges & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#7A6A5C]">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className="mr-1 text-[#3B2A1E] font-medium">We accept:</span>
            <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] font-semibold text-[#D12053]">
              bKash
            </span>
            <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] font-semibold text-[#ED6B24]">
              Nagad
            </span>
            <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] font-semibold text-[#1A1F71]">
              VISA
            </span>
            <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] font-semibold text-[#3B2A1E]">
              Mastercard
            </span>
            <span className="px-2.5 py-1 bg-[#FFFFFF] border border-[#E8DFD0] rounded-[2px] font-semibold text-[#2F5D50]">
              Cash on Delivery
            </span>
          </div>

          <p>© {new Date().getFullYear()} DESHI Bangladesh. Handcrafted with natural jute.</p>
        </div>
      </div>
    </footer>
  );
}
