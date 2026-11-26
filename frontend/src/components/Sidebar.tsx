'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  LayoutDashboard,
  Globe2,
  Cpu,
  Sprout,
  FileText,
  Bot,
  FolderGit2,
  Settings,
  Sun,
  Droplets,
  Satellite,
  AlertTriangle,
  Leaf,
  Layers,
  Recycle,
  BarChart3,
  Flame,
  Sparkles,
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { language } = useAppStore();
  const t = getTranslation(language);

  const mainLinks = [
    { href: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
    { href: '/map', label: language === 'ar' ? 'الأرض الحية' : t.nav.map, icon: Globe2 },
    { href: '/studio', label: language === 'ar' ? 'استوديو المشاريع' : 'Project Studio', icon: Sparkles, highlight: true },
    { href: '/planner', label: t.nav.planner || 'Smart Planner', icon: Leaf },
    { href: '/crops', label: t.nav.crops, icon: Sprout },
    { href: '/modules', label: t.nav.modules, icon: Cpu },
    { href: '/modules/ai-assistant', label: t.nav.aiAssistant, icon: Bot },
    { href: '/reports', label: t.nav.reports, icon: FileText },
    { href: '/projects', label: t.nav.projects, icon: FolderGit2 },
    { href: '/settings', label: t.nav.settings, icon: Settings },
  ];

  const quickModules = [
    { href: '/modules/environment', label: t.modules.environment, icon: Globe2 },
    { href: '/modules/energy', label: t.modules.energy, icon: Sun },
    { href: '/modules/agriculture', label: t.modules.agriculture, icon: Sprout },
    { href: '/modules/irrigation', label: t.modules.irrigation, icon: Droplets },
    { href: '/modules/satellite', label: t.modules.satellite, icon: Satellite },
    { href: '/modules/climate', label: t.modules.climate, icon: AlertTriangle },
    { href: '/modules/digital-twin', label: t.modules.digitalTwin, icon: Layers },
    { href: '/modules/carbon', label: t.modules.carbon, icon: Flame },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white dark:bg-dark-card border-r rtl:border-r-0 rtl:border-l border-slate-200 dark:border-dark-border flex flex-col justify-between overflow-y-auto">
      <div>
        {/* Brand Header */}
        <div className="h-16 flex items-center px-6 border-b border-slate-200 dark:border-dark-border">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-black text-lg shadow-sm">
              T
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white block">
                TERRA INTELLIGENCE
              </span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase block">
                {language === 'ar' ? 'منصة الذكاء الكوكبي' : 'AI Planetary Platform'}
              </span>
            </div>
          </Link>
        </div>

        {/* Primary Navigation */}
        <nav className="p-4 space-y-1">
          <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-2">
            {language === 'ar' ? 'التنقل في المنصة' : 'Platform Navigation'}
          </div>
          {mainLinks.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                    : item.highlight
                    ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.highlight && !isActive && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold uppercase">
                    AI
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Quick Analytical Modules */}
        <div className="p-4 pt-2 space-y-1 border-t border-slate-200 dark:border-dark-border">
          <div className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-2">
            {language === 'ar' ? 'المحركات العلمية' : 'Core Engines'}
          </div>
          {quickModules.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs transition-colors ${
                  isActive
                    ? 'text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 dark:border-dark-border text-[11px] text-slate-400 dark:text-slate-500">
        <p>Terra Intelligence v1.0</p>
        <p>NASA • FAO-56 • IPCC AR6</p>
      </div>
    </aside>
  );
};
