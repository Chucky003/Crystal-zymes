import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Industries & Solutions', to: '/industries' },
  { label: 'Products', to: '/products' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact Us', to: '/contact' }
];

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-shadow duration-200 ${
        scrolled ? 'border-slate-200 shadow-sm shadow-[#062B45]/5' : 'border-slate-200/70'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 lg:gap-5 xl:gap-8">
        {/* Zone 1: Original Logo + Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00BFC1] rounded-md group"
          onClick={() => setMobileOpen(false)}
        >
          <img
            src={BRAND_ASSETS.logo}
            alt="Crystal Zymes Logo"
            className="h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 object-contain rounded-sm transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-extrabold text-base sm:text-lg xl:text-xl tracking-tight text-[#062B45] whitespace-nowrap">
            CRYSTAL ZYMES
          </span>
        </Link>

        {/* Zone 2: Primary Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-4 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 text-[13px] xl:text-sm font-medium whitespace-nowrap shrink-0 transition-brand focus-visible:outline-2 focus-visible:outline-[#00BFC1] rounded-sm ${
                  isActive
                    ? 'text-[#078F9C] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#00BFC1] after:rounded-full'
                    : 'text-[#172B3A] hover:text-[#078F9C]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 lg:px-4 py-2 lg:py-2.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-xs lg:text-sm hover:bg-[#078F9C] hover:text-white hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-brand whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00BFC1]"
          >
            <span>Enquire Now</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#062B45] hover:bg-[#EAF6F8] transition-brand focus-visible:outline-2 focus-visible:outline-[#00BFC1]"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile/Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-slate-200 bg-white overflow-hidden shadow-lg"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block px-3.5 py-3 rounded-lg text-base font-medium transition-brand ${
                      isActive
                        ? 'bg-[#EAF6F8] text-[#078F9C] font-semibold'
                        : 'text-[#172B3A] hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 border-t border-slate-100">
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full px-4 py-3.5 rounded-lg bg-[#00BFC1] text-[#062B45] font-semibold text-base hover:bg-[#078F9C] hover:text-white transition-brand"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
