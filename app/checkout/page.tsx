'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

const JAZZCASH_NUMBER = '03199325791';
const EASYPAISA_NUMBER = '03199325791';

export default function CheckoutPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [method, setMethod] = useState('jazzcash');
  const [txnId, setTxnId] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const number = method === 'jazzcash' ? JAZZCASH_NUMBER : EASYPAISA_NUMBER;

  async function copyNumber() {
    await navigator.clipboard.writeText(number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function placeOrder() {
    const id = txnId.replace(/\s/g, '').toUpperCase();
    if (!/^[A-Z0-9]{6,30}$/.test(id)) {
      setMessage('Please enter a valid Transaction ID.');
      return;
    }
    setMessage('Please wait...');
    const { error } = await createClient()
      .from('orders')
      .insert({ method, txn_id: id, agreed, ref: localStorage.getItem('velnora-ref') });

    if (!error) {
      setTxnId('');
      setAgreed(false);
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
          <p className="text-sm text-[#68736b]">TAQAT + THE PRINCE (PDF)</p>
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

              <label className="mt-6 flex gap-3 text-sm">
                <input type="checkbox" checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)} />
                <span>
                  I agree: I am buying these book PDFs (TAQAT + THE PRINCE) from
                  Velnora for Rs. 400 of my own free will.
                  <br />
                  Main apni marzi se Velnora se ye book PDFs Rs. 400 mein khareed raha/rahi hoon.
                </span>
              </label>

              {agreed && (
                <>
                  <p className="mt-6 text-sm">
                    Send Rs. 400 to <strong>{number}</strong>
                    <button type="button" onClick={copyNumber}
                      className="ml-3 border border-[#14251f] px-3 py-1 text-xs">
                      {copied ? 'Copied ✓' : 'Copy'}
                    </button>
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
              )}
            </>
          )}

          <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
        </div>
      </div>
    </main>
  );
}