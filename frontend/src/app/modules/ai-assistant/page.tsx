'use client';

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { ChatInterface } from '@/components/ChatInterface';
import { Bot, Sparkles } from 'lucide-react';

export default function AIAssistantPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-5xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bot className="w-5 h-5 text-emerald-600" />
              Terra AI Scientific Consultant
              <Sparkles className="w-4 h-4 text-amber-500" />
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Conversational intelligence grounded in live climatology, physical formulas, and agronomic datasets.
            </p>
          </div>

          <ChatInterface />
        </main>
      </div>
    </div>
  );
}
