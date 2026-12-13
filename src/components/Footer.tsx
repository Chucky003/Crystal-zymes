import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { BRAND_ASSETS } from '../data/seedContent';
import { useData } from '../context/DataContext';

export const Footer: React.FC = () => {
  const { siteSettings, industries, products } = useData();
  const [cookieDismissed, setCookieDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('cz_cookie_notice_ack') === '1';
    } catch {
      return false;
    }
  });

  const handleAckCookie = () => {
    setCookieDismissed(true);
    try {
      localStorage.setItem('cz_cookie_notice_ack', '1');
    } catch {
      // Ignore storage errors
    }
  };

  const socialLinks = [
    { label: 'LinkedIn', url: siteSettings.linkedinUrl },
    { label: 'X (Twitter)', url: siteSettings.twitterUrl },
    { label: 'Facebook', url: siteSettings.facebookUrl },
    { label: 'Instagram', url: siteSettings.instagramUrl }
  ].filter((item) => item.url && item.url.trim().length > 0);

  const whatsappHref = `${siteSettings.whatsappUrl}?text=${encodeURIComponent(
    'Hello Crystal Zymes, I would like to make an enquiry about your products and solutions.'
  )}`;

  const telHref = `tel:+234${siteSettings.telephone.replace(/^0/, '').replace(/[^0-9]/g, '')}`;

  return (
    <footer className="bg-[#062B45] text-slate-200 border-t border-[#083B5C]">
      {!cookieDismissed && (
        <div className="bg-[#083B5C] border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-200">
            <p className="leading-relaxed">
              We use essential browser storage and security cookies to protect enquiry forms and remember preferences.{' '}
              <Link to="/privacy-policy" className="underline text-[#00BFC1] hover:text-white">
                Read Privacy Policy
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={handleAckCookie}
              className="px-3.5 py-1.5 rounded-md bg-[#00BFC1] text-[#062B45] font-semibold hover:bg-white transition-brand whitespace-nowrap shrink-0"
            >
              Acknowledge
            </button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Description */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-md">
                <img
                  src={BRAND_ASSETS.logo}
                  alt="Crystal Zymes"
                  className="h-9 w-9 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                CRYSTAL ZYMES
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Crystal Zymes provides specialised enzymes, microbial cultures and industrial ingredient solutions for manufacturers across food, beverage and industrial sectors.
            </p>
            {socialLinks.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-slate-300">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#00BFC1] underline underline-offset-4 transition-brand"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Links & Resources */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-[#00BFC1] transition-brand">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#00BFC1] transition-brand">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#00BFC1] transition-brand">
                  Industries &amp; Solutions
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-[#00BFC1] transition-brand">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/resources" className="hover:text-[#00BFC1] transition-brand">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#00BFC1] transition-brand">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Industries & Products */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm tracking-wide text-white">
              Industries &amp; Products
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              {industries.slice(0, 5).map((ind) => (
                <li key={ind.id}>
                  <Link
                    to={`/industries#${ind.slug}`}
                    className="hover:text-[#00BFC1] transition-brand"
                  >
                    {ind.title}
                  </Link>
                </li>
              ))}
              {products.slice(0, 2).map((prod) => (
                <li key={prod.id}>
                  <Link
                    to={`/products#${prod.categorySlug}`}
                    className="hover:text-[#00BFC1] transition-brand"
                  >
                    {prod.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-4">
            <h3 className="font-display font-semibold text-sm tracking-wide text-white">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={telHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#00BFC1] transition-brand"
                >
                  <Phone className="w-4 h-4 text-[#00BFC1] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">Telephone: {siteSettings.telephone}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#00BFC1] transition-brand"
                >
                  <MessageCircle className="w-4 h-4 text-[#00BFC1] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp: {siteSettings.whatsappNumber}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#00BFC1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Email:{' '}
                  {siteSettings.publicEmail ? (
                    <a
                      href={`mailto:${siteSettings.publicEmail}`}
                      className="hover:text-[#00BFC1] underline underline-offset-2 break-all"
                    >
                      {siteSettings.publicEmail}
                    </a>
                  ) : (
                    <span className="text-slate-400">To be added</span>
                  )}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} Crystal Zymes. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-brand">
              Privacy Policy
            </Link>
            <Link to="/terms-of-use" className="hover:text-white transition-brand">
              Terms of Use
            </Link>
            <Link to="/admin" className="hover:text-white transition-brand">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
