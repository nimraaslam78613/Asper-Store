import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const brands = [
  { name: 'Maria B', logo: '/brands/maria-b.png', image: '/products/handbag.png' },
  { name: 'Sana Safinaz', logo: '/brands/sana-safinaz.png', image: '/products/shirt.png' },
  { name: 'Gul Ahmed', logo: '/brands/gul-ahmed.png', image: '/products/sneakers.png' },
  { name: 'Khaadi', logo: '/brands/khaadi.png', image: '/products/watch.png' },
  { name: 'Junaid Jamshed', logo: '/brands/j-dot.png', image: '/products/handbag.png' },
  { name: 'Alkaram', logo: '/brands/alkaram.png', image: '/products/shirt.png' },
];

export const BrandsSection = () => {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter text-zinc-900 dark:text-white">
            Top Designers & Brands
          </h2>
          <p className="text-zinc-500 text-sm sm:text-base max-w-2xl font-medium uppercase tracking-widest">
            Shop the most coveted labels in Pakistani fashion
          </p>
          <div className="h-1 w-24 bg-red-600"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 sm:gap-8">
          {brands.map((brand) => (
            <Link 
              key={brand.name} 
              href={`/category/${brand.name.toLowerCase().replace(' ', '-')}`}
              className="group relative flex flex-col items-center space-y-4"
            >
              <div className="relative w-full aspect-square rounded-full overflow-hidden border-2 border-transparent group-hover:border-red-600 transition-all duration-500 p-1">
                <div className="relative w-full h-full rounded-full overflow-hidden bg-white shadow-md">
                  <Image 
                    src={brand.image} 
                    alt={brand.name} 
                    fill 
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                </div>
              </div>
              <h3 className="text-sm font-black uppercase italic tracking-tighter text-zinc-800 dark:text-zinc-200 group-hover:text-red-600 transition-colors">
                {brand.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
