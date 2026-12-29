'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { createClient } from '../../lib/supabase';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    const { data } = supabase.auth.onAuthStateChange(() => {
      setTimeout(async () => {
        const result = await supabase.rpc('is_admin');
        setIsAdmin(result.data === true);
      }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  return isAdmin ? <>{children}</> : <p className="p-16 text-center">Page not found.</p>;
}