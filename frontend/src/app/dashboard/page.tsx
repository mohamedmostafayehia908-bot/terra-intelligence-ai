'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { FarmerWorkspace } from '@/components/dashboards/FarmerWorkspace';
import { InvestorWorkspace } from '@/components/dashboards/InvestorWorkspace';
import { EnergyPlannerWorkspace } from '@/components/dashboards/EnergyPlannerWorkspace';
import { JudgeWorkspace } from '@/components/dashboards/JudgeWorkspace';
import { RoleProjectBuilder } from '@/components/dashboards/RoleProjectBuilder';
import { useAppStore } from '@/stores/appStore';
import { environmentApi } from '@/services/api';
import { getTranslation } from '@/localization/translations';
import { getLocalizedLocationName } from '@/localization/helpers';
import { useGpsLocation } from '@/utils/useGpsLocation';
import { Sparkles, Crosshair, Loader2, UserCheck } from 'lucide-react';

export default function DashboardPage() {
  const { selectedLocation, language, userRole, setUserRole } = useAppStore();
  const t = getTranslation(language);
  const { locating, detectLocation } = useGpsLocation();
  const [envData, setEnvData] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      if (!selectedLocation) return;
      try {
        const res = await environmentApi.analyze(
          selectedLocation.latitude,
          selectedLocation.longitude
        );
        setEnvData(res.data);
      } catch (err) {
        console.error(err);
      }
    }
    loadData();
  }, [selectedLocation]);

  const activeRole = userRole || 'farmer';

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8FAFC] dark:bg-[#0B131E]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Shared Site & Role Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0B131E] via-[#111C2D] to-[#064e3b] text-white rounded-3xl p-5 sm:p-6 border border-emerald-500/25">
            <div className="flex items-start gap-4">
              <img
                src="/logo-icon.png"
                alt="Terra Intelligence"
                className="w-11 h-11 object-contain shrink-0 hidden sm:block"
              />
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>{t.roleOnboarding.roles[activeRole].title}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black mt-1">
                  {getLocalizedLocationName(
                    selectedLocation?.display_name,
                    language,
                    t.dashboard?.globalOverview || 'Global Overview'
                  )}
                </h1>
                <p className="text-xs text-slate-300 mt-0.5">
                  {t.dashboard?.climateClassification || 'Location Climate Classification'}:{' '}
                  <span className="font-bold text-white">
                    {envData?.climate_classification?.code || 'BWh / Csa'}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={detectLocation}
                disabled={locating}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#16243A] hover:bg-[#1e314e] border border-emerald-500/30 text-emerald-300 font-bold text-xs transition-colors cursor-pointer disabled:opacity-60"
              >
                {locating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Crosshair className="w-4 h-4 text-amber-400" />
                )}
                <span>{locating ? t.gps.locating : t.gps.btnLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setUserRole(null)}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>{t.roleOnboarding.switchRoleLabel}</span>
              </button>
            </div>
          </div>

          {/* Dedicated Role Workspace */}
          {activeRole === 'farmer' && <FarmerWorkspace envData={envData} />}
          {activeRole === 'investor' && <InvestorWorkspace envData={envData} />}
          {activeRole === 'planner' && <EnergyPlannerWorkspace envData={envData} />}
          {activeRole === 'judge' && <JudgeWorkspace envData={envData} />}

          {/* Interactive Custom Project Designer & Dual Charts (All 4 Roles) */}
          <RoleProjectBuilder role={activeRole} envData={envData} />
        </main>
      </div>
    </div>
  );
}
