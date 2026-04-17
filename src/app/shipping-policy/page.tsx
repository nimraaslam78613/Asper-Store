'use client';

import { Navbar } from "@/components/layout/Navbar";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";

export default function ShippingPolicy() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <TopBar />
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-4xl font-black uppercase italic mb-8">Shipping Policy</h1>
        <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
          We offer free shipping on all orders over Rs. 5,000 within Pakistan. 
          Standard delivery time is 3-5 business days. Once your order is shipped, 
          you will receive a tracking number via email.
        </p>
      </main>
      <Footer />
    </div>
  );
}
