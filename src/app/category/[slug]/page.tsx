'use client';

import { useParams } from 'next/navigation';
import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/ui/ProductCard";
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { translations } from '@/utils/translations';
import { useState, useMemo } from 'react';
import { Filter, X } from 'lucide-react';

const allProducts = [
  // Men
  { id: "1", name: "Premium Embroidered Kurta", price: "Rs. 4,500", category: "Men", subCategory: "Clothing", rating: 4.8, image: "/products/shirt.png", color: "Blue", size: "M" },
  { id: "7", name: "Classic Cotton Waistcoat", price: "Rs. 9,500", category: "Men", subCategory: "Clothing", rating: 4.7, image: "/products/shirt.png", color: "Black", size: "L" },
  { id: "14", name: "Men's Formal Leather Shoes", price: "Rs. 6,500", category: "Men", subCategory: "Footwear", rating: 4.6, image: "/products/sneakers.png", color: "Brown", size: "42" },
  
  // Women
  { id: "6", name: "Floral Summer Lawn", price: "Rs. 6,500", category: "Women", subCategory: "Clothing", rating: 4.8, image: "/products/handbag.png", color: "Floral", size: "S" },
  { id: "10", name: "3-Piece Unstitched Suite", price: "Rs. 8,500", category: "Women", subCategory: "Clothing", rating: 4.9, image: "/products/handbag.png", color: "Pink", size: "Unstitched" },
  { id: "2", name: "Luxury Leather Handbag", price: "Rs. 12,000", category: "Women", subCategory: "Accessories", rating: 4.9, image: "/products/handbag.png", color: "Brown", size: "One Size" },
  { id: "15", name: "Women's Block Heels", price: "Rs. 5,500", category: "Women", subCategory: "Footwear", rating: 4.7, image: "/products/sneakers.png", color: "Black", size: "38" },
  
  // Accessories & Shoes
  { id: "3", name: "Sport Pro Sneakers", price: "Rs. 8,500", category: "Shoes", subCategory: "Footwear", rating: 4.7, image: "/products/sneakers.png", color: "White", size: "42" },
  { id: "5", name: "Midnight Quartz Watch", price: "Rs. 15,000", category: "Accessories", subCategory: "Accessories", rating: 5.0, image: "/products/watch.png", color: "Silver", size: "One Size" },
  
  // Kids
  { id: "8", name: "Boys Graphic Tee", price: "Rs. 1,500", category: "Kids", subCategory: "Clothing", rating: 4.5, image: "/products/shirt.png", color: "Blue", size: "M" },
  { id: "16", name: "Kids Light-up Sneakers", price: "Rs. 2,500", category: "Kids", subCategory: "Footwear", rating: 4.8, image: "/products/sneakers.png", color: "Red", size: "32" },
];

export default function CategoryPage() {
  const { slug } = useParams();
  const language = useSelector((state: RootState) => state.language.current);
  const t = translations[language];

  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const currentSlug = slug?.toString().toLowerCase().replace(/-/g, ' ') || '';
  const categoryName = currentSlug.charAt(0).toUpperCase() + currentSlug.slice(1);
  
  const filteredProducts = useMemo(() => {
    return allProducts.filter(p => {
      const matchCategory = 
        p.category.toLowerCase() === currentSlug ||
        p.subCategory.toLowerCase() === currentSlug ||
        (currentSlug === 'men' && p.category === 'Men') ||
        (currentSlug === 'women' && p.category === 'Women') ||
        (currentSlug === 'kids' && p.category === 'Kids') ||
        (currentSlug === 'west' && p.category === 'Men');

      const matchColor = !selectedColor || p.color === selectedColor;
      const matchSize = !selectedSize || p.size === selectedSize;

      return matchCategory && matchColor && matchSize;
    });
  }, [currentSlug, selectedColor, selectedSize]);

  const colors = Array.from(new Set(allProducts.map(p => p.color)));
  const sizes = ["S", "M", "L", "XL", "42", "38", "32", "One Size", "Unstitched"];

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <TopBar />
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black uppercase italic text-zinc-900 dark:text-white tracking-tighter">
              {categoryName} {language === 'en' ? 'Collection' : 'کلیکشن'}
            </h1>
            <p className="text-zinc-500 text-sm font-medium uppercase tracking-widest">{filteredProducts.length} Items Found</p>
          </div>
          
          <button onClick={() => setIsMobileFilterOpen(true)} className="lg:hidden flex items-center gap-2 bg-zinc-100 px-4 py-2 rounded-sm font-bold text-xs uppercase tracking-widest">
            <Filter className="h-4 w-4" /> Filter
          </button>
        </div>

        <div className="flex gap-12">
          {/* Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0 space-y-10">
            {/* Colors */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 border-b border-zinc-100 pb-2">Color</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map(color => (
                  <button key={color} onClick={() => setSelectedColor(selectedColor === color ? null : color)}
                    className={`px-3 py-1 border text-[10px] font-bold transition-all ${selectedColor === color ? 'border-red-600 text-red-600' : 'border-zinc-100 text-zinc-400'}`}>
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-4">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-400 border-b border-zinc-100 pb-2">Size</h3>
              <div className="flex flex-wrap gap-2">
                {sizes.map(size => (
                  <button key={size} onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                    className={`h-10 min-w-[40px] px-2 border text-[10px] font-black transition-all ${selectedSize === size ? 'border-red-600 bg-red-600 text-white' : 'border-zinc-200 text-zinc-400 hover:border-zinc-900'}`}>
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
                ))}
              </div>
            ) : (
              <div className="py-24 text-center bg-zinc-50 dark:bg-zinc-900 rounded-2xl border-2 border-dashed border-zinc-100 dark:border-zinc-800">
                <p className="text-zinc-400 font-bold uppercase tracking-widest">No products found.</p>
                <button onClick={() => { setSelectedColor(null); setSelectedSize(null); }} className="mt-4 text-xs font-black text-red-600 uppercase underline">Reset All Filters</button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
