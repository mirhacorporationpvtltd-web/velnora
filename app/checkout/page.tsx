'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

const JAZZCASH_NUMBER = '03151957421';
const EASYPAISA_NUMBER = '991458595';

export default function CheckoutPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [method, setMethod] = useState('easypaisa');
  const [txnId, setTxnId] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session); if (session) setTimeout(() => createClient().from('orders').select('id').eq('status','approved').then(({ data }) => { if (data?.length) window.location.replace('/affiliate'); }), 0);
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
          <p className="mt-3 font-serif text-3xl text-[#9c8050]">Total: Rs. 150</p>

          {!signedIn ? (
            <Link href="/account" className="mt-8 block text-sm underline">
              Sign in to place your order →
            </Link>
          ) : (
            <>
              <p className={input}>Payment by Easypaisa only</p>

              <label className="mt-6 flex gap-3 text-sm">
                <input type="checkbox" checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)} />
                <span>
                  I agree: I am buying these book PDFs (TAQAT + THE PRINCE) from
                  Velnora for Rs. 150 of my own free will. No refunds after approval.
                  <br />
                  Main apni marzi se Velnora se ye book PDFs Rs. 150 mein khareed raha/rahi hoon. Approve hone ke baad refund nahi hoga.
                </span>
              </label>

              {agreed && (
                <>
                  <div className='mt-6 rounded-lg bg-green-700 p-4 text-center text-white'><p className='text-xl font-bold'>Pay Rs. 150 with Easypaisa</p><p className='mt-2 text-sm'>Till ID se pay karein, ya QR scanner download karke scan karein.</p><p className='mt-4 text-sm'>Till ID</p><p className='text-3xl font-bold tracking-wider'>{number}</p><button type='button' onClick={copyNumber} className='mt-2 rounded border border-white px-6 py-2 text-sm'>{copied ? 'Copied' : 'Copy Till ID'}</button><img src='/easypaisa-qr.png' alt='Velnora Easypaisa QR' className='mt-4 w-full rounded' /><a href='/easypaisa-qr.png' download='velnora-easypaisa-qr.png' className='mt-3 inline-block rounded border border-white px-6 py-2 text-sm'>Save / Download QR</a><p className='mt-3 text-xs'>Easypaisa merchant name: E-commerce. Payment karte waqt yahi naam nazar aayega, ye Velnora ka hi account hai.</p></div><input className={input} placeholder="Transaction ID"
                    value={txnId} onChange={(e) => setTxnId(e.target.value)} />
                  <button
                    className="mt-6 w-full rounded-lg bg-green-700 px-8 py-4 text-sm font-bold uppercase text-white"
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