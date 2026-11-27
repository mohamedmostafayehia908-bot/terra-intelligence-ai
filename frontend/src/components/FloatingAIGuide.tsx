'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { ChatInterface } from './ChatInterface';
import { Bot, X, Sparkles } from 'lucide-react';

export const FloatingAIGuide: React.FC = () => {
  const pathname = usePathname();
  const { language } = useAppStore();
  const t = getTranslation(language);
  const [open, setOpen] = useState(false);

  // Hide on full-screen AI assistant page or auth forms
  if (
    pathname === '/modules/ai-assistant' ||
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/forgot-password' ||
    pathname === '/reset-password' ||
    pathname === '/verify-email'
  ) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 rtl:right-auto rtl:left-5 z-50 flex flex-col items-end rtl:items-start">
      {open && (
        <div className="mb-3 w-[360px] sm:w-[410px] shadow-2xl rounded-2xl border border-emerald-500/30 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="relative">
            <button
              onClick={() => setOpen(false)}
              aria-label={t.shell.closeAiGuide}
              className="absolute top-3.5 right-12 rtl:right-auto rtl:left-12 z-10 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-700/60 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <ChatInterface compact onActionClick={() => setOpen(false)} />
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 cursor-pointer"
      >
        {open ? (
          <X className="w-5 h-5" />
        ) : (
          <>
            <div className="relative">
              <Bot className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            </div>
            <span className="text-xs font-bold tracking-wide flex items-center gap-1">
              <span>{t.shell.terraAiGuide}</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            </span>
          </>
        )}
      </button>
    </div>
  );
};
