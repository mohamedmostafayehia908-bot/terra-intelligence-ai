'use client';

import React, { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { useAppStore } from '@/stores/appStore';
import { FloatingAIGuide } from '@/components/FloatingAIGuide';

export function Providers({ children }: { children: React.ReactNode }) {
  const { hydrated, hydrateFromStorage, language } = useAppStore();

  useEffect(() => {
    hydrateFromStorage();
  }, [hydrateFromStorage]);

  useEffect(() => {
    if (hydrated && language) {
      document.documentElement.setAttribute('lang', language);
      document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    }
  }, [language, hydrated]);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <Toaster position="top-right" />
      <div className={hydrated ? 'opacity-100 transition-opacity duration-150 min-h-screen flex flex-col' : 'opacity-0 min-h-screen flex flex-col'}>
        {children}
      </div>
      {hydrated && <FloatingAIGuide />}
    </ThemeProvider>
  );
}
