'use client';

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import { ArrowRight, Star, Truck, ShieldCheck, RefreshCcw, Sparkles } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { translations } from "@/utils/translations";
import { Skeleton } from "@/components/ui/Skeleton";
import { useEffect, useState } from "react";
import { BrandsSection } from "@/components/layout/BrandsSection";

const featuredProducts = [
  { id: "1", name: "Premium Cotton Shirt", price: "Rs. 4,500", category: "Men", rating: 4.8, image: "/products/shirt.png" },
  { id: "2", name: "Luxury Leather Handbag", price: "Rs. 12,000", category: "Handbags", rating: 4.9, image: "/products/handbag.png" },
  { id: "3", name: "Sport Pro Sneakers", price: "Rs. 8,500", category: "Shoes", rating: 4.7, image: "/products/sneakers.png" },
  { id: "4", name: "Designer Sunglasses", price: "Rs. 5,500", category: "Accessories", rating: 4.6, image: "/products/handbag.png" },
  { id: "5", name: "Midnight Quartz Watch", price: "Rs. 15,000", category: "Accessories", rating: 5.0, image: "/products/watch.png" },
  { id: "6", name: "Summer Floral Dress", price: "Rs. 6,500", category: "Women", rating: 4.8, image: "/products/handbag.png" },
  { id: "7", name: "Classic Denim Jacket", price: "Rs. 9,500", category: "Men", rating: 4.7, image: "/products/shirt.png" },
  { id: "8", name: "Kids Adventure Pack", price: "Rs. 3,500", category: "Kids", rating: 4.5, image: "/products/sneakers.png" },
];

export default function Home() {
  const language = useSelector((state: RootState) => state.language.current);
  const t = translations[language];
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white text-zinc-950 dark:bg-black dark:text-white font-sans">
      <TopBar />
      <Navbar />
      
      <main>
        {/* Editorial Hero Section */}
        <section className="relative w-full h-[60vh] sm:h-[80vh] overflow-hidden bg-zinc-100">
          {isLoading ? (
            <Skeleton className="h-full w-full" />
          ) : (
            <>
              <Image 
                src="/hero-image-new.jpg" 
                alt="Laam Style Fashion" 
                fill 
                className="object-cover"
                quality={100}
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
              <div className="absolute inset-0 flex items-center">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-xl text-white space-y-4 sm:space-y-6">
                    <p className="text-xs sm:text-sm font-black uppercase tracking-[0.3em] animate-in fade-in slide-in-from-bottom-4 duration-700">
                      {t.newCollection}
                    </p>
                    <h1 className="text-4xl sm:text-7xl font-black italic uppercase leading-[0.9] tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
                      {t.heroTitle}
                    </h1>
                    <p className="text-sm sm:text-lg opacity-90 max-w-md animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
                      {t.heroSubtitle}
                    </p>
                    <div className="pt-4 flex gap-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-300">
                      <Button size="lg" className="rounded-sm bg-white text-zinc-900 hover:bg-red-600 hover:text-white border-none px-10 text-sm font-bold uppercase tracking-widest transition-all duration-300">
                        {t.shopNow}
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>

        {/* Featured Products Grid */}
        <section className="py-20 bg-white dark:bg-black">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center text-center mb-16 space-y-2">
              <h2 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white">
                {t.featuredProducts}
              </h2>
              <div className="h-1 w-20 bg-red-600"></div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-10">
              {isLoading ? (
                Array(8).fill(0).map((_, i) => (
                  <div key={i} className="space-y-4">
                    <Skeleton className="aspect-[3/4] w-full rounded-[10px]" />
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                ))
              ) : (
                featuredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))
              )}
            </div>
          </div>
        </section>

        {/* trust markers */}
        <section className="py-12 border-y border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Truck className="h-6 w-6" />, title: t.freeShipping, desc: t.freeShippingDesc },
                { icon: <ShieldCheck className="h-6 w-6" />, title: t.securePayment, desc: t.securePaymentDesc },
                { icon: <RefreshCcw className="h-6 w-6" />, title: t.easyReturns, desc: t.easyReturnsDesc },
                { icon: <Star className="h-6 w-6" />, title: t.bestQuality, desc: t.bestQualityDesc },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 justify-center sm:justify-start">
                  <div className="text-brand shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-sm">{item.title}</h4>
                    <p className="text-xs text-zinc-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
