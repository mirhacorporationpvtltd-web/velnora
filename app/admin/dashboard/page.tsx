'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { createClient } from '../../../lib/supabase';

export default function DashboardPage() {
  const [stats, setStats] = useState<Record<string, number>>({});
  const [message, setMessage] = useState('');

  useEffect(() => {
    createClient().rpc('admin_stats').then(({ data, error }) => {
      if (data) setStats(data);
      if (error) setMessage(error.message);
    });
  }, []);

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-md">
        <h1 className="font-serif text-4xl">Admin Dashboard</h1>
        <p className="mt-4 text-sm">
          <Link href="/admin" className="mr-4 underline">Add payments</Link>
          <Link href="/admin/orders" className="underline">Orders</Link>
        </p>
        <p className="mt-4 text-sm text-red-700">{message}</p>
        {Object.entries(stats).map(([name, value]) => (
          <p key={name} className="border-b border-[#d7d0c2] py-3 capitalize">
            {name.replace('_', ' ')}: <strong>{value}</strong>
          </p>
        ))}
      </div>
    </main>
  );
}