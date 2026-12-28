'use client';

import { useEffect } from 'react';

export default function ReferralPage() {
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get('ref');
    if (code) localStorage.setItem('velnora-ref', code);
    window.location.replace('/');
  }, []);

  return <p className="p-10">Loading...</p>;
}