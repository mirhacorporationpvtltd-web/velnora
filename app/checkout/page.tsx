'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

// Apne wallet number yahan quotes ke andar likhein
const JAZZCASH_NUMBER = '03199325791';
const EASYPAISA_NUMBER = '03199325791';

export default function CheckoutPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [method, setMethod] = useState('jazzcash');
  const [txnId, setTxnId] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const number = method === 'jazzcash' ? JAZZCASH_NUMBER : EASYPAISA_NUMBER;

  async function placeOrder() {
    const id = txnId.replace(/\s/g, '').toUpperCase();
    if (!/^[A-Z0-9]{6,30}$/.test(id)) {
      setMessage('Please enter a valid Transaction ID.');
      return;
    }
    setMessage('Please wait...');
    const { error } = await createClient()
      .from('orders')
      .insert({ method, txn_id: id });

    if (!error) {
      setTxnId('');
      setMessage('Order received. It is pending until we verify your payment.');
    } else if (error.code === '23505') {
      setMessage('This Transaction ID has already been used.');
    } else {
      setMessage('Order could not be saved. Please try again.');
    }
  }

  const input = 'mt-4 w-full border border-[#d7d0c2] bg-white p-4 text-sm';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-2xl">
        <Link href="/cart" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Cart
        </Link>
        <h1 className="mt-8 font-serif text-4xl">Checkout</h1>

        <div className="mt-8 border border-[#d7d0c2] p-8">
          <p className="text-sm text-[#68736b]">TAQAT + THE PRINCE</p>
          <p className="mt-3 font-serif text-3xl text-[#9c8050]">Total: Rs. 400</p>

          {!signedIn ? (
            <Link href="/account" className="mt-8 block text-sm underline">
              Sign in to place your order →
            </Link>
          ) : (
            <>
              <select className={input} value={method} onChange={(e) => setMethod(e.target.value)}>
                <option value="jazzcash">JazzCash</option>
                <option value="easypaisa">Easypaisa</option>
              </select>

              {number ? (
                <>
                  <p className="mt-6 text-sm">
                    Send Rs. 400 to <strong>{number}</strong>, then enter the Transaction ID.
                  </p>
                  <input className={input} placeholder="Transaction ID"
                    value={txnId} onChange={(e) => setTxnId(e.target.value)} />
                  <button
                    className="mt-6 bg-[#14251f] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white"
                    onClick={placeOrder}
                  >
                    Submit Order
                  </button>
                </>
              ) : (
                <p className="mt-6 text-sm">This payment method is not open yet.</p>
              )}
            </>
          )}

          <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
        </div>
      </div>
    </main>
  );
}