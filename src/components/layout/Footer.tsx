'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, Send, Truck } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { translations } from '@/utils/translations';

export const Footer = () => {
  const language = useSelector((state: RootState) => state.language.current);
  const t = translations[language];

  return (
    <footer className="bg-zinc-950 text-white pt-24 pb-8 border-t border-zinc-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Brand Info */}
          <div className="lg:col-span-1 space-y-8">
            <Link href="/" className="inline-block group">
              <span className="text-4xl font-black italic tracking-tighter uppercase text-white group-hover:text-red-600 transition-colors">
                Asper
              </span>
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">
              {t.footerDesc}
            </p>
            <div className="flex gap-4">
              {/* Instagram SVG */}
              <Link href="#" className="h-10 w-10 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </Link>
              {/* Facebook SVG */}
              <Link href="#" className="h-10 w-10 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </Link>
              {/* Youtube SVG */}
              <Link href="#" className="h-10 w-10 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.11 1 12 1 12s0 3.89.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.89 23 12 23 12s0-3.89-.46-5.58z"></path><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon></svg>
              </Link>
            </div>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-red-600">{t.customerCare}</h3>
            <ul className="space-y-4 text-zinc-400 text-[13px] font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">Track Your Order</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Shipping & Delivery</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Refund Policy</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Quick Shop */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-red-600">{t.shopCategories}</h3>
            <ul className="space-y-4 text-zinc-400 text-[13px] font-medium">
              <li><Link href="/category/women" className="hover:text-white transition-colors">Women's Collection</Link></li>
              <li><Link href="/category/men" className="hover:text-white transition-colors">Men's Collection</Link></li>
              <li><Link href="/category/kids" className="hover:text-white transition-colors">Kids Wear</Link></li>
              <li><Link href="/category/west" className="hover:text-white transition-colors">West Collection</Link></li>
              <li><Link href="/category/sale" className="hover:text-white transition-colors">Sale & Offers</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] mb-8 text-red-600">Information</h3>
            <ul className="space-y-4 text-zinc-400 text-[13px] font-medium">
              <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-red-600">{t.newsletter}</h3>
            <p className="text-zinc-500 text-[13px] leading-relaxed font-medium">
              {t.newsletterDesc}
            </p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder={t.placeholderEmail}
                className="w-full bg-transparent border-b border-zinc-800 py-3 text-sm focus:border-red-600 transition-all outline-none"
              />
              <button className="absolute right-0 bottom-3 text-zinc-400 hover:text-red-600 transition-colors">
                <Send className="h-5 w-5" />
              </button>
            </div>
            <div className="pt-4 space-y-4">
               <div className="flex items-center gap-3 text-zinc-500 text-xs">
                 <Mail className="h-4 w-4 text-red-600" />
                 <span>contact@asperstore.com</span>
               </div>
               <div className="flex items-center gap-3 text-zinc-500 text-xs">
                 <Phone className="h-4 w-4 text-red-600" />
                 <span>+92 300 1234567</span>
               </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-zinc-600 text-[11px] font-bold uppercase tracking-widest">
            © 2026 ASPER STORE. {t.allRights}
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase text-zinc-500 tracking-widest">
              Secure Payments:
            </div>
            <div className="flex items-center gap-4 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all">
              {/* Visa SVG */}
              <svg width="45" height="15" viewBox="0 0 24 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.9 8l1.5-9.2h2.3l-1.5 9.2h-2.3zm8.3-8.8c-.5-.2-1.2-.4-2.1-.4-2.1 0-3.5 1.1-3.5 2.7 0 1.2 1.1 1.8 1.9 2.2.8.4 1.1.7 1.1 1.1 0 .6-.7.9-1.4.9-.9 0-1.4-.1-2.1-.5l-.3-.1-.3 2c.5.2 1.5.4 2.5.4 2.2 0 3.6-1.1 3.7-2.8.1-1.1-.6-1.9-2.1-2.6-.9-.4-1.4-.7-1.4-1.1 0-.4.4-.8 1.3-.8.7 0 1.3.1 1.8.4l.2.1.3-1.9zM10.1 8l2.4-9.2h-2.3l-1.5 6.6-.2-1.1L7.8 0.2c-.2-.8-.7-1.1-1.4-1.1H2.7L2.6 0.4c1.1.2 2 .8 2.7 1.3l2.1 7.3h2.7zm-8.3 0L4.3-1.2H1.8l-.1.6c1.1.3 2.1.8 2.8 1.4L1.8 8z" fill="#FFFFFF"/>
              </svg>
              {/* Mastercard SVG */}
              <svg width="35" height="25" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="7" cy="9" r="7" fill="#EB001B" fillOpacity="0.8"/>
                <circle cx="17" cy="9" r="7" fill="#F79E1B" fillOpacity="0.8"/>
                <path d="M12 9c0-1.9-.8-3.7-2.1-5 1.3-1.3 3.1-2.1 5-2.1 3.9 0 7 3.1 7 7s-3.1 7-7 7c-1.9 0-3.7-.8-5-2.1 1.3-1.3 2.1-3.1 2.1-4.9z" fill="#FF5F00" opacity="0.4"/>
              </svg>
              <div className="flex items-center gap-1.5 text-white font-black text-[10px]">
                <Truck className="h-4 w-4 text-red-600" />
                COD
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
