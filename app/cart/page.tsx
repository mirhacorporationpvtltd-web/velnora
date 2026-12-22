'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';

const KEY = 'velnora-cart';

function subscribe(callback: () => void) {
  window.addEventListener('velnora-cart-change', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('velnora-cart-change', callback);
    window.removeEventListener('storage', callback);
  };
}

function setCart(inCart: boolean) {
  if (inCart) localStorage.setItem(KEY, 'bundle');
  else localStorage.removeItem(KEY);
  window.dispatchEvent(new Event('velnora-cart-change'));
}

export default function CartPage() {
  const inCart = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(KEY) === 'bundle',
    () => false
  );

  const button =
    'mt-8 bg-[#14251f] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Home
        </Link>
        <h1 className="mt-8 font-serif text-4xl">Your Cart</h1>

        <div className="mt-8 border border-[#d7d0c2] p-8">
          <h2 className="font-serif text-2xl">Velnora Bundle</h2>
          <p className="mt-2 text-sm text-[#68736b]">TAQAT + THE PRINCE</p>
          <p className="mt-4 font-serif text-2xl text-[#9c8050]">Rs. 400</p>

          {inCart ? (
            <>
              <p className="mt-6 text-sm">The bundle is in your cart.</p>
              <button className={button} onClick={() => setCart(false)}>
                Remove
              </button>
              <Link href="/checkout" className="mt-6 block text-sm underline">
  Proceed to Checkout →
</Link>
            </>
          ) : (
            <button className={button} onClick={() => setCart(true)}>
              Add Bundle to Cart
            </button>
          )}
        </div>
      </div>
    </main>
  );
}