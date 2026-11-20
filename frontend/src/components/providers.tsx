'use client';

import React, { useEffect, useState } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { useAppStore } from '@/stores/appStore';

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const { language, setLanguage, theme } = useAppStore();

  useEffect(() => {
    setMounted(true);
    const savedLang = localStorage.getItem('terra_lang') || 'en';
    setLanguage(savedLang);
    document.documentElement.setAttribute('lang', savedLang);
    document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
  }, [setLanguage]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <Toaster position="top-right" />
      {children}
    </ThemeProvider>
  );
}
