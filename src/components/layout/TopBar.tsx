'use client';

import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';

export const TopBar = () => {
  const language = useSelector((state: RootState) => state.language.current);

  const promoText = language === 'en' 
    ? "Free Shipping on orders over Rs. 5,000! Shop now for exclusive deals." 
    : "5,000 روپے سے زائد کے آرڈرز پر مفت ڈیلیوری! خصوصی ڈیلز کے لیے ابھی خریداری کریں۔";

  return (
    <div className="w-full bg-zinc-950 py-1.5 overflow-hidden">
      <div className="flex justify-center whitespace-nowrap overflow-hidden">
        <div className="animate-marquee px-4">
          <span className="text-[10px] sm:text-[11px] font-bold text-white uppercase tracking-[0.2em]">
            {promoText} • {promoText} • {promoText}
          </span>
        </div>
      </div>
    </div>
  );
};
