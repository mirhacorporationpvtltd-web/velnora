'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

type Stats = { code: string; pending: number; sales: number; earned: number; paid: number };

export default function AffiliatePage() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState('');
  const [bought, setBought] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user.email?.split('@')[0] ?? '');
      setTimeout(async () => {
        if (session) {
          const orders = await supabase.from('orders').select('id').eq('status', 'approved');
          const ok = !!orders.data?.length;
          setBought(ok);
          if (ok) {
            await supabase.rpc('join_affiliate');
            const result = await supabase.rpc('affiliate_stats');
            setStats(result.data);
          }
        }
        setReady(true);
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const link = stats ? `${window.location.origin}/r?ref=${stats.code}` : '';

  async function copy() {
    await navigator.clipboard.writeText(link);
    setMessage('Link copy ho gaya ✓');
  }

  async function download(file: string) {
    const { data, error } = await createClient()
      .storage.from('books')
      .createSignedUrl(file, 60, { download: true });
    if (error) setMessage('Download is not available.');
    else window.location.href = data.signedUrl;
  }

  async function signOut() {
    await createClient().auth.signOut();
    window.location.replace('/');
  }

  const white = { color: '#ffffff' };
  const card = 'rounded-2xl border border-[#e3ddd0] bg-white p-5 shadow-sm';
  const green = 'rounded-full bg-green-700 px-5 py-3 text-center text-sm font-bold';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-5 py-10 text-[#17231f]">
      <div className="mx-auto max-w-2xl">
        <p className="font-serif text-2xl font-bold tracking-[0.12em]">VELNORA</p>
        <h1 className="mt-4 font-serif text-4xl">Affiliate Dashboard</h1>
        {user && <p className="mt-2 text-sm text-[#68736b]">Khush aamdeed, {user}</p>}

        {!ready && <p className="mt-8">Loading...</p>}

        {ready && !bought && (
          <div className={`mt-8 ${card}`}>
            <p>Ye dashboard payment approve hone ke baad khulega.</p>
            <p className="mt-4 text-sm">
              <Link href={user ? '/checkout' : '/account'} className="underline">
                {user ? 'Buy Now' : 'Sign In'}
              </Link>
              {' | '}
              <Link href="/" className="underline">Home</Link>
            </p>
          </div>
        )}

        {bought && stats && (
          <>
            <div className="mt-8 rounded-2xl bg-[#14251f] p-7 text-center shadow-xl" style={white}>
              <p className="text-sm">Total Earning (kul kamai)</p>
              <p className="mt-2 font-serif text-6xl">Rs. {stats.earned}</p>
              <p className="mt-3 text-sm">Har sale par Rs. 130, koi had nahi</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              {[
                ['Balance (milna baqi)', `Rs. ${stats.earned - stats.paid}`],
                ['Paid (mil chuke)', `Rs. ${stats.paid}`],
                ['Successful sales', stats.sales],
                ['Pending orders', stats.pending],
              ].map(([label, value]) => (
                <div key={label} className={card}>
                  <p className="text-xs text-[#68736b]">{label}</p>
                  <p className="mt-2 font-serif text-3xl">{value}</p>
                </div>
              ))}
            </div>

            <div className={`mt-4 ${card}`}>
              <p className="font-bold">Aap ka referral link</p>
              <p className="mt-3 break-all rounded-lg bg-[#f6f3ed] p-3 text-sm">{link}</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className={green} style={white} onClick={copy}>Copy Link</button>
                <a className={green} style={white} target="_blank" rel="noopener noreferrer"
                  href={`https://wa.me/?text=${encodeURIComponent(link)}`}>
                  WhatsApp Share
                </a>
              </div>
              <p className="mt-3 text-sm text-green-700">{message}</p>
            </div>

            <div className={`mt-4 ${card}`}>
              <p className="font-bold">Aap ki kitabein</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <button className={green} style={white} onClick={() => download('taqat.pdf')}>
                  Download TAQAT
                </button>
                <button className={green} style={white} onClick={() => download('the-prince.pdf')}>
                  Download THE PRINCE
                </button>
              </div>
            </div>
          </>
        )}

        <div className="mt-4 rounded-2xl border-2 border-green-600 bg-green-50 p-5 text-center">
          <p className="font-bold">Velnora WhatsApp Channel</p>
          <p dir="rtl" lang="ur" className="mt-3 text-lg leading-loose">
            یہ ہمارا واٹس ایپ چینل ہے۔ اسے ضرور جوائن کریں تاکہ آپ مزید کتابوں سے بھی فائدہ اٹھا سکیں۔
          </p>
          <a className={`mt-3 block ${green}`} style={white} target="_blank" rel="noopener noreferrer"
            href="https://whatsapp.com/channel/0029VbA695B3gvWjRLzuN70s">
            View channel
          </a>
        </div>

        {user && (
          <button className="mt-6 text-sm underline" onClick={signOut}>Sign Out</button>
        )}
      </div>
    </main>
  );
}