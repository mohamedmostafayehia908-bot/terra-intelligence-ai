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
  Waves,
  HeartPulse,
  Map as MapIcon,
  Gauge,
} from 'lucide-react';

interface NavGroup {
  title: string;
  items: Array<{
    href: string;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    highlight?: boolean;
  }>;
}

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { language } = useAppStore();
  const t = getTranslation(language);
  const sg = t.sidebarGroups;

  const groups: NavGroup[] = [
    {
      title: sg.coreEngine,
      items: [
        { href: '/map', label: t.shell.livingEarth, icon: Globe2 },
        { href: '/studio', label: t.shell.projectStudio, icon: Sparkles, highlight: true },
        { href: '/modules/digital-twin', label: t.modules.digitalTwin, icon: Layers },
        { href: '/planner', label: t.nav.planner, icon: Leaf },
        { href: '/modules/environment', label: t.modules.environment, icon: Globe2 },
        { href: '/modules/land', label: t.modules.land, icon: MapIcon },
        { href: '/modules/sustainability', label: t.modules.sustainability, icon: Gauge },
      ],
    },
    {
      title: sg.fieldAi,
      items: [
        { href: '/modules/agriculture', label: t.modules.agriculture, icon: Sprout },
        { href: '/modules/irrigation', label: t.modules.irrigation, icon: Droplets },
        { href: '/modules/iot-telemetry', label: t.iotModule.navLabel, icon: Gauge, highlight: true },
        { href: '/modules/water', label: t.modules.water, icon: Waves },
        { href: '/modules/plant-health', label: t.modules.plantHealth, icon: HeartPulse },
        { href: '/crops', label: t.nav.crops, icon: Sprout },
      ],
    },
    {
      title: sg.climateEconomy,
      items: [
        { href: '/modules/energy', label: t.modules.energy, icon: Sun },
        { href: '/modules/satellite', label: t.modules.satellite, icon: Satellite },
        { href: '/modules/climate', label: t.modules.climate, icon: AlertTriangle },
        { href: '/modules/carbon', label: t.modules.carbon, icon: Flame },
        { href: '/modules/waste', label: t.modules.waste, icon: Recycle },
        { href: '/modules/market', label: t.modules.market, icon: BarChart3 },
      ],
    },
    {
      title: sg.workspace,
      items: [
        { href: '/dashboard', label: t.nav.dashboard, icon: LayoutDashboard },
        { href: '/modules/ai-assistant', label: t.nav.aiAssistant, icon: Bot, highlight: true },
        { href: '/projects', label: t.nav.projects, icon: FolderGit2 },
        { href: '/reports', label: t.nav.reports, icon: FileText },
        { href: '/modules', label: sg.allModules, icon: Cpu },
        { href: '/settings', label: t.nav.settings, icon: Settings },
      ],
    },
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
                {t.shell.planetaryPlatform}
              </span>
            </div>
          </Link>
        </div>

        {/* Grouped Navigation */}
        <nav className="p-3 space-y-4">
          {groups.map((group) => (
            <div key={group.title} className="space-y-1">
              <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-1">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                        : item.highlight
                        ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </div>
                    {item.highlight && !isActive && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-bold uppercase shrink-0">
                        AI
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 dark:border-dark-border text-[11px] text-slate-400 dark:text-slate-500">
        <p>{t.shell.versionTag}</p>
        <p dir="ltr">NASA • FAO-56 • IPCC AR6</p>
      </div>
    </aside>
  );
};
