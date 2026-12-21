'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import {
  LayoutDashboard,
  Globe2,
  Sprout,
  FileText,
  Bot,
  FolderGit2,
  Settings,
  Sun,
  Droplets,
  Satellite,
  AlertTriangle,
  Layers,
  Flame,
  Sparkles,
  Waves,
  HeartPulse,
  Map as MapIcon,
  Gauge,
  ChevronLeft,
  BarChart3,
  Recycle,
  Leaf,
  Eye,
} from 'lucide-react';

interface SidebarItem {
  href: string;
  label: string;
  desc?: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

interface NavGroup {
  title: string;
  items: SidebarItem[];
}

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { language, userRole } = useAppStore();
  const t = getTranslation(language);
  const ss = t.simpleSidebar;
  const it = ss.items;
  const sr = t.sidebarRole;
  const [collapsed, setCollapsed] = useState(false);
  const [showAllTools, setShowAllTools] = useState(false);

  const allGroups: NavGroup[] = [
    {
      title: ss.aiToolsTitle,
      items: [
        { href: '/modules/ai-assistant', label: it.aiAdvisor.label, desc: it.aiAdvisor.desc, icon: Bot, highlight: true },
        { href: '/modules/plant-health', label: it.leafScanner.label, desc: it.leafScanner.desc, icon: HeartPulse, highlight: true },
        { href: '/modules/digital-twin', label: it.digitalTwin.label, desc: it.digitalTwin.desc, icon: Layers, highlight: true },
        { href: '/modules/iot-telemetry', label: it.soilSensors.label, desc: it.soilSensors.desc, icon: Gauge, highlight: true },
        { href: '/studio', label: it.projectGen.label, desc: it.projectGen.desc, icon: Sparkles, highlight: true },
      ],
    },
    {
      title: ss.myLandTitle,
      items: [
        { href: '/map', label: it.pickLand.label, desc: it.pickLand.desc, icon: Globe2 },
        { href: '/modules/satellite', label: it.satelliteView.label, desc: it.satelliteView.desc, icon: Satellite },
        { href: '/modules/land', label: it.landProfile.label, desc: it.landProfile.desc, icon: MapIcon },
      ],
    },
    {
      title: ss.farmingWaterTitle,
      items: [
        { href: '/modules/irrigation', label: it.wateringSchedule.label, desc: it.wateringSchedule.desc, icon: Droplets },
        { href: '/crops', label: it.bestCrops.label, desc: it.bestCrops.desc, icon: Sprout },
        { href: '/modules/water', label: it.waterSupply.label, desc: it.waterSupply.desc, icon: Waves },
        { href: '/modules/agriculture', label: it.soilCropMatch.label, desc: it.soilCropMatch.desc, icon: Sprout },
      ],
    },
    {
      title: ss.reportsClimateTitle,
      items: [
        { href: '/modules/energy', label: it.solarEnergy.label, desc: it.solarEnergy.desc, icon: Sun },
        { href: '/modules/climate', label: it.weatherRisks.label, desc: it.weatherRisks.desc, icon: AlertTriangle },
        { href: '/modules/carbon', label: it.carbonValue.label, desc: it.carbonValue.desc, icon: Flame },
        { href: '/projects', label: it.savedProjects.label, desc: it.savedProjects.desc, icon: FolderGit2 },
        { href: '/reports', label: it.pdfReport.label, desc: it.pdfReport.desc, icon: FileText },
      ],
    },
  ];

  const roleGroupsMap: Record<string, NavGroup[]> = {
    farmer: [
      {
        title: ss.farmingWaterTitle,
        items: [
          { href: '/map', label: it.pickLand.label, desc: it.pickLand.desc, icon: Globe2 },
          { href: '/modules/irrigation', label: it.wateringSchedule.label, desc: it.wateringSchedule.desc, icon: Droplets },
          { href: '/modules/plant-health', label: it.leafScanner.label, desc: it.leafScanner.desc, icon: HeartPulse, highlight: true },
          { href: '/crops', label: it.bestCrops.label, desc: it.bestCrops.desc, icon: Sprout },
          { href: '/modules/iot-telemetry', label: it.soilSensors.label, desc: it.soilSensors.desc, icon: Gauge, highlight: true },
          { href: '/modules/ai-assistant', label: it.aiAdvisor.label, desc: it.aiAdvisor.desc, icon: Bot, highlight: true },
        ],
      },
    ],
    investor: [
      {
        title: ss.reportsClimateTitle,
        items: [
          { href: '/map', label: it.pickLand.label, desc: it.pickLand.desc, icon: Globe2 },
          { href: '/studio', label: it.projectGen.label, desc: it.projectGen.desc, icon: Sparkles, highlight: true },
          { href: '/modules/climate', label: it.weatherRisks.label, desc: it.weatherRisks.desc, icon: AlertTriangle },
          { href: '/modules/market', label: sr.marketIntel, desc: sr.marketIntelDesc, icon: BarChart3 },
          { href: '/reports', label: it.pdfReport.label, desc: it.pdfReport.desc, icon: FileText },
          { href: '/modules/ai-assistant', label: it.aiAdvisor.label, desc: it.aiAdvisor.desc, icon: Bot, highlight: true },
        ],
      },
    ],
    planner: [
      {
        title: ss.reportsClimateTitle,
        items: [
          { href: '/map', label: it.pickLand.label, desc: it.pickLand.desc, icon: Globe2 },
          { href: '/modules/energy', label: it.solarEnergy.label, desc: it.solarEnergy.desc, icon: Sun },
          { href: '/modules/carbon', label: it.carbonValue.label, desc: it.carbonValue.desc, icon: Flame },
          { href: '/modules/waste', label: sr.wasteResource, desc: sr.wasteResourceDesc, icon: Recycle },
          { href: '/modules/digital-twin', label: it.digitalTwin.label, desc: it.digitalTwin.desc, icon: Layers, highlight: true },
          { href: '/planner', label: sr.sustainabilityPlan, desc: sr.sustainabilityPlanDesc, icon: Leaf },
          { href: '/modules/ai-assistant', label: it.aiAdvisor.label, desc: it.aiAdvisor.desc, icon: Bot, highlight: true },
        ],
      },
    ],
    judge: [
      {
        title: t.judgeDemo.badge,
        items: [
          { href: '/map', label: it.pickLand.label, desc: it.pickLand.desc, icon: Globe2 },
          { href: '/modules/satellite', label: it.satelliteView.label, desc: it.satelliteView.desc, icon: Satellite },
          { href: '/studio', label: it.projectGen.label, desc: it.projectGen.desc, icon: Sparkles, highlight: true },
          { href: '/reports', label: it.pdfReport.label, desc: it.pdfReport.desc, icon: FileText },
        ],
      },
      {
        title: allGroups[0].title,
        items: allGroups[0].items.filter((item) => item.href !== '/studio'),
      },
    ],
  };

  const groups = !showAllTools && userRole && roleGroupsMap[userRole]
    ? roleGroupsMap[userRole]
    : allGroups;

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

        {/* Top Home/Dashboard Link */}
        <div className="px-3 pt-3">
          <Link
            href="/dashboard"
            title={t.nav.dashboard}
            className={`flex items-center ${
              collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
            } py-2 rounded-xl text-xs font-bold transition-colors ${
              pathname === '/dashboard'
                ? 'bg-emerald-600 text-white'
                : 'text-[#0B131E] dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-dark-surface'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="truncate">{t.nav.dashboard}</span>}
          </Link>
        </div>

        {/* Filtered Role Groups (or All Tools) */}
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
                    title={item.desc ? `${item.label} — ${item.desc}` : item.label}
                    className={`flex items-center ${
                      collapsed ? 'justify-center px-2' : 'justify-between px-3'
                    } py-2 rounded-xl text-xs transition-colors ${
                      isActive
                        ? 'bg-emerald-600 text-white font-semibold'
                        : item.highlight
                        ? 'text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" />
                      {!collapsed && (
                        <div className="min-w-0">
                          <span className="font-semibold block truncate">{item.label}</span>
                          {item.desc && (
                            <span
                              className={`text-[10px] block truncate ${
                                isActive ? 'text-emerald-100' : 'text-slate-400 dark:text-slate-500'
                              }`}
                            >
                              {item.desc}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Role Focus / Show All Tools + Settings */}
      <div className="p-3 border-t border-slate-200 dark:border-emerald-500/20 space-y-2">
        {!collapsed && userRole && (
          <button
            type="button"
            onClick={() => setShowAllTools((s) => !s)}
            className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-[#0B131E] text-emerald-600 dark:text-emerald-400 border border-slate-200 dark:border-emerald-500/20 hover:border-emerald-400 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{showAllTools ? sr.roleFocusMode : sr.showAllTools}</span>
          </button>
        )}

        <Link
          href="/settings"
          title={t.nav.settings}
          className={`flex items-center ${
            collapsed ? 'justify-center px-2' : 'gap-2.5 px-3'
          } py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-dark-surface transition-colors`}
        >
          <Settings className="w-4 h-4 shrink-0" />
          {!collapsed && <span className="truncate">{t.nav.settings}</span>}
        </Link>
      </div>
    </aside>
  );
};
