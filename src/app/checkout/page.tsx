'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { Navbar } from '@/components/layout/Navbar';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { ArrowLeft, ShieldCheck, Truck, CreditCard } from 'lucide-react';

export default function CheckoutPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalPrice = cartItems.reduce((total, item) => {
    const price = parseFloat(item.price.replace('Rs. ', '').replace(',', ''));
    return total + price * item.quantity;
  }, 0);

  const shipping = totalPrice > 5000 ? 0 : 250;
  const finalTotal = totalPrice + shipping;

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans pb-20">
      <TopBar />
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/cart" className="p-2 rounded-full hover:bg-white transition-colors dark:hover:bg-zinc-900">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-4xl font-black italic uppercase text-zinc-900 dark:text-white">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Shipping Form */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl">
            <h2 className="text-xl font-bold mb-8 flex items-center gap-2">
              <Truck className="h-5 w-5 text-brand" /> Shipping Information
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">First Name</label>
                  <input type="text" placeholder="Ali" className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">Last Name</label>
                  <input type="text" placeholder="Khan" className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">Email Address</label>
                <input type="email" placeholder="ali.khan@example.com" className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">Full Address</label>
                <textarea placeholder="House #, Street name, Area" rows={3} className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all resize-none"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">City</label>
                  <input type="text" placeholder="Karachi" className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-600 dark:text-zinc-400">Phone Number</label>
                  <input type="tel" placeholder="03xx-xxxxxxx" className="w-full bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-brand transition-all" />
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-brand" /> Payment Method
                </h2>
                <div className="p-4 rounded-xl border-2 border-brand bg-fuchsia-50 dark:bg-fuchsia-900/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-4 w-4 rounded-full bg-brand flex items-center justify-center">
                      <div className="h-1.5 w-1.5 rounded-full bg-white"></div>
                    </div>
                    <span className="font-bold">Cash on Delivery (COD)</span>
                  </div>
                  <span className="text-xs text-zinc-500 font-medium italic">Pay when you receive</span>
                </div>
              </div>
            </form>
          </div>

          {/* Order Summary Column */}
          <div className="space-y-8">
            <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-xl">
              <h2 className="text-xl font-black italic uppercase mb-6">Your Order</h2>
              
              <div className="max-h-[300px] overflow-y-auto mb-6 pr-2 space-y-4">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center gap-4 py-2 border-b border-zinc-50 dark:border-zinc-800 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-zinc-50 dark:bg-zinc-800 flex-shrink-0 relative overflow-hidden">
                        {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                        <p className="text-xs text-zinc-500">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="text-sm font-bold">{item.price}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400 text-sm">
                  <span>Subtotal</span>
                  <span className="font-bold">Rs. {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400 text-sm">
                  <span>Shipping</span>
                  <span className="font-bold text-green-600">{shipping === 0 ? 'FREE' : `Rs. ${shipping}`}</span>
                </div>
                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex justify-between">
                  <span className="text-lg font-bold">Total Amount</span>
                  <span className="text-2xl font-black text-brand">Rs. {finalTotal.toLocaleString()}</span>
                </div>
              </div>

              <Button size="lg" className="w-full rounded-full py-6 text-xl shadow-fuchsia-500/20 shadow-xl">
                Place Order Now
              </Button>
              
              <div className="flex items-center justify-center gap-2 mt-6 text-[10px] text-zinc-400">
                <ShieldCheck className="h-4 w-4" /> 100% Secure Checkout & Original Products
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
