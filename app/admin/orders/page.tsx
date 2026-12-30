'use client';

import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { createClient } from '../../../lib/supabase';

type Order = { id: string; email: string; txn_id: string; status: string };
type Affiliate = { user_id: string; email: string; earned: number; paid: number };

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [affiliates, setAffiliates] = useState<Affiliate[]>([]);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    const supabase = createClient();
    const o = await supabase.rpc('admin_orders');
    const a = await supabase.rpc('admin_affiliates');
    setOrders(o.data ?? []);
    setAffiliates(a.data ?? []);
    const error = o.error ?? a.error;
    setMessage(error ? `Error: ${error.message}` : '');
  }, []);

  useEffect(() => {
    const { data } = createClient().auth.onAuthStateChange(() => {
      setTimeout(load, 0);
    });
    return () => data.subscription.unsubscribe();
  }, [load]);

  async function setStatus(order: Order, status: string) {
    if (!window.confirm(`${order.txn_id}: mark as ${status}?`)) return;
    const { error } = await createClient()
      .rpc('admin_set_status', { order_id: order.id, new_status: status });
    if (error) setMessage(`Error: ${error.message}`);
    else await load();
  }

  async function recordPayout(affiliate: Affiliate) {
    const balance = affiliate.earned - affiliate.paid;
    const text = window.prompt(`Amount you already sent (balance Rs. ${balance}):`);
    if (!text) return;
    const { error } = await createClient()
      .rpc('admin_pay', { aff: affiliate.user_id, pay: Number(text) });
    if (error) setMessage(`Error: ${error.message}`);
    else await load();
  }

  const button = 'ml-3 border border-[#14251f] px-3 py-1 text-xs';

  return (
    <main className="min-h-screen bg-[#f6f3ed] px-6 py-16 text-[#17231f]">
      <div className="mx-auto max-w-3xl">
        <Link href="/admin" className="text-[10px] uppercase tracking-[0.2em]">
          ← Back to Payments
        </Link>
        <p className="mt-6 text-sm text-red-700">{message}</p>

        <h1 className="mt-4 font-serif text-3xl">Orders</h1>
        {orders.map((order) => (
          <div key={order.id} className="border-b border-[#d7d0c2] py-4 text-sm">
            {order.email} | {order.txn_id} | <strong>{order.status}</strong>
            {order.status === 'pending' && (<button className={button} onClick={async () => { if (!window.confirm('Did you receive Rs. 400 with ID ' + order.txn_id + ' ?')) return; const { error } = await createClient().rpc('admin_add_payments', { items: [{ txn_id: order.txn_id, amount: 400 }] }); if (error) setMessage(error.message); else await load(); }}>Approve</button>)} {order.status === 'pending' && (
              <button className={button} onClick={() => setStatus(order, 'rejected')}>
                Reject
              </button>
            )}
            {order.status === 'approved' && (
              <button className={button} onClick={() => setStatus(order, 'refunded')}>
                Refund
              </button>
            )}
          </div>
        ))}

        <h2 className="mt-12 font-serif text-3xl">Affiliates</h2>
        {affiliates.map((affiliate) => (
          <div key={affiliate.user_id} className="border-b border-[#d7d0c2] py-4 text-sm">
            {affiliate.email} | Earned: Rs. {affiliate.earned} | Paid: Rs. {affiliate.paid} |{' '}
            <strong>Balance: Rs. {affiliate.earned - affiliate.paid}</strong>
            {affiliate.earned > affiliate.paid && (
              <button className={button} onClick={() => recordPayout(affiliate)}>
                Record Payment
              </button>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}