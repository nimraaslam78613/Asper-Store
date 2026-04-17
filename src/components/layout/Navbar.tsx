'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Heart, User, Search, Menu, ChevronDown, ChevronRight, X, Globe, MapPin } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { toggleLanguage } from '@/store/features/languageSlice';
import { setCurrency } from '@/store/features/currencySlice';
import { translations } from '@/utils/translations';

const countries = [
  { name: 'Pakistan', code: 'PKR', flag: 'pk', symbol: 'Rs.', rate: 1 },
  { name: 'UAE', code: 'AED', flag: 'ae', symbol: 'AED ', rate: 0.013 },
  { name: 'UK', code: 'GBP', flag: 'gb', symbol: '£', rate: 0.0028 },
  { name: 'USA', code: 'USD', flag: 'us', symbol: '$', rate: 0.0036 },
];

const categories = (lang: 'en' | 'ur') => [
  {
    name: translations[lang].women,
    subCategories: [
      { name: lang === 'en' ? 'Clothing' : 'لباس', items: lang === 'en' ? ['Ready To Wear', 'Unstitched', 'Wedding Wear', 'Festive Wear', 'Co-ord Sets'] : ['تیار لباس', 'ان اسٹچڈ', 'عروسی لباس', 'تہوار کا لباس', 'کو-ارڈ سیٹس'] },
      { name: lang === 'en' ? 'Footwear' : 'جوتے', items: lang === 'en' ? ['Heels', 'Flats', 'Sneakers', 'Sandals'] : ['ہیلز', 'فلیٹس', 'اسنیکرز', 'سینڈل'] },
      { name: lang === 'en' ? 'Accessories' : 'ایکسیسریز', items: lang === 'en' ? ['Handbags', 'Jewelry', 'Watches', 'Clutches'] : ['ہینڈ بیگ', 'جیولری', 'گھڑیاں', 'کلچ'] },
    ]
  },
  {
    name: translations[lang].men,
    subCategories: [
      { name: lang === 'en' ? 'Clothing' : 'لباس', items: lang === 'en' ? ['Kurtas', 'Shalwar Kameez', 'Waistcoats', 'Sherwanis'] : ['کرتے', 'شلوار قمیض', 'واسکٹ', 'شیروانی'] },
      { name: lang === 'en' ? 'Footwear' : 'جوتے', items: lang === 'en' ? ['Formal Shoes', 'Loafers', 'Sneakers', 'Sandals'] : ['رسمی جوتے', 'لوفرز', 'اسنیکرز', 'سینڈل'] },
      { name: lang === 'en' ? 'Accessories' : 'ایکسیسریز', items: lang === 'en' ? ['Wallets', 'Belts', 'Watches', 'Cufflinks'] : ['بٹوے', 'بیلٹ', 'گھڑیاں', 'کفلنکس'] },
    ]
  },
  {
    name: translations[lang].kids,
    subCategories: [
      { name: lang === 'en' ? 'Girl' : 'لڑکی', items: ['Clothing', 'Shoes'] },
      { name: lang === 'en' ? 'Boy' : 'لڑکا', items: ['Clothing', 'Shoes'] },
      { name: lang === 'en' ? 'Newborn' : 'نوزائیدہ', items: ['Infant Sets', 'Baby Care'] },
    ]
  },
  {
    name: translations[lang].west,
    subCategories: [
      { name: lang === 'en' ? 'Clothing' : 'لباس', items: ['Tops', 'Pants', 'Dresses'] },
      { name: lang === 'en' ? 'Footwear' : 'جوتے', items: ['Boots', 'Sneakers'] },
    ]
  }
];

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [expandedMobileCat, setExpandedMobileCat] = useState<string | null>(null);
  
  const totalQuantity = useSelector((state: RootState) => state.cart.totalQuantity);
  const language = useSelector((state: RootState) => state.language.current);
  const currency = useSelector((state: RootState) => state.currency);
  const dispatch = useDispatch();
  
  const t = translations[language];
  const navCategories = categories(language);

  return (
    <>
      <nav className="z-50 w-full bg-white dark:bg-black border-b border-zinc-100 dark:border-zinc-800 sticky top-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)} 
              className="lg:hidden p-2 -ml-2 text-zinc-700 hover:text-red-600 transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>

            {/* Logo */}
            <Link href="/" className="shrink-0">
              <span className="text-2xl sm:text-3xl font-black italic uppercase tracking-tighter text-zinc-900 dark:text-white">Asper</span>
            </Link>

            {/* Desktop Search */}
            <div className="hidden lg:flex flex-1 max-w-lg relative group mx-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 group-focus-within:text-red-600" />
              <input type="text" placeholder={language === 'en' ? "Search..." : "تلاش کریں..."} className="w-full bg-[#F3F4F6] dark:bg-zinc-900 rounded-full py-2.5 pl-12 pr-4 text-xs outline-none focus:ring-1 focus:ring-red-100 transition-all" />
            </div>

            {/* Actions (Desktop & Mobile) */}
            <div className="flex items-center gap-1 sm:gap-6">
              {/* Location (Desktop) */}
              <button 
                onClick={() => setIsLocationModalOpen(true)}
                className="hidden md:flex items-center gap-2 text-[10px] font-black uppercase tracking-widest border-r border-zinc-100 pr-6 mr-2"
              >
                <div className="flex items-center gap-2 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 rounded-full border border-zinc-100 dark:border-zinc-800">
                  <img src={`https://flagcdn.com/w40/${currency.flag}.png`} alt={currency.name} className="h-3 w-4.5 object-cover rounded-[1px]" />
                  <span className="text-zinc-900 dark:text-white">{currency.code} / {currency.name}</span>
                  <ChevronDown className="h-3 w-3" />
                </div>
              </button>

              {/* Language Toggle (Desktop) */}
              <button onClick={() => dispatch(toggleLanguage())} className="hidden sm:block text-[10px] font-black uppercase tracking-widest hover:text-red-600 transition-colors">
                {language === 'en' ? 'Urdu' : 'English'}
              </button>
              
              <div className="flex items-center gap-0.5 sm:gap-2">
                <Link href="/wishlist" className="p-2 text-zinc-700 hover:text-red-600 transition-colors">
                  <Heart className="h-5.5 w-5.5 sm:h-6 sm:w-6" />
                </Link>

                <Link href="/cart" className="relative p-2 text-zinc-700 hover:text-red-600 transition-colors">
                  <ShoppingCart className="h-5.5 w-5.5 sm:h-6 sm:w-6" />
                  <span className="absolute top-1 right-1 h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full bg-red-600 text-[8px] sm:text-[10px] font-bold text-white flex items-center justify-center shadow-lg shadow-red-500/20">{totalQuantity}</span>
                </Link>
                
                {/* Mobile Search Icon */}
                <button className="lg:hidden p-2 text-zinc-700 hover:text-red-600">
                  <Search className="h-5.5 w-5.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Categories Bar (Desktop Only) */}
        <div className="hidden lg:block bg-white dark:bg-black border-t border-zinc-50 dark:border-zinc-800 relative">
          <div className="mx-auto max-w-7xl px-8 flex justify-center gap-10">
            {navCategories.map((cat) => (
              <div key={cat.name} className="group py-3">
                <button className="text-[12px] font-black uppercase tracking-widest text-zinc-700 dark:text-zinc-300 hover:text-red-600 transition-colors">{cat.name}</button>
                {/* Mega Menu Content (Hidden in Mobile) */}
                <div className="absolute top-full left-0 w-full hidden group-hover:block bg-white dark:bg-zinc-900 shadow-2xl border-b border-zinc-100 dark:border-zinc-800 pb-16 z-[90] animate-in fade-in slide-in-from-top-1">
                  <div className="mx-auto max-w-7xl px-8 pt-12 grid grid-cols-5 gap-12">
                    {cat.subCategories.map((sub) => (
                      <div key={sub.name} className="space-y-6">
                        <h4 className="text-[11px] font-black uppercase tracking-[0.2em] text-red-600 border-b pb-3">{sub.name}</h4>
                        <div className="flex flex-col gap-2.5">
                          {sub.items.map(item => (
                            <Link key={item} href={`/category/${item.toLowerCase()}`} className="text-[13px] text-zinc-500 hover:text-red-600 transition-colors">{item}</Link>
                          ))}
                        </div>
                      </div>
                    ))}
                    <div className="col-span-2 relative h-72 rounded-2xl overflow-hidden ml-4">
                       <Image src="/hero-image-new.jpg" alt="Featured" fill className="object-cover" />
                       <div className="absolute inset-0 bg-black/20"></div>
                       <div className="absolute bottom-6 left-6 text-white"><h5 className="text-2xl font-black italic uppercase">New Arrival</h5><p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Shop {cat.name} Collection</p></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <Link href="/category/sale" className="py-3 text-[12px] font-black uppercase text-red-600">Sale</Link>
          </div>
        </div>

        {/* MOBILE MENU OVERLAY - FULLY RESPONSIVE */}
        <div className={`fixed inset-0 z-[200] lg:hidden bg-white dark:bg-black transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between p-4 border-b dark:border-zinc-800">
            <span className="text-2xl font-black italic uppercase text-zinc-900 dark:text-white">Asper</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="h-10 w-10 flex items-center justify-center bg-zinc-50 dark:bg-zinc-900 rounded-full"><X className="h-6 w-6" /></button>
          </div>
          
          <div className="h-full overflow-y-auto pb-32">
            {/* Mobile Actions */}
            <div className="p-4 flex items-center justify-between border-b dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/50">
              <button onClick={() => { setIsMobileMenuOpen(false); setIsLocationModalOpen(true); }} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
                <img src={`https://flagcdn.com/w40/${currency.flag}.png`} alt={currency.name} className="h-3 w-5 object-cover rounded-[1px]" />
                {currency.code} / {currency.name}
              </button>
              <button onClick={() => dispatch(toggleLanguage())} className="text-[10px] font-black uppercase tracking-widest text-red-600">
                {language === 'en' ? 'Urdu' : 'English'}
              </button>
            </div>

            {/* Mobile Categories Accordion */}
            <div className="px-4 py-6 space-y-4">
              {navCategories.map((cat) => (
                <div key={cat.name} className="border-b dark:border-zinc-800 pb-4">
                  <button 
                    onClick={() => setExpandedMobileCat(expandedMobileCat === cat.name ? null : cat.name)}
                    className="w-full flex items-center justify-between text-lg font-black italic uppercase tracking-tighter"
                  >
                    {cat.name}
                    {expandedMobileCat === cat.name ? <ChevronDown className="h-5 w-5 text-red-600" /> : <ChevronRight className="h-5 w-5" />}
                  </button>
                  
                  {expandedMobileCat === cat.name && (
                    <div className="mt-6 space-y-8 pl-4 animate-in slide-in-from-top-2 duration-300">
                      {cat.subCategories.map((sub) => (
                        <div key={sub.name} className="space-y-4">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-red-600">{sub.name}</h4>
                          <div className="grid grid-cols-1 gap-4">
                            {sub.items.map(item => (
                              <Link 
                                key={item} 
                                href={`/category/${item.toLowerCase()}`} 
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-base font-medium text-zinc-600 dark:text-zinc-400"
                              >
                                {item}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link href="/category/sale" onClick={() => setIsMobileMenuOpen(false)} className="block text-lg font-black italic uppercase tracking-tighter text-red-600 border-b dark:border-zinc-800 pb-4">Sale</Link>
            </div>

            {/* Mobile Support */}
            <div className="px-4 py-10 space-y-4 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400">
              <Link href="/track-order" className="block">Track Your Order</Link>
              <Link href="/support" className="block">Help & Support</Link>
              <Link href="/account" className="block">My Account</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Location Modal (Global) */}
      {isLocationModalOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setIsLocationModalOpen(false)}></div>
          <div className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-10 border-b border-zinc-100 flex items-center justify-between bg-zinc-50">
              <h2 className="text-2xl font-black uppercase italic tracking-tighter">Select Location</h2>
              <button onClick={() => setIsLocationModalOpen(false)}><X className="h-6 w-6" /></button>
            </div>
            <div className="p-10 grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">
              {countries.map((c) => (
                <button key={c.code} onClick={() => { dispatch(setCurrency(c)); setIsLocationModalOpen(false); }} className={`flex items-center justify-between p-5 rounded-2xl border-2 transition-all ${currency.code === c.code ? 'border-red-600 bg-red-50/50' : 'border-zinc-100 hover:border-zinc-200'}`}>
                  <div className="flex items-center gap-4"><img src={`https://flagcdn.com/w80/${c.code}.png`} alt={c.name} className="h-6 w-10 object-cover rounded-[4px]" /><span className="text-sm font-black uppercase">{c.name}</span></div>
                  <span className="text-[10px] font-black text-zinc-400">{c.code}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
