'use client';

import React, { useState } from 'react';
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
  ChevronLeft,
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
  const [collapsed, setCollapsed] = useState(false);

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
    <aside
      className={`${
        collapsed ? 'w-[72px]' : 'w-64'
      } flex-shrink-0 bg-white dark:bg-[#111C2D] border-r rtl:border-r-0 rtl:border-l border-slate-200 dark:border-emerald-500/20 flex flex-col justify-between overflow-y-auto transition-all duration-300 ease-out`}
    >
      <div>
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-emerald-500/20">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <img
              src="/logo-icon.png"
              alt="Terra Intelligence"
              className="w-9 h-9 object-contain shrink-0"
            />
            {!collapsed && (
              <div className="min-w-0">
                <span className="font-extrabold text-sm tracking-tight text-[#0B131E] dark:text-white block truncate">
                  TERRA INTELLIGENCE
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold tracking-wider uppercase block truncate">
                  {t.shell.planetaryPlatform}
                </span>
              </div>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-500 hover:bg-slate-100 dark:hover:bg-dark-surface transition-colors cursor-pointer shrink-0"
            title={t.shell.platformNav}
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform duration-300 ${
                collapsed ? 'rotate-180 rtl:rotate-0' : 'rtl:rotate-180'
              }`}
            />
          </button>
        </div>

        {/* Grouped Navigation */}
        <nav className="p-3 space-y-4">
          {groups.map((group) => (
            <div key={group.title} className="space-y-1">
              {!collapsed && (
                <div className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-3 mb-1 truncate">
                  {group.title}
                </div>
              )}
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between px-3'
                    } py-1.5 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-emerald-600 text-white font-semibold shadow-sm shadow-emerald-600/20'
                        : item.highlight
                        ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </div>
                    {!collapsed && item.highlight && !isActive && (
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30 font-bold uppercase shrink-0">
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
      {!collapsed && (
        <div className="p-4 border-t border-slate-200 dark:border-emerald-500/20 text-[11px] text-slate-400 dark:text-slate-500">
          <p>{t.shell.versionTag}</p>
          <p dir="ltr">NASA • FAO-56 • IPCC AR6</p>
        </div>
      )}
    </aside>
  );
};
