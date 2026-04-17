'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/store';
import { addToCart, removeFromCart, clearCart } from '@/store/features/cartSlice';
import { Navbar } from '@/components/layout/Navbar';
import { TopBar } from '@/components/layout/TopBar';
import { Button } from '@/components/ui/Button';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function CartPage() {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const totalQuantity = useSelector((state: RootState) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.price.replace('Rs. ', '').replace(',', ''));
      return total + price * item.quantity;
    }, 0);
  };

  const totalPrice = calculateTotal();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-white dark:bg-black font-sans">
        <TopBar />
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-32 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-zinc-50 flex items-center justify-center dark:bg-zinc-900">
              <ShoppingBag className="h-12 w-12 text-zinc-300" />
            </div>
            <h1 className="text-3xl font-black italic uppercase">Your Cart is Empty</h1>
            <p className="text-zinc-500 max-w-md">You haven't added any products yet. Explore our latest collection and find your perfect style!</p>
            <Link href="/">
              <Button size="lg" className="rounded-full px-10">Shop Now</Button>
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <TopBar />
      <Navbar />
      
      <main className="mx-auto max-w-7xl px-4 py-12">
        <div className="flex items-center gap-4 mb-10">
          <Link href="/" className="p-2 rounded-full hover:bg-white transition-colors dark:hover:bg-zinc-900">
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <h1 className="text-4xl font-black italic uppercase">Shopping Cart ({totalQuantity})</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-zinc-100 dark:border-zinc-800 flex items-center gap-6 shadow-sm">
                <div className="relative h-24 w-24 rounded-xl overflow-hidden bg-zinc-50 dark:bg-zinc-800 flex-shrink-0">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] italic text-zinc-400">[No Image]</div>
                  )}
                </div>
                
                <div className="flex-1">
                  <h3 className="font-bold text-lg dark:text-white">{item.name}</h3>
                  <p className="text-brand font-black mt-1">{item.price}</p>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800 p-1 rounded-lg">
                    <button 
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-bold w-4 text-center">{item.quantity}</span>
                    <button 
                      onClick={() => dispatch(addToCart({ ...item }))}
                      className="p-1 hover:bg-white dark:hover:bg-zinc-700 rounded transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                  <button 
                    onClick={() => dispatch(removeFromCart(item.id))} // For demo, same as minus for now or we could add a full remove
                    className="text-zinc-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
            
            <button 
              onClick={() => dispatch(clearCart())}
              className="text-sm font-medium text-zinc-500 hover:text-red-500 transition-colors pl-2"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 h-fit shadow-xl">
            <h2 className="text-2xl font-black italic uppercase mb-6">Order Summary</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Subtotal</span>
                <span className="font-bold text-zinc-900 dark:text-white">Rs. {totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Shipping</span>
                <span className="font-bold text-green-600">{totalPrice > 5000 ? 'FREE' : 'Rs. 250'}</span>
              </div>
              <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex justify-between">
                <span className="text-xl font-bold">Total</span>
                <span className="text-xl font-black text-brand">Rs. {(totalPrice + (totalPrice > 5000 ? 0 : 250)).toLocaleString()}</span>
              </div>
            </div>

            <Link href="/checkout">
              <Button size="lg" className="w-full rounded-full py-6 text-lg">Proceed to Checkout</Button>
            </Link>
            
            <p className="text-[10px] text-zinc-400 text-center mt-6">
              Tax included. Shipping and discounts calculated at checkout.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
