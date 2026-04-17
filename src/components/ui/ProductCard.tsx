'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingCart, Heart } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/features/cartSlice';
import { RootState } from '@/store/store';
import { formatPrice } from '@/utils/currencyUtils';

interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  rating: number;
  image: string;
  oldPrice?: string;
  discount?: string;
}

export const ProductCard = ({ id, name, price, category, rating, image, oldPrice = "Rs. 15,000", discount = "-20%" }: ProductCardProps) => {
  const dispatch = useDispatch();
  const currency = useSelector((state: RootState) => state.currency);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(addToCart({ id, name, price, category, rating, image, quantity: 1 }));
  };

  return (
    <Link href={`/product/${id}`} className="group block">
      <div className="relative overflow-hidden rounded-[10px] bg-[#F3F4F6] aspect-[3/4]">
        <div className="absolute top-3 left-3 z-10 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-sm">{discount}</div>
        <button className="absolute top-3 right-3 z-10 h-8 w-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-zinc-900 hover:text-red-600 transition-all"><Heart className="h-4 w-4" /></button>
        <Image src={image} alt={name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
        <button onClick={handleAddToCart} className="absolute bottom-4 right-4 z-10 h-10 w-10 rounded-full bg-zinc-900 text-white flex items-center justify-center shadow-lg transform translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-600"><ShoppingCart className="h-5 w-5" /></button>
      </div>
      <div className="mt-4 space-y-1">
        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{category}</p>
        <h3 className="text-sm font-medium text-zinc-800 line-clamp-1 group-hover:text-red-600 transition-colors">{name}</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-red-600">{formatPrice(price, currency)}</span>
          <span className="text-xs text-zinc-400 line-through">{formatPrice(oldPrice, currency)}</span>
        </div>
      </div>
    </Link>
  );
};
