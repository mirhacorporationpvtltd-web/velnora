'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '../../lib/supabase';

export default function AdminPage() {
  const [text, setText] = useState('');
  const [message, setMessage] = useState('');

  async function submit() {
    const items: { txn_id: string; amount: number }[] = [];
    const bad: number[] = [];

    text.split('\n').forEach((line, index) => {
      if (!line.trim()) return;
      const parts = line.trim().split(/[\s,;]+/);
      const id = parts[0].toUpperCase();
      const amount = Number(parts[1] ?? 400);
      if (parts.length <= 2 && /^[A-Z0-9]{6,30}$/.test(id) &&
          Number.isInteger(amount) && amount > 0) {
        items.push({ txn_id: id, amount });
      } else {
        bad.push(index + 1);
      }
    });

    if (bad.length) {
      setMessage(`Nothing saved. Please fix line(s): ${bad.join(', ')}`);
      return;
    }

    setMessage('Please wait...');
    const { data, error } = await createClient().rpc('admin_add_payments', { items });
    setMessage(
      error
        ? `Error: ${error.message}`
        : `${data.added} new payment(s) added, ${data.approved} order(s) approved.`
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Home
        </Link>
        <h1 className="mt-8 font-serif text-4xl">Admin: Payments</h1>
        <p className="mt-4 text-sm text-[#68736b]">
          One Transaction ID per line (Rs. 400 each). Paste only money you received.
        </p>
        <textarea
          className="mt-4 h-64 w-full border border-[#d7d0c2] bg-white p-4 font-mono text-sm"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          className="mt-6 bg-[#14251f] px-8 py-4 text-[10px] uppercase tracking-[0.2em] text-white"
          onClick={submit}
        >
          Add and Match
        </button>
        <p className="mt-6 text-sm text-[#9c8050]">{message}</p>
      </div>
    </main>
  );
}