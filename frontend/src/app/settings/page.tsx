'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { Settings, Globe, Moon, Sun, Scale, Save, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function SettingsPage() {
  const { language, setLanguage, theme, setTheme } = useAppStore();
  const t = getTranslation(language);
  const [units, setUnits] = useState('metric');
  const [saved, setSaved] = useState(false);

  const languages = [
    { code: 'en', name: 'English (US)' },
    { code: 'ar', name: 'العربية (Arabic - RTL)' },
    { code: 'tr', name: 'Türkçe (Turkish)' },
    { code: 'es', name: 'Español (Spanish)' },
    { code: 'fr', name: 'Français (French)' },
    { code: 'de', name: 'Deutsch (German)' },
    { code: 'zh', name: '简体中文 (Simplified Chinese)' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'pt', name: 'Português (Portuguese)' },
  ];

  const handleSave = () => {
    setSaved(true);
    toast.success('Preferences updated successfully');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-4xl mx-auto w-full">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Settings className="w-5 h-5 text-emerald-600" />
              Platform Preferences & Localization
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Configure language, appearance themes, measurement units, and scientific calculation defaults.
            </p>
          </div>

          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-2xl p-6 shadow-sm space-y-6">
            {/* Language Selection */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4 text-emerald-600" />
                <span>Interface Language (Internationalization)</span>
              </label>
              <p className="text-xs text-slate-500 mb-3">
                Arabic activates native right-to-left (RTL) typography and layout orientation.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => setLanguage(l.code)}
                    className={`flex items-center justify-between p-3 rounded-xl text-xs font-semibold border transition-all ${
                      language === l.code
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-dark-surface text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{l.name}</span>
                    {language === l.code && <Check className="w-4 h-4 text-emerald-600" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Appearance Theme */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                <Moon className="w-4 h-4 text-emerald-600" />
                <span>Appearance Mode</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'dark', label: 'Dark Mode (Deep Space)', icon: Moon },
                  { id: 'light', label: 'Light Mode (Clean Science)', icon: Sun },
                  { id: 'system', label: 'System Default', icon: Settings },
                ].map((th) => {
                  const Icon = th.icon;
                  return (
                    <button
                      key={th.id}
                      onClick={() => setTheme(th.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-xl border text-xs font-semibold transition-all ${
                        theme === th.id
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="w-5 h-5 mb-1.5" />
                      <span>{th.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Units System */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-2 mb-2">
                <Scale className="w-4 h-4 text-emerald-600" />
                <span>Units of Measurement</span>
              </label>
              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="radio"
                    name="units"
                    checked={units === 'metric'}
                    onChange={() => setUnits('metric')}
                    className="text-emerald-600"
                  />
                  <span>Metric System (°C, mm, m/s, hectares, kWh)</span>
                </label>
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="radio"
                    name="units"
                    checked={units === 'imperial'}
                    onChange={() => setUnits('imperial')}
                    className="text-emerald-600"
                  />
                  <span>Imperial System (°F, inches, mph, acres)</span>
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
              >
                {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
                <span>{saved ? 'Saved' : 'Save Preferences'}</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
