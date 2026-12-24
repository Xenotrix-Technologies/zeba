import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, Facebook, MapPin, ExternalLink } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { AmazonIcon, FlipkartIcon, AMAZON_URL, FLIPKART_URL } from './MarketplaceButtons';
import { useStoreSettings } from '../context/StoreSettingsContext';

export default function Footer() {
  const { settings, getWhatsAppUrl } = useStoreSettings();
  return (
    <footer className="bg-[#38283D] text-slate-200 pt-12 pb-24 md:pb-12 border-t border-[#5F3F68]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="inline-block">
              <img 
                src="/images/zeba-logo.png" 
                alt={settings.brandName || "ZEBA"} 
                width="150"
                height="40"
                loading="lazy"
                decoding="async"
                className="h-10 w-auto object-contain hover:opacity-95 transition-opacity" 
              />
            </Link>
            <p className="text-xs text-burgundy-100/75 leading-relaxed">
              {settings.description}
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href={settings.social?.instagram && !settings.social.instagram.includes('zeba.care') ? settings.social.instagram : 'https://www.instagram.com/zebaofficial.in/?hl=en'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#5F3F68] hover:bg-brand-brightPink text-burgundy-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={settings.social?.facebook && !settings.social.facebook.includes('zeba.care') ? settings.social.facebook : 'https://www.facebook.com/profile.php?id=61594599914786'}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#5F3F68] hover:bg-brand-brightPink text-burgundy-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-[#5F3F68] hover:bg-[#25D366] text-burgundy-100 hover:text-white flex items-center justify-center transition-colors border border-white/10"
                aria-label="WhatsApp Support"
                title="Chat with us on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Also Available On Marketplaces */}
            <div className="pt-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-brand-lightGold block mb-2">
                Also Available On:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={FLIPKART_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#2874F0] hover:bg-[#1a5bc9] text-white text-xs font-bold transition-all shadow-sm border border-blue-400/30 group active:scale-95"
                  title="Buy ZEBA 1-Pack on Flipkart"
                >
                  <FlipkartIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Flipkart (1-Pack)</span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>

                <a
                  href={AMAZON_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-[#131921] hover:bg-[#232F3E] text-white text-xs font-bold transition-all shadow-sm border border-white/10 group active:scale-95"
                  title="Buy ZEBA 3-Pack on Amazon"
                >
                  <AmazonIcon className="w-4 h-4 flex-shrink-0" />
                  <span>Amazon (3-Pack)</span>
                  <ExternalLink className="w-3 h-3 opacity-70 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Products */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider text-brand-lightGold">Shop Products</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/products/zeba-heating-pad-1-pack" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  ZEBA Heating Pad – 1 Pack
                </Link>
              </li>
              <li>
                <Link to="/products/zeba-heating-pad-3-pack" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  ZEBA Heating Pad – 3 Pack (Value Pack)
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  View Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Express Checkout
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company & Policies */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider text-brand-lightGold">Company & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/about" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  About {settings.brandName}
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Contact Us & B2B Inquiries
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-and-conditions" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/shipping-policy" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Shipping & Discreet Delivery
                </Link>
              </li>
              <li>
                <Link to="/refund-return-policy" className="hover:text-brand-primaryPink transition-colors text-burgundy-100/80">
                  Refund & Return Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Care */}
          <div className="space-y-3">
            <h4 className="text-white text-sm font-bold uppercase tracking-wider text-brand-lightGold">Customer Care</h4>
            <p className="text-xs text-burgundy-100/75 leading-relaxed">
              Need assistance with an order, tracking, or guidance? We are here for you.
            </p>
            <div className="space-y-2.5 text-xs pt-1">
              <a
                href={`mailto:${settings.supportEmail}`}
                className="flex items-center space-x-2 hover:text-brand-primaryPink transition-colors text-burgundy-100/90"
              >
                <Mail className="w-4 h-4 text-brand-primaryPink flex-shrink-0" />
                <span className="truncate">{settings.supportEmail}</span>
              </a>
              <a
                href={`tel:${(settings.supportPhone || '').replace(/\s+/g, '')}`}
                className="flex items-center space-x-2 hover:text-brand-primaryPink transition-colors text-burgundy-100/90"
              >
                <Phone className="w-4 h-4 text-brand-gold flex-shrink-0" />
                <span>{settings.supportPhone}</span>
              </a>
              <div className="flex items-start space-x-2 text-burgundy-200/70">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-[11px] leading-tight">{settings.address?.city}, {settings.address?.state}, {settings.address?.country}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Marketplace Stores, Secure Payments & Copyright */}
        <div className="pt-8 mt-4 border-t border-white/10 flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Marketplace Badges & Secure Payments */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-xs">
            {/* Also on Flipkart & Amazon */}
            <div className="flex items-center gap-1.5">
              <span className="text-burgundy-100/70 font-semibold text-xs sm:text-sm mr-0.5">Also on:</span>
              <a
                href={FLIPKART_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white transition-all shadow-sm select-none"
                title="ZEBA on Flipkart"
              >
                <FlipkartIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-bold text-[12px]">Flipkart</span>
              </a>
              <a
                href={AMAZON_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white transition-all shadow-sm select-none"
                title="ZEBA on Amazon"
              >
                <AmazonIcon className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-bold text-[12px]">Amazon</span>
              </a>
            </div>

            <span className="hidden sm:inline-block w-px h-4 bg-white/20" />

            {/* Secure Payments Icons */}
            <div className="flex flex-wrap items-center justify-center gap-2 font-sans">
              <span className="text-burgundy-100/70 font-semibold text-xs sm:text-sm mr-1">Secure Payments:</span>

              {/* Razorpay */}
              <div
                className="inline-flex items-center justify-center w-[62px] h-[34px] px-1 rounded-md bg-white border border-[#D6DCE5] shadow-sm select-none"
                title="Razorpay"
                aria-label="Razorpay"
              >
                <svg viewBox="0 0 88 22" className="w-full h-[18px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5.5 19.5L9.8 3.2L15.4 1.5L10.3 19.5H5.5Z" fill="#3395FF" />
                  <path d="M1.5 19.5L4.7 8.4L10.1 6.7L6.7 19.5H1.5Z" fill="#072654" />
                  <text x="16" y="16.5" fill="#072654" fontFamily="Arial, Helvetica, sans-serif" fontWeight="800" fontSize="14.5" letterSpacing="-0.4">Razorpay</text>
                </svg>
              </div>

              {/* UPI */}
              <div
                className="inline-flex items-center justify-center w-[54px] h-[34px] px-1 rounded-md bg-white border border-[#D6DCE5] shadow-sm select-none"
                title="UPI"
                aria-label="UPI"
              >
                <svg viewBox="0 0 60 24" className="w-full h-[20px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <text x="2" y="18" fill="#4B4F56" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontStyle="italic" fontSize="18" letterSpacing="0.3">UPI</text>
                  <path d="M39 3.5L48 12L39 20.5L41.8 12L39 3.5Z" fill="#F37920" />
                  <path d="M46.5 3.5L55.5 12L46.5 20.5L49.3 12L46.5 3.5Z" fill="#097939" />
                </svg>
              </div>

              {/* VISA */}
              <div
                className="inline-flex items-center justify-center w-[54px] h-[34px] px-1 rounded-md bg-white border border-[#D6DCE5] shadow-sm select-none"
                title="Visa"
                aria-label="Visa"
              >
                <svg viewBox="0 0 60 22" className="w-full h-[18px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <text x="30" y="17.5" textAnchor="middle" fill="#1434CB" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontStyle="italic" fontSize="20.5" letterSpacing="-0.5">VISA</text>
                </svg>
              </div>

              {/* Mastercard */}
              <div
                className="inline-flex items-center justify-center w-[54px] h-[34px] px-1 rounded-md bg-white border border-[#D6DCE5] shadow-sm select-none"
                title="Mastercard"
                aria-label="Mastercard"
              >
                <svg viewBox="0 0 42 26" className="w-auto h-[22px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="15" cy="13" r="10.5" fill="#EB001B" />
                  <circle cx="27" cy="13" r="10.5" fill="#F79E1B" />
                  <path d="M21 4.75a10.47 10.47 0 0 0-4.5 8.25c0 3.35 1.72 6.32 4.5 8.25a10.47 10.47 0 0 0 4.5-8.25c0-3.35-1.72-6.32-4.5-8.25z" fill="#FF5F00" />
                </svg>
              </div>

              {/* RuPay */}
              <div
                className="inline-flex items-center justify-center w-[58px] h-[34px] px-1 rounded-md bg-white border border-[#D6DCE5] shadow-sm select-none"
                title="RuPay"
                aria-label="RuPay"
              >
                <svg viewBox="0 0 70 22" className="w-full h-[18px]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <text x="1" y="16.5" fill="#092E6E" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontStyle="italic" fontSize="16" letterSpacing="-0.4">RuPay</text>
                  <path d="M51 3.5L59.5 11.5L51 19.5L53.7 11.5L51 3.5Z" fill="#F37920" />
                  <path d="M57.5 3.5L66 11.5L57.5 19.5L60.2 11.5L57.5 3.5Z" fill="#097939" />
                </svg>
              </div>
            </div>
        </div>

          <div className="text-center md:text-right text-xs text-burgundy-200/60 space-y-1">
            <p>© {new Date().getFullYear()} {settings.legalEntityName}. All rights reserved.</p>
            <p className="text-[11px] text-burgundy-200/60">
              Designed for Menstrual Comfort • Developed by{' '}
              <a
                href="https://www.xenotrix.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-lightGold hover:text-white font-medium underline underline-offset-2 transition-colors"
              >
                Xenotrix
              </a>
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}
