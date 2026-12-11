'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTheme } from 'next-themes';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName } from '@/localization/helpers';
import { JudgeDemoBanner } from '@/components/JudgeDemoBanner';
import { useGpsLocation } from '@/utils/useGpsLocation';
import {
  Globe,
  Sun,
  Moon,
  MapPin,
  User as UserIcon,
  UserCheck,
  Crosshair,
  Loader2,
} from 'lucide-react';

export const TopBar: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, selectedLocation, user, isGuest, userRole, setUserRole } = useAppStore();
  const t = getTranslation(language);
  const { locating, detectLocation } = useGpsLocation();
  // Avoid hydration mismatch: only render theme-dependent icon on client
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  const languages = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية (RTL)' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'de', label: 'Deutsch' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'pt', label: 'Português' },
    { code: 'zh', label: '简体中文' },
    { code: 'ru', label: 'Русский' },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 bg-white dark:bg-[#111C2D] border-b border-slate-200 dark:border-emerald-500/20">
        {/* Location Status Pill + 1-Click GPS */}
        <div className="flex items-center gap-2">
          <Link
            href="/map"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900 transition-colors"
            title={t.shell.clickToChangeLocation}
          >
            <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold truncate max-w-[160px] sm:max-w-[260px]">
              {getLocalizedLocationName(selectedLocation?.display_name, language, t.shell.noLocation)}
            </span>
            <span className="text-[10px] text-emerald-600 dark:text-emerald-400 underline">
              {t.shell.changeLocation}
            </span>
          </Link>

          <button
            type="button"
            onClick={detectLocation}
            disabled={locating}
            title={t.gps.btnLabel}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors cursor-pointer disabled:opacity-60"
          >
            {locating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Crosshair className="w-3.5 h-3.5" />}
            <span className="hidden md:inline">{locating ? t.gps.locating : t.gps.btnLabel}</span>
          </button>
        </div>

      {/* Controls: Language, Theme, Auth */}
      <div className="flex items-center gap-3">
        {/* Language selector */}
        <div className="relative flex items-center">
          <Globe className="w-4 h-4 text-slate-500 mr-1.5 rtl:mr-0 rtl:ml-1.5" />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="text-xs bg-slate-100 dark:bg-dark-surface text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer"
          >
            {languages.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </div>

        {/* Theme toggle — only rendered after hydration to avoid SSR mismatch */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-dark-surface transition-colors"
          title={t.shell.toggleTheme}
          suppressHydrationWarning
        >
          {mounted ? (
            theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />
          ) : (
            <span className="w-4 h-4 block" />
          )}
        </button>

        {/* Switch Role Button */}
        {userRole && (
          <button
            type="button"
            onClick={() => setUserRole(null)}
            className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25 transition-colors cursor-pointer"
            title={t.roleOnboarding.switchRoleLabel}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>{t.roleOnboarding.switchRoleLabel}</span>
          </button>
        )}

        {/* User Account / Auth link */}
        <Link
          href={user ? '/profile' : '/login'}
          className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-sm"
        >
          <UserIcon className="w-3.5 h-3.5" />
          <span>{user ? (user.full_name || user.username) : isGuest ? t.authGate.guestLabel : t.nav.signIn}</span>
        </Link>
      </div>
    </header>
    <JudgeDemoBanner />
    </>
  );
};
