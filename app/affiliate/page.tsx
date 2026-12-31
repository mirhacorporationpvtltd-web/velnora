'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';
import WhatsAppCard from './whatsapp';

type Stats = { code: string; pending: number; sales: number; earned: number; paid: number };

export default function AffiliatePage() {
  const [signedIn, setSignedIn] = useState(false);
  const [bought, setBought] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
      if (!session) return;
      setTimeout(async () => {
        await supabase.rpc('join_affiliate');
        const result = await supabase.rpc('affiliate_stats');
        setStats(result.data);
        const orders = await supabase.from('orders').select('id').eq('status', 'approved');
        setBought(!!orders.data?.length);
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function download(file: string) {
    const { data, error } = await createClient()
      .storage.from('books')
      .createSignedUrl(file, 60, { download: true });
    if (error) setMessage('Download is not available.');
    else window.location.href = data.signedUrl;
  }

  async function copy(link: string) {
    await navigator.clipboard.writeText(link);
    setMessage('Link copied ✓');
  }

  async function signOut() {
    await createClient().auth.signOut();
    window.location.replace('/');
  }

  const link = stats ? `${window.location.origin}/r?ref=${stats.code}` : '';
  const button =
    'mt-4 mr-3 rounded bg-green-700 px-6 py-3 text-sm font-bold text-white';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-[10px] uppercase tracking-[0.2em]">← Back to Home</Link>
        <h1 className="mt-8 font-serif text-4xl">Affiliate Dashboard</h1>
<WhatsAppCard />

        {!signedIn ? (
          <Link href="/account" className="mt-8 block underline">Sign in first →</Link>
        ) : (
          <>
            {!bought && (<p className='mt-8'>Affiliate dashboard payment approve hone ke baad khulega. <Link href='/checkout' className='underline'>Buy Now</Link></p>)}
{bought && (
              <div className="mt-8">
                <h2 className="font-serif text-2xl">Your Books</h2>
                <button className={button} onClick={() => download('taqat.pdf')}>
                  Download TAQAT
                </button>
                <button className={button} onClick={() => download('the-prince.pdf')}>
                  Download THE PRINCE
                </button>
              </div>
            )}

            {bought && stats && (
              <div className="mt-8">
                <p className="text-sm">Share your link and earn Rs. 130 per sale.</p>
                <p className="mt-3 break-all border border-[#d7d0c2] p-4 text-sm">{link}</p>
                <button className={button} onClick={() => copy(link)}>Copy Link</button>
                <p className="mt-6">Successful sales: {stats.sales}</p>
                <p className="mt-2">Pending orders: {stats.pending}</p>
                <p className="mt-2">Earned: Rs. {stats.earned}</p>
                <p className="mt-2">Paid: Rs. {stats.paid}</p>
                <p className="mt-2 font-bold">Balance: Rs. {stats.earned - stats.paid}</p>
              </div>
            )}

            <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
            <button className="mt-6 text-sm underline" onClick={signOut}>Sign Out</button>
          </>
        )}
      </div>
    </main>
  );
}