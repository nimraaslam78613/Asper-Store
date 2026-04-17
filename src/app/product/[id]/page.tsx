'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '@/store/features/cartSlice';
import { Navbar } from '@/components/layout/Navbar';
import { TopBar } from '@/components/layout/TopBar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Star, Truck, ShieldCheck, RefreshCcw, Plus, Minus, Heart, Share2, Ruler } from 'lucide-react';
import { Skeleton } from '@/components/ui/Skeleton';
import { RootState } from '@/store/store';
import { formatPrice } from '@/utils/currencyUtils';

const products = [
  { id: "1", name: "Premium Embroidered Kurta", price: "Rs. 4,500", category: "Men", rating: 4.8, image: "/products/shirt.png", description: "This premium cotton kurta is crafted from the finest yarns, offering unparalleled comfort and a sophisticated look." },
  { id: "2", name: "Luxury Leather Handbag", price: "Rs. 12,000", category: "Women", rating: 4.9, image: "/products/handbag.png", description: "Crafted from genuine Italian leather, this luxury handbag combines timeless elegance with modern functionality." },
  // ... other products
];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const currency = useSelector((state: RootState) => state.currency);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  const product = products.find(p => p.id === id) || products[0];

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black font-sans pb-20">
      <TopBar />
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-zinc-50">{isLoading ? <Skeleton className="h-full w-full" /> : <Image src={product.image} alt={product.name} fill className="object-cover" />}</div>
          </div>
          <div className="flex flex-col">
            <h1 className="text-4xl font-black italic uppercase text-zinc-900 mb-4 tracking-tighter">{product.name}</h1>
            <div className="text-4xl font-black text-red-600 mb-8 tracking-tighter">{formatPrice(product.price, currency)}</div>
            <p className="text-zinc-600 mb-10 leading-relaxed">{product.description}</p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button onClick={handleAddToCart} size="lg" className="flex-1 rounded-sm py-8 text-sm font-black uppercase tracking-widest bg-zinc-900 hover:bg-red-600 text-white">Add to Bag</Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-zinc-100">
              <div className="flex items-center gap-3"><Truck className="h-5 w-5 text-red-600" /><span className="text-[10px] font-black uppercase tracking-widest">Free Shipping</span></div>
              <div className="flex items-center gap-3"><RefreshCcw className="h-5 w-5 text-red-600" /><span className="text-[10px] font-black uppercase tracking-widest">Easy Returns</span></div>
              <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-red-600" /><span className="text-[10px] font-black uppercase tracking-widest">100% Original</span></div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
