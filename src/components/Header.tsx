import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Heart, Menu, Search, ShoppingBag, User as UserIcon, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { Logo } from './Logo';

export function Header() {
  const {
    state,
    cartCount,
    setCartDrawerOpen,
    setSearchOpen,
    toggleLanguage,
    t,
  } = useStore();

  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: t('navShop'), to: '/shop' },
    { label: t('navBags'), to: '/category/bags' },
    { label: t('navHomeLiving'), to: '/category/home-living' },
    { label: t('navAccessories'), to: '/category/accessories' },
    { label: t('navArtisans'), to: '/artisans' },
    { label: t('navAbout'), to: '/about' },
    { label: 'Corporate Quote', to: '/corporate' },
  ];

  const mobileDrawer =
    mobileMenuOpen && typeof document !== 'undefined'
      ? createPortal(
          <div className="fixed inset-0 z-50 lg:hidden flex h-[100dvh]">
            <div
              className="fixed inset-0 bg-[#3B2A1E]/45 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-10 w-80 max-w-[85vw] bg-[#FAF7F2] h-full shadow-2xl border-r border-[#E8DFD0] flex flex-col justify-between px-6 py-5 overflow-y-auto">
              <div>
                <div className="flex items-center justify-between pb-3.5 border-b border-[#E8DFD0]">
                  <Logo size="sm" />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close menu"
                    className="p-2 text-[#3B2A1E] hover:bg-[#E8DFD0]/40 rounded-[2px]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation" className="mt-3 flex flex-col">
                  {navLinks.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2.5 px-1 font-serif text-lg text-[#3B2A1E] hover:text-[#2F5D50] border-b border-[#E8DFD0]/60 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    to="/category/everyday-essentials"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 px-1 font-serif text-lg text-[#3B2A1E] hover:text-[#2F5D50] border-b border-[#E8DFD0]/60 transition-colors"
                  >
                    Everyday Essentials
                  </Link>
                </nav>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E8DFD0] space-y-2 text-sm">
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 text-[#3B2A1E] hover:text-[#2F5D50] py-1"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>{state.user ? state.user.name : 'Account / Sign In'}</span>
                </Link>
                <div className="flex items-center gap-5 pt-0.5">
                  <Link
                    to="/track-order"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#7A6A5C] hover:text-[#3B2A1E] py-1"
                  >
                    {t('trackOrder')}
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-[#7A6A5C] hover:text-[#3B2A1E] py-1"
                  >
                    {t('contactUs')}
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8DFD0]">
        {/* Slim Dismissible Announcement Bar */}
        {announcementVisible && (
          <div className="bg-[#2F5D50] text-[#FAF7F2] text-xs px-4 py-2 relative">
            <div className="max-w-[1360px] mx-auto flex items-center justify-center text-center pr-6">
              <p className="tracking-wide truncate">{t('announcement')}</p>
            </div>
            <button
              type="button"
              onClick={() => setAnnouncementVisible(false)}
              aria-label="Dismiss announcement"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Main Header Row */}
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-[70px] flex items-center justify-between gap-4">
          {/* Mobile Menu Trigger + Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-[#3B2A1E] hover:bg-[#E8DFD0]/40 rounded-[2px]"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Link to="/" aria-label="DESHI Home" className="shrink-0">
              <Logo size="md" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-sm font-medium"
          >
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                    isActive
                      ? 'text-[#2F5D50] border-[#2F5D50] font-semibold'
                      : 'text-[#3B2A1E]/85 border-transparent hover:text-[#3B2A1E] hover:border-[#B8935A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language between English and Bangla"
              className="px-2 py-1.5 text-xs font-semibold text-[#3B2A1E] hover:text-[#2F5D50] border border-[#E8DFD0] rounded-[2px] bg-[#FFFFFF] transition-colors whitespace-nowrap"
            >
              {state.language === 'en' ? 'EN / বাং' : 'বাং / EN'}
            </button>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="p-2 text-[#3B2A1E] hover:text-[#2F5D50] hover:bg-[#E8DFD0]/40 rounded-[2px] transition-colors"
            >
              <Search className="w-[19px] h-[19px]" />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${state.wishlist.length} items)`}
              className="relative p-2 text-[#3B2A1E] hover:text-[#2F5D50] hover:bg-[#E8DFD0]/40 rounded-[2px] transition-colors"
            >
              <Heart className="w-[19px] h-[19px]" />
              {state.wishlist.length > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#B8935A] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {state.wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Account"
              className="hidden sm:flex p-2 text-[#3B2A1E] hover:text-[#2F5D50] hover:bg-[#E8DFD0]/40 rounded-[2px] transition-colors"
            >
              <UserIcon className="w-[19px] h-[19px]" />
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative p-2 text-[#3B2A1E] hover:text-[#2F5D50] hover:bg-[#E8DFD0]/40 rounded-[2px] transition-colors"
            >
              <ShoppingBag className="w-[19px] h-[19px]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#2F5D50] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
      {mobileDrawer}
    </>
  );
}
