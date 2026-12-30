'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

const toEmail = (v: string) => v.includes('@') ? v.trim() : v.trim() + '@velnora-vfd7.netlify.app';
type Order = { id: string; txn_id: string; status: string };

export default function AccountPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null);
      if (!session) setOrders([]);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!userEmail) return;
    createClient()
      .from('orders')
      .select('id, txn_id, status')
      .order('created_at', { ascending: false })
      .then(({ data }) => { if (data?.some((o) => o.status === 'approved')) window.location.replace('/affiliate'); else setOrders(data ?? []); });
  }, [userEmail]);

  async function signUp() {
if (!/^03[0-9]{9}$/.test(email.trim())) { setMessage('Enter phone number like 03XXXXXXXXX'); return; }
    setMessage('Please wait...');
    const { error } = await createClient().auth.signUp({ email: toEmail(email), password }); if (!error) window.location.assign('/checkout');
    setMessage(error ? error.message : '');
  }

  async function signIn() {
    setMessage('Please wait...');
    const { error } = await createClient().auth.signInWithPassword({ email: toEmail(email), password }); if (!error) window.location.assign('/checkout');
    setMessage(error ? error.message : '');
  }

  async function signOut() {
    await createClient().auth.signOut();
    setMessage('');
  }

  async function download(file: string) {
    setMessage('Please wait...');
    const { data, error } = await createClient()
      .storage.from('books')
      .createSignedUrl(file, 60, { download: true });
    if (error) {
      setMessage('Download is not available.');
      return;
    }
    setMessage('');
    window.location.href = data.signedUrl;
  }

  const approved = orders.some((order) => order.status === 'approved');
  const input = 'mt-4 w-full border border-[#d7d0c2] bg-white p-4 text-sm';
  const button =
    'mt-6 mr-3 bg-[#14251f] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Home
        </Link>
        <h1 className="mt-8 font-serif text-4xl">Your Account</h1>

        {userEmail ? (
          <>
            <p className="mt-8 text-sm">Signed in as {userEmail.split('@')[0]}</p>

            <h2 className="mt-8 font-serif text-2xl">Your Orders</h2>
            {orders.length === 0 && <p className="mt-3 text-sm">No orders yet.</p>}
            {orders.map((order) => (
              <p key={order.id} className="mt-3 text-sm">
                {order.txn_id}: <strong>{order.status}</strong>
              </p>
            ))}

            {approved && (
              <div>
                <button className={button} onClick={() => download('taqat.pdf')}>
                  Download TAQAT
                </button>
                <button className={button} onClick={() => download('the-prince.pdf')}>
                  Download THE PRINCE
                </button>
              </div>
            )}

            <button className={button} onClick={signOut}>Sign Out</button>
          </>
        ) : (
          <>
            <input className={input} type='text' placeholder='Phone number (03XXXXXXXXX)'
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={input} type="password" placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className={button} onClick={signIn}>Sign In</button>
            <button className={button} onClick={signUp}>Create Account</button><Link href='/reset' className='mt-4 block text-sm underline'>Forgot password? (email accounts only)</Link>
          </>
        )}

        <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
      </div>
    </main>
  );
}