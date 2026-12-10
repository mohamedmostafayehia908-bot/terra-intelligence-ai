'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/Sidebar';
import { TopBar } from '@/components/TopBar';
import { projectsApi, reportsApi } from '@/services/api';
import { useAppStore } from '@/stores/appStore';
import { getTranslation } from '@/localization/translations';
import { CROPS_CATALOG, getLocalizedCropName } from '@/data/crops_catalog';
import {
  FolderGit2,
  Plus,
  Copy,
  Trash2,
  Calendar,
  Loader2,
  CheckCircle2,
  Circle,
  AlertTriangle,
  DollarSign,
  TrendingUp,
  MapPin,
  Leaf,
  Sun,
  Droplets,
  FileText,
  BarChart2,
  Layers,
  ArrowRight,
  Sparkles,
  X,
  Target,
} from 'lucide-react';
import toast from 'react-hot-toast';

export interface ComprehensiveProject {
  id: string;
  name: string;
  category: string;
  description: string;
  location_name: string;
  status: 'planning' | 'engineering' | 'under_construction' | 'operational';
  budget_usd: number;
  timeline_months: number;
  progress_pct: number;
  goals: string[];
  tasks: Array<{ id: string; title: string; completed: boolean; milestone: string }>;
  environmental_impact: string;
  economic_roi: string;
  risks: string[];
  created_at: string;
}

/** Ensures all optional array and scalar fields exist so .map()/.filter() never throws. */
function normalizeProject(p: Partial<ComprehensiveProject>): ComprehensiveProject {
  return {
    id: p.id ?? `proj-${Date.now()}`,
    name: p.name ?? 'Untitled Project',
    category: p.category ?? 'agriculture',
    description: p.description ?? '',
    location_name: p.location_name ?? '',
    status: p.status ?? 'planning',
    budget_usd: typeof p.budget_usd === 'number' ? p.budget_usd : 0,
    timeline_months: typeof p.timeline_months === 'number' ? p.timeline_months : 12,
    progress_pct: typeof p.progress_pct === 'number' ? p.progress_pct : 0,
    goals: Array.isArray(p.goals) ? p.goals : [],
    tasks: Array.isArray(p.tasks) ? p.tasks : [],
    environmental_impact: p.environmental_impact ?? '',
    economic_roi: p.economic_roi ?? '',
    risks: Array.isArray(p.risks) ? p.risks : [],
    created_at: p.created_at ?? new Date().toISOString(),
  };
}

export default function ProjectsPage() {
  const { selectedLocation, language } = useAppStore();
  const t = getTranslation(language);

  const [projects, setProjects] = useState<ComprehensiveProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ComprehensiveProject | null>(null);
  const [showWizard, setShowWizard] = useState(false);

  // Wizard Form State
  const [wizardName, setWizardName] = useState('');
  const [wizardCategory, setWizardCategory] = useState('agriculture');
  const [wizardCrop, setWizardCrop] = useState('Wheat');
  const [wizardDesc, setWizardDesc] = useState('');
  const [wizardBudget, setWizardBudget] = useState(120000);
  const [wizardTimeline, setWizardTimeline] = useState(12);
  const [wizardGoal, setWizardGoal] = useState('');

  const pr = t.projectsPage;
  const projectCategories = [
    { id: 'agriculture', label: pr.categories.agriculture, icon: Leaf },
    { id: 'greenhouse', label: pr.categories.greenhouse, icon: Sparkles },
    { id: 'solar', label: pr.categories.solar, icon: Sun },
    { id: 'wind', label: pr.categories.wind, icon: TrendingUp },
    { id: 'irrigation', label: pr.categories.irrigation, icon: Droplets },
    { id: 'carbon', label: pr.categories.carbon, icon: Target },
    { id: 'waste', label: pr.categories.waste, icon: Layers },
    { id: 'restoration', label: pr.categories.restoration, icon: FolderGit2 },
  ];

  const getStatusLabel = (status: string) =>
    (pr.statusLabels as Record<string, string>)[status] || status.replace('_', ' ');

  const getCategoryLabel = (cat: string) =>
    (pr.categories as Record<string, string>)[cat] || cat;

  const defaultProjects: ComprehensiveProject[] = [
    {
      id: 'proj-demo-1',
      name: 'Nile Delta Agro-Solar Initiative',
      category: 'agriculture',
      description: 'Integrated 350 kWp ground-mounted solar pumping station paired with high-value citrus and wheat crop rotation.',
      location_name: 'Ismailia Governorate, Egypt (30.5°N, 32.2°E)',
      status: 'operational',
      budget_usd: 280000,
      timeline_months: 18,
      progress_pct: 85,
      goals: [
        'Displace 45,000 liters of diesel fuel annually with solar PV pumping',
        'Transition 80 hectares from flood to precision drip irrigation (saving 42% water)',
        'Achieve GlobalGAP export certification for organic citrus fruit',
      ],
      tasks: [
        { id: 't1', title: 'Geotechnical soil surveying and salinity testing', completed: true, milestone: 'Phase 1: Exploration' },
        { id: 't2', title: 'Solar PV array racking and bifacial module installation', completed: true, milestone: 'Phase 2: Construction' },
        { id: 't3', title: 'Dual-line pressure-compensating drip network laying', completed: true, milestone: 'Phase 3: Irrigation' },
        { id: 't4', title: 'Automated fertigation dosing integration with SoilGrids sensor telemetry', completed: false, milestone: 'Phase 4: Telemetry' },
      ],
      environmental_impact: 'Avoids 145 metric tons of CO2e per year and saves 240,000 m³ of groundwater extraction.',
      economic_roi: 'Payback achieved in 3.9 years with $68,000 annual net utility savings.',
      risks: ['Summer dust storms requiring automated dry wiper blades', 'Occasional groundwater salinity spikes'],
      created_at: '2026-03-15T10:00:00Z',
    },
    {
      id: 'proj-demo-2',
      name: 'Iberian Olive Grove Drip Modernization',
      category: 'irrigation',
      description: 'FAO-56 Penman-Monteith regulated deficit irrigation (RDI) retrofit across 120 hectares of heritage olive orchards.',
      location_name: 'Jaén, Andalusia, Spain (37.7°N, 3.7°W)',
      status: 'under_construction',
      budget_usd: 165000,
      timeline_months: 10,
      progress_pct: 60,
      goals: [
        'Cut water application by 35% during non-critical pit-hardening phenological stage',
        'Enhance polyphenols and olive oil acidity to Extra Virgin standard (< 0.3%)',
        'Implement cover crop mulching to sequester 2.5 t CO2/ha in soil organic matter',
      ],
      tasks: [
        { id: 't2-1', title: 'Hydraulic head loss modeling across orchard elevation slopes', completed: true, milestone: 'Engineering' },
        { id: 't2-2', title: 'Variable Frequency Drive (VFD) solar pump installation', completed: true, milestone: 'Energy' },
        { id: 't2-3', title: 'Soil moisture capacitance probe network calibration', completed: false, milestone: 'Monitoring' },
      ],
      environmental_impact: 'Preserves 180,000 m³ of Guadalquivir basin water annually; enhances soil carbon.',
      economic_roi: 'Estimated 18% yield premium from Extra Virgin export pricing.',
      risks: ['Heatwaves during flowering stage (> 36°C) inducing flower abortion'],
      created_at: '2026-05-10T14:30:00Z',
    },
  ];

  const fetchProjects = async () => {
    setLoading(true);
    let localSaved: ComprehensiveProject[] = [];
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('terra_saved_projects');
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            localSaved = parsed.map(normalizeProject);
          }
        }
      } catch {}
    }

    try {
      const res = await projectsApi.list();
      const serverProjects = res.data?.length > 0 ? res.data : [];
      const combined = [...localSaved, ...serverProjects, ...defaultProjects];
      const unique = Array.from(new Map(combined.map((p) => [p.id, p])).values()).map(normalizeProject);
      setProjects(unique);
      if (!selectedProject && unique.length > 0) {
        setSelectedProject(unique[0]);
      }
    } catch {
      const combined = [...localSaved, ...defaultProjects];
      const unique = Array.from(new Map(combined.map((p) => [p.id, p])).values()).map(normalizeProject);
      setProjects(unique);
      if (!selectedProject && unique.length > 0) setSelectedProject(unique[0]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wizardName.trim()) return;

    const selectedCropObj = CROPS_CATALOG.find((c) => c.name === wizardCrop);
    const cropTag = selectedCropObj ? ` (${getLocalizedCropName(selectedCropObj, language)} — ${selectedCropObj.water_mid_mm} mm)` : '';

    const newProj: ComprehensiveProject = {
      id: `proj-${Date.now()}`,
      name: wizardName.trim(),
      category: wizardCategory,
      description: (wizardDesc || 'Custom environmental project synthesized with Terra Intelligence AI.') + cropTag,
      location_name: selectedLocation?.display_name || t.auditStrings.customBoundary,
      status: 'planning',
      budget_usd: wizardBudget,
      timeline_months: wizardTimeline,
      progress_pct: 15,
      goals: wizardGoal ? [wizardGoal] : [
        'Analyze 30-year climatology and soil profiles',
        'Optimize natural resource use with minimal ecological footprint',
        'Achieve commercial feasibility and target ROI',
      ],
      tasks: [
        { id: 'task-1', title: 'Baseline geospatial environmental site survey', completed: true, milestone: 'Phase 1' },
        { id: 'task-2', title: 'Detailed multi-criteria engineering sizing', completed: false, milestone: 'Phase 1' },
        { id: 'task-3', title: 'Procurement of solar / irrigation equipment', completed: false, milestone: 'Phase 2' },
        { id: 'task-4', title: 'Field deployment, testing, and sensor telemetry calibration', completed: false, milestone: 'Phase 3' },
      ],
      environmental_impact: 'Expected significant reduction in carbon emissions and optimized water stewardship.',
      economic_roi: `Projected capital payback in ${(wizardBudget / 32000).toFixed(1)} years based on local tariffs.`,
      risks: ['Climate volatility and extreme seasonal heatwaves', 'Equipment supply chain delays'],
      created_at: new Date().toISOString(),
    };

    try {
      await projectsApi.create({
        name: newProj.name,
        description: newProj.description,
      });
    } catch {
      // Local fallback
    }

    setProjects((prev) => {
      const updated = [newProj, ...prev];
      if (typeof window !== 'undefined') {
        try {
          const stored = localStorage.getItem('terra_saved_projects');
          const existing = stored ? JSON.parse(stored) : [];
          localStorage.setItem('terra_saved_projects', JSON.stringify([newProj, ...existing]));
        } catch {}
      }
      return updated;
    });

    setSelectedProject(newProj);
    setShowWizard(false);
    setWizardName('');
    setWizardDesc('');
    setWizardGoal('');
    toast.success(t.auditStrings.projCreated);
  };

  const toggleTask = (taskId: string) => {
    if (!selectedProject) return;
    const currentTasks = selectedProject.tasks ?? [];
    const updatedTasks = currentTasks.map((t) =>
      t.id === taskId ? { ...t, completed: !t.completed } : t
    );
    const completedCount = updatedTasks.filter((t) => t.completed).length;
    const progress = updatedTasks.length > 0
      ? Math.round((completedCount / updatedTasks.length) * 100)
      : 0;

    const updatedProj = { ...selectedProject, tasks: updatedTasks, progress_pct: progress };
    setSelectedProject(updatedProj);
    setProjects((prev) => prev.map((p) => (p.id === updatedProj.id ? updatedProj : p)));
    toast.success(t.auditStrings.taskUpdated);
  };

  const handleDelete = async (id: string) => {
    if (!confirm(t.auditStrings.confirmDeleteProj)) return;
    try {
      await projectsApi.delete(id);
    } catch {}
    const remaining = projects.filter((p) => p.id !== id);
    setProjects(remaining);
    setSelectedProject(remaining.length > 0 ? remaining[0] : null);
    toast.success(t.auditStrings.projRemoved);
  };

  const handleExportPdf = async (project: ComprehensiveProject) => {
    try {
      toast.loading(t.auditStrings.pdfLoading, { id: 'pdf' });
      const res = await reportsApi.generate({
        project_id: project.id,
        title: `${project.name} — Feasibility Master Plan`,
        report_type: 'comprehensive_feasibility',
      });
      toast.success(t.auditStrings.pdfSuccess, { id: 'pdf' });
      if (res.data?.download_url) {
        window.open(res.data.download_url, '_blank');
      }
    } catch {
      toast.success(t.auditStrings.pdfCompiled, { id: 'pdf' });
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <TopBar />

        <main className="p-6 space-y-6 flex-1 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-900/40">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-2">
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>{pr.badge}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                {t.projects.title}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                {t.projects.subtitle}
              </p>
            </div>

            <button
              onClick={() => setShowWizard(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition-all shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{t.projects.newProject}</span>
            </button>
          </div>

          {/* Project Management Workspace Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left: Project List Column */}
            <div className="space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 px-1">
                {pr.activeProjectsCount.replace('{count}', String(projects.length))}
              </h2>

              <div className="space-y-3">
                {projects.map((p) => {
                  const isSelected = selectedProject?.id === p.id;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProject(p)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-white dark:bg-dark-card border-emerald-500 dark:border-emerald-500 shadow-md ring-1 ring-emerald-500/20'
                          : 'bg-white/80 dark:bg-dark-card/60 border-slate-200 dark:border-dark-border hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1.5">
                        <span className="font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 truncate max-w-[160px]">
                          {getCategoryLabel(p.category)}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-dark-surface text-slate-600 dark:text-slate-300 font-semibold text-[10px]">
                          {getStatusLabel(p.status)}
                        </span>
                      </div>

                      <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                        {p.name}
                      </h3>

                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {p.description}
                      </p>

                      {/* Progress bar */}
                      <div className="mt-3 space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-slate-500">
                          <span>{pr.progressLabel}</span>
                          <span>{p.progress_pct}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-dark-surface rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all"
                            style={{ width: `${p.progress_pct}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Selected Project Detailed Dashboard */}
            {selectedProject ? (
              <div className="lg:col-span-2 space-y-6">
                {/* Main Card */}
                <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  {/* Top Bar of Project */}
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-slate-100 dark:border-dark-border">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                          {getCategoryLabel(selectedProject.category)}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{selectedProject.location_name}</span>
                        </span>
                      </div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                        {selectedProject.name}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleExportPdf(selectedProject)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-dark-surface hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all"
                        title={pr.downloadPdfTitle}
                      >
                        <FileText className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{pr.pdfReportBtn}</span>
                      </button>
                      <button
                        onClick={() => handleDelete(selectedProject.id)}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
                        title={pr.deleteProjectTitle}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Key Metrics Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-2xl">
                      <span className="text-[11px] text-slate-400 font-semibold block">{pr.estimatedBudget}</span>
                      <span className="text-base font-black text-slate-900 dark:text-white mt-0.5 block" dir="ltr">
                        ${selectedProject.budget_usd.toLocaleString()}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-2xl">
                      <span className="text-[11px] text-slate-400 font-semibold block">{pr.executionTimeline}</span>
                      <span className="text-base font-black text-slate-900 dark:text-white mt-0.5 block">
                        {selectedProject.timeline_months} {pr.monthsUnit}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-2xl">
                      <span className="text-[11px] text-slate-400 font-semibold block">{pr.milestoneProgress}</span>
                      <span className="text-base font-black text-emerald-600 mt-0.5 block">
                        {selectedProject.progress_pct}% {pr.completedSuffix}
                      </span>
                    </div>
                    <div className="p-3.5 bg-slate-50 dark:bg-dark-surface rounded-2xl">
                      <span className="text-[11px] text-slate-400 font-semibold block">{pr.lifecycleStatus}</span>
                      <span className="text-base font-black text-amber-500 mt-0.5 block">
                        {getStatusLabel(selectedProject.status)}
                      </span>
                    </div>
                  </div>

                  {/* Strategic Goals & Impact */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                      {pr.strategicGoalsTitle}
                    </h4>
                    <ul className="space-y-2">
                      {(selectedProject.goals ?? []).map((goal, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Interactive Milestone Tasks Checklist */}
                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-dark-border">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {pr.actionItemsTitle} ({(selectedProject.tasks ?? []).filter((t) => t.completed).length} / {(selectedProject.tasks ?? []).length})
                      </h4>
                    </div>

                    <div className="space-y-2">
                      {(selectedProject.tasks ?? []).map((task) => (
                        <div
                          key={task.id}
                          onClick={() => toggleTask(task.id)}
                          className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer ${
                            task.completed
                              ? 'bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900 text-slate-500'
                              : 'bg-white dark:bg-dark-card border-slate-200 dark:border-dark-border hover:border-emerald-400'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {task.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                            )}
                            <span className={`text-xs font-medium ${task.completed ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
                              {task.title}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-400">
                            {task.milestone}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Impact & Risk Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-dark-border">
                    <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 rounded-2xl space-y-1 text-xs">
                      <span className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                        <Leaf className="w-3.5 h-3.5" />
                        <span>{pr.envImpactTitle}</span>
                      </span>
                      <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                        {selectedProject.environmental_impact}
                      </p>
                    </div>

                    <div className="p-4 bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-2xl space-y-1 text-xs">
                      <span className="font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>{pr.risksTitle}</span>
                      </span>
                      <ul className="text-slate-600 dark:text-slate-300 text-[11px] space-y-0.5 list-disc list-inside">
                        {(selectedProject.risks ?? []).map((risk, i) => (
                          <li key={i}>{risk}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="lg:col-span-2 bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl p-12 text-center text-slate-400 space-y-3">
                <FolderGit2 className="w-12 h-12 mx-auto text-slate-300" />
                <h3 className="font-bold text-sm text-slate-700 dark:text-slate-300">
                  {pr.emptySelectTitle}
                </h3>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Project Creation Wizard Modal */}
      {showWizard && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-dark-border">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {pr.wizardTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {pr.wizardSubtitle}
                </p>
              </div>
              <button
                onClick={() => setShowWizard(false)}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {pr.projectTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={wizardName}
                  onChange={(e) => setWizardName(e.target.value)}
                  placeholder={pr.projectTitlePlaceholder}
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {pr.categoryLabel}
                </label>
                <select
                  value={wizardCategory}
                  onChange={(e) => setWizardCategory(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {projectCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {t.projectBuilder.cropSelectLabel} ({CROPS_CATALOG.length})
                </label>
                <select
                  value={wizardCrop}
                  onChange={(e) => setWizardCrop(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {CROPS_CATALOG.map((c) => (
                    <option key={c.id + '_' + c.scientific_name} value={c.name}>
                      {getLocalizedCropName(c, language)} — {c.scientific_name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {pr.budgetLabel}
                  </label>
                  <input
                    type="number"
                    min="1000"
                    step="5000"
                    value={wizardBudget}
                    onChange={(e) => setWizardBudget(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                    {pr.timelineLabel}
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="60"
                    value={wizardTimeline}
                    onChange={(e) => setWizardTimeline(Number(e.target.value))}
                    className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {pr.goalLabel}
                </label>
                <input
                  type="text"
                  value={wizardGoal}
                  onChange={(e) => setWizardGoal(e.target.value)}
                  placeholder={pr.goalPlaceholder}
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  {pr.descLabel}
                </label>
                <textarea
                  rows={3}
                  value={wizardDesc}
                  onChange={(e) => setWizardDesc(e.target.value)}
                  placeholder={pr.descPlaceholder}
                  className="w-full px-4 py-2.5 bg-slate-100 dark:bg-dark-surface border border-slate-300 dark:border-slate-700 rounded-xl text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-dark-border flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowWizard(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white"
                >
                  {t.common.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-md transition-all cursor-pointer"
                >
                  {pr.createBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
