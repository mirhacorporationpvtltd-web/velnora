'use client';
import { useEffect } from 'react';
import { createClient } from '../lib/supabase';
export default function BuyerRedirect() {
  useEffect(() => {
    createClient().from('orders').select('id').eq('status', 'approved').then(({ data }) => {
      if (data?.length) window.location.replace('/affiliate');
    });
  }, []);
  return null;
}
