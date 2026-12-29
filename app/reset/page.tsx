'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../lib/supabase';

export default function ResetPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [value, setValue] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  async function submit() {
    setMessage('Please wait...');
    const auth = createClient().auth;
    const { error } = signedIn
      ? await auth.updateUser({ password: value })
      : await auth.resetPasswordForEmail(value, {
          redirectTo: `${window.location.origin}/reset`,
        });
    if (error) {
      setMessage(error.message);
      return;
    }
    setValue('');
    setMessage(signedIn ? 'Password changed.' : 'Check your email for the reset link.');
  }

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-md">
        <Link href="/account" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Account
        </Link>
        <h1 className="mt-8 font-serif text-4xl">
          {signedIn ? 'New Password' : 'Forgot Password'}
        </h1>
        <input
          className="mt-8 w-full border border-[#d7d0c2] bg-white p-4 text-sm"
          type={signedIn ? 'password' : 'email'}
          placeholder={signedIn ? 'New password' : 'Your email'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          className="mt-6 rounded-lg bg-green-700 px-8 py-4 text-sm font-bold text-white"
          onClick={submit}
        >
          {signedIn ? 'Save Password' : 'Send Reset Link'}
        </button>
        <p className="mt-6 text-sm">{message}</p>
      </div>
    </main>
  );
}