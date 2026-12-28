'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

type Stats = { code: string; pending: number; sales: number; earned: number; paid: number };

export default function AffiliatePage() {
  const [signedIn, setSignedIn] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [copied, setCopied] = useState(false);
  const [message, setMessage] = useState('');

  const load = useCallback(() => {
    createClient().rpc('affiliate_stats').then(({ data, error }) => {
      setStats(data);
      setMessage(error ? error.message : '');
    });
  }, []);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
      if (session) setTimeout(load, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [load]);

  async function join() {
    const { error } = await createClient().rpc('join_affiliate');
    if (error) setMessage(error.message);
    else load();
  }

  const link = stats ? `${window.location.origin}/r?ref=${stats.code}` : '';
  const button =
    'mt-6 bg-[#14251f] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-md">
        <Link href="/" className="text-[10px] uppercase tracking-[0.2em]">← Back to Home</Link>
        <h1 className="mt-8 font-serif text-4xl">Affiliate Dashboard</h1>

        {!signedIn ? (
          <Link href="/account" className="mt-8 block underline">Sign in first →</Link>
        ) : !stats ? (
          <button className={button} onClick={join}>Become an Affiliate</button>
        ) : (
          <>
            <p className="mt-8 text-sm">Your link:</p>
            <p className="mt-2 break-all border border-[#d7d0c2] p-4 text-sm">{link}</p>
            <button
              className={button}
              onClick={async () => {
                await navigator.clipboard.writeText(link);
                setCopied(true);
              }}
            >
              {copied ? 'Copied ✓' : 'Copy Link'}
            </button>
            <p className="mt-8">Successful sales: {stats.sales} (commission on first 10)</p>
            <p className="mt-2">Pending orders: {stats.pending}</p>
            <p className="mt-2">Earned: Rs. {stats.earned}</p>
            <p className="mt-2">Paid: Rs. {stats.paid}</p>
            <p className="mt-2 font-bold">Balance: Rs. {stats.earned - stats.paid}</p>
          </>
        )}

        <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
      </div>
    </main>
  );
}