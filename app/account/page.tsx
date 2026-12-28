'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

export default function AccountPage() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user.email ?? null);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function signUp() {
    setMessage('Please wait...');
    const { error } = await createClient().auth.signUp({ email, password });
    setMessage(error ? error.message : 'Check your email to confirm your account.');
  }

  async function signIn() {
    setMessage('Please wait...');
    const { error } = await createClient().auth.signInWithPassword({ email, password });
    setMessage(error ? error.message : '');
  }

  async function signOut() {
    await createClient().auth.signOut();
    setMessage('');
  }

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
            <p className="mt-8 text-sm">Signed in as {userEmail}</p>
            <button className={button} onClick={signOut}>Sign Out</button>
          </>
        ) : (
          <>
            <input className={input} type="email" placeholder="Email"
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className={input} type="password" placeholder="Password"
              value={password} onChange={(e) => setPassword(e.target.value)} />
            <button className={button} onClick={signIn}>Sign In</button>
            <button className={button} onClick={signUp}>Create Account</button>
          </>
        )}

        <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
      </div>
    </main>
  );
}