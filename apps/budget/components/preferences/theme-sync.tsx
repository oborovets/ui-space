'use client';

import { useEffect } from 'react';

import { THEME_COOKIE } from '@/lib/theme';

function readCookie(): string {
  const match = new RegExp(`(?:^|; )${THEME_COOKIE}=([^;]*)`).exec(document.cookie);
  return match?.[1] ?? 'system';
}

export function ThemeSync() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      if (readCookie() !== 'system') return;
      document.documentElement.classList.toggle('dark', query.matches);
      document.documentElement.style.colorScheme = query.matches ? 'dark' : 'light';
    };
    query.addEventListener('change', apply);
    return () => {
      query.removeEventListener('change', apply);
    };
  }, []);

  return null;
}
